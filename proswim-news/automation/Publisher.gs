/**
 * ProSwim. News — auto-publisher (Google Apps Script, bound to the Content Calendar sheet).
 *
 * Every 15 min it publishes rows whose Status = "Approved" (owner clicked Approve, see Approval.gs)
 * and whose date+time (ET) has passed:
 *   REEL      -> Instagram Reels (Graph API) + YouTube Shorts (YouTube Data API v3)
 *   CAROUSEL  -> Instagram carousel (Graph API)
 *   YOUTUBE LONG -> YouTube (private upload with publishAt = row time)
 * Then writes back IDs/URLs, sets Status = "Published", moves media to 06_Published_Archive,
 * and emails a summary to the admin.
 *
 * RIGHTS GATE: rows whose Rights column starts with "LINK_ONLY" are published only if the
 * media file is PRO SWIM's own render (Coach Pavlo on camera / diagrams). The Media Check
 * column must be set to "OWN FOOTAGE OK" by a human before approval is requested.
 *
 * SETUP (one time) — see README.md:
 *  1. Extensions > Apps Script, paste this file. Services (+): add "YouTube Data API v3".
 *  2. Project Settings > Script properties:
 *       IG_USER_ID            Instagram Business account id (linked to a Facebook Page)
 *       IG_ACCESS_TOKEN       long-lived token with instagram_basic, instagram_content_publish
 *       SUPABASE_URL          https://<project>.supabase.co
 *       SUPABASE_SERVICE_KEY  service-role key (used only to create short-lived signed URLs)
 *       SUPABASE_BUCKET       e.g. social-media  (private bucket)
 *       ADMIN_EMAIL           where publish reports go
 *       ARCHIVE_FOLDER_ID     id of 06_Published_Archive
 *  3. Run setup() once and approve the OAuth scopes.
 */

const SHEET = 'Calendar';
const TZ = 'America/Toronto';
const GRAPH = 'https://graph.facebook.com/v21.0';

function setup() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('publishDue').timeBased().everyMinutes(15).create();
  ScriptApp.newTrigger('requestApprovals').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('dailyDigest').timeBased().atHour(7).everyDays(1).inTimezone(TZ).create();
}

function props_() { return PropertiesService.getScriptProperties().getProperties(); }

function rows_() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(SHEET) || ss.getSheets()[0];
  const values = sh.getDataRange().getValues();
  const head = values[0].map(String);
  const col = name => { const i = head.indexOf(name); if (i < 0) throw new Error('Missing column ' + name); return i; };
  return { sh, values, head, col };
}

function publishDue() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const { sh, values, col } = rows_();
    const now = new Date();
    const report = [];
    for (let r = 1; r < values.length; r++) {
      const v = values[r];
      if (v[col('status')] !== 'Approved' || !v[col('approved_at')]) continue;  // approval gate
      const t = v[col('publish_time_et')];
      const hhmm = t instanceof Date ? Utilities.formatDate(t, TZ, 'HH:mm') : String(t).padStart(5, '0');
      const when = Utilities.parseDate(
        Utilities.formatDate(new Date(v[col('date')]), TZ, 'yyyy-MM-dd') + ' ' + hhmm, TZ, 'yyyy-MM-dd HH:mm');
      if (when > now) continue;

      const set = (name, val) => sh.getRange(r + 1, col(name) + 1).setValue(val);
      try {
        gate_(v, col);
        const fmt = v[col('format')];
        const caption = String(v[col('caption')]) + '\n\n' + String(v[col('hashtags')]);
        const fileIds = String(v[col('media_file_ids')]).split(/[\s,]+/).filter(Boolean);
        if (!fileIds.length) throw new Error('No media_file_ids');

        if (fmt === 'REEL') {
          const ig = igReel_(fileIds[0], caption, fileIds[1]);
          set('ig_media_id', ig);
          const yt = ytUpload_(fileIds[0], v[col('yt_title')], ytDescription_(v, col), null);
          set('yt_video_id', yt);
        } else if (fmt === 'CAROUSEL') {
          set('ig_media_id', igCarousel_(fileIds, caption));
        } else if (fmt === 'YOUTUBE LONG') {
          set('yt_video_id', ytUpload_(fileIds[0], v[col('yt_title')] || v[col('title')], ytDescription_(v, col), null));
        }
        set('status', 'Published');
        set('published_at', new Date());
        archive_(fileIds);
        report.push('✅ ' + v[col('id')] + ' ' + v[col('title')]);
      } catch (e) {
        set('status', 'Error');
        set('last_error', String(e).slice(0, 500));
        report.push('❌ ' + v[col('id')] + ' ' + e);
      }
    }
    if (report.length) MailApp.sendEmail(props_().ADMIN_EMAIL, 'ProSwim. News — publish report', report.join('\n'));
  } finally { lock.releaseLock(); }
}

function gate_(v, col) {
  const rights = String(v[col('rights')]);
  if (/^LINK_ONLY/.test(rights) && v[col('media_check')] !== 'OWN FOOTAGE OK') {
    throw new Error('Rights gate: LINK_ONLY source — set media_check to "OWN FOOTAGE OK" after confirming no third-party footage is in the file');
  }
  if (!/^(OWNED|LICENSED|LINK_ONLY)/.test(rights)) throw new Error('Rights gate: unknown rights status');
}

function ytDescription_(v, col) {
  const cap = String(v[col('caption')]).split('\n\n').slice(0, 3).join('\n\n');
  return cap + '\n\nTrain with PRO SWIM in Ontario: https://proswim.club\n\n#swimming #swimtechnique #proswim';
}

// ---------- Supabase signed URL (Instagram must fetch media from a public HTTPS URL) ----------
function signedUrl_(fileId) {
  const p = props_();
  const file = DriveApp.getFileById(fileId);
  const objectPath = 'proswim-news/' + fileId + '-' + file.getName().replace(/[^\w.\-]/g, '_');
  const base = p.SUPABASE_URL + '/storage/v1/object';
  const auth = { Authorization: 'Bearer ' + p.SUPABASE_SERVICE_KEY, apikey: p.SUPABASE_SERVICE_KEY };
  const up = UrlFetchApp.fetch(base + '/' + p.SUPABASE_BUCKET + '/' + objectPath, {
    method: 'post', headers: Object.assign({ 'x-upsert': 'true' }, auth),
    contentType: file.getMimeType(), payload: file.getBlob().getBytes(), muteHttpExceptions: true });
  if (up.getResponseCode() >= 300) throw new Error('Supabase upload ' + up.getContentText());
  const sig = UrlFetchApp.fetch(base + '/sign/' + p.SUPABASE_BUCKET + '/' + objectPath, {
    method: 'post', headers: auth, contentType: 'application/json',
    payload: JSON.stringify({ expiresIn: 3600 }) });
  return p.SUPABASE_URL + '/storage/v1' + JSON.parse(sig.getContentText()).signedURL;
}

// ---------- Instagram Graph API ----------
function graph_(path, params, method) {
  const p = props_();
  params = Object.assign({ access_token: p.IG_ACCESS_TOKEN }, params || {});
  const res = UrlFetchApp.fetch(GRAPH + path, { method: method || 'post', payload: params, muteHttpExceptions: true });
  const body = JSON.parse(res.getContentText());
  if (body.error) throw new Error('IG: ' + body.error.message);
  return body;
}

function waitReady_(containerId) {
  for (let i = 0; i < 40; i++) {
    const s = graph_('/' + containerId + '?fields=status_code&access_token=' + props_().IG_ACCESS_TOKEN, null, 'get');
    if (s.status_code === 'FINISHED') return;
    if (s.status_code === 'ERROR') throw new Error('IG container processing error');
    Utilities.sleep(10000);
  }
  throw new Error('IG container timeout');
}

function igReel_(videoFileId, caption, coverFileId) {
  const ig = props_().IG_USER_ID;
  const params = { media_type: 'REELS', video_url: signedUrl_(videoFileId), caption, share_to_feed: 'true' };
  if (coverFileId) params.cover_url = signedUrl_(coverFileId);
  const c = graph_('/' + ig + '/media', params);
  waitReady_(c.id);
  return graph_('/' + ig + '/media_publish', { creation_id: c.id }).id;
}

function igCarousel_(imageFileIds, caption) {
  const ig = props_().IG_USER_ID;
  const children = imageFileIds.slice(0, 10).map(id =>
    graph_('/' + ig + '/media', { image_url: signedUrl_(id), is_carousel_item: 'true' }).id);
  const c = graph_('/' + ig + '/media', { media_type: 'CAROUSEL', children: children.join(','), caption });
  waitReady_(c.id);
  return graph_('/' + ig + '/media_publish', { creation_id: c.id }).id;
}

// ---------- YouTube (Advanced Service "YouTube") ----------
function ytUpload_(fileId, title, description, publishAt) {
  const blob = DriveApp.getFileById(fileId).getBlob();
  const resource = {
    snippet: { title: String(title).slice(0, 100), description, categoryId: '17', defaultLanguage: 'en',
               tags: ['swimming', 'swim technique', 'swim coach', 'PRO SWIM', 'Coach Pavlo'] },
    status: publishAt ? { privacyStatus: 'private', publishAt, selfDeclaredMadeForKids: false }
                      : { privacyStatus: 'public', selfDeclaredMadeForKids: false },
  };
  return YouTube.Videos.insert(resource, 'snippet,status', blob).id;
}

function archive_(fileIds) {
  const id = props_().ARCHIVE_FOLDER_ID;
  if (!id) return;
  const dest = DriveApp.getFolderById(id);
  fileIds.forEach(f => { try { DriveApp.getFileById(f).moveTo(dest); } catch (e) {} });
}

// ---------- Daily digest: what is due today / what is missing ----------
function dailyDigest() {
  const { values, col } = rows_();
  const today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  const in3 = Utilities.formatDate(new Date(Date.now() + 3 * 864e5), TZ, 'yyyy-MM-dd');
  const lines = [];
  for (let r = 1; r < values.length; r++) {
    const v = values[r];
    const d = Utilities.formatDate(new Date(v[col('date')]), TZ, 'yyyy-MM-dd');
    if (d < today || d > in3) continue;
    const st = v[col('status')];
    const flag = st === 'Scheduled' ? '🟢' : st === 'Published' ? '✅' : '🟠 NEEDS ACTION';
    lines.push(`${flag} ${d} ${v[col('publish_time_et')]} ${v[col('format')]} — ${v[col('title')]} [${st}]`);
  }
  if (lines.length) MailApp.sendEmail(props_().ADMIN_EMAIL, 'ProSwim. News — next 3 days', lines.join('\n'));
}
