/**
 * ProSwim. News — approval gate. NOTHING is published without the owner's "Approve".
 *
 * Flow per calendar row:
 *   Ready (media_file_ids filled)
 *     --requestApprovals(), up to APPROVAL_WINDOW_HOURS before publish time-->
 *   Awaiting approval  -> email to OWNER_EMAIL with a full preview:
 *                         WHAT (slides/cover + caption + hashtags), WHERE (IG / YouTube), WHEN (ET)
 *                         + buttons  [Approve]  [Reject]  [Open preview page]
 *     --owner clicks Approve-->  Approved   -> publishDue() publishes at the scheduled time
 *     --owner clicks Reject -->  Rejected   -> never published (edit the row and set Ready again)
 *     --time passes, no decision--> Missed — not approved (never auto-published)
 *
 * The owner can also approve directly in the sheet by setting status = Approved.
 *
 * Extra Script properties:
 *   OWNER_EMAIL            who approves (defaults to ADMIN_EMAIL)
 *   APPROVAL_SECRET        long random string used to sign approval links
 *   WEBAPP_URL             URL of this script deployed as a Web app (Execute as: Me, Access: Anyone)
 *   APPROVAL_WINDOW_HOURS  default 48
 */

function sign_(id, action) {
  const raw = Utilities.computeHmacSha256Signature(id + '|' + action, props_().APPROVAL_SECRET);
  return Utilities.base64EncodeWebSafe(raw).replace(/=+$/, '');
}

function link_(id, action) {
  return props_().WEBAPP_URL + '?id=' + encodeURIComponent(id) + '&action=' + action + '&sig=' + sign_(id, action);
}

function whenOf_(v, col) {
  const t = v[col('publish_time_et')];
  const hhmm = t instanceof Date ? Utilities.formatDate(t, TZ, 'HH:mm') : String(t).padStart(5, '0');
  return Utilities.parseDate(Utilities.formatDate(new Date(v[col('date')]), TZ, 'yyyy-MM-dd') + ' ' + hhmm, TZ, 'yyyy-MM-dd HH:mm');
}

function where_(fmt) {
  if (fmt === 'REEL') return 'Instagram Reels + YouTube Shorts';
  if (fmt === 'CAROUSEL') return 'Instagram (carousel post)';
  if (fmt === 'YOUTUBE LONG') return 'YouTube (long video)';
  return fmt;
}

function esc_(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/** HTML preview used both in the email and on the web page. */
function previewHtml_(v, col, forEmail) {
  const id = v[col('id')], fmt = v[col('format')];
  const ids = String(v[col('media_file_ids')]).split(/[\s,]+/).filter(Boolean);
  const when = Utilities.formatDate(whenOf_(v, col), TZ, "EEEE, MMM d yyyy 'at' HH:mm 'ET'");
  const images = {};
  let thumbs = '';
  ids.forEach((fid, i) => {
    const f = DriveApp.getFileById(fid);
    const isImg = /^image\//.test(f.getMimeType());
    if (isImg && forEmail && i < 10) {
      images['img' + i] = f.getBlob().setName(f.getName());
      thumbs += `<img src="cid:img${i}" width="180" style="margin:4px;border-radius:8px">`;
    } else if (isImg) {
      thumbs += `<img src="https://drive.google.com/thumbnail?id=${fid}&sz=w400" width="180" style="margin:4px;border-radius:8px">`;
    } else {
      thumbs += `<p>🎬 <a href="https://drive.google.com/file/d/${fid}/view">Watch the video: ${esc_(f.getName())}</a></p>`;
    }
  });
  const btn = (label, href, bg) => `<a href="${href}" style="display:inline-block;padding:14px 26px;margin:6px;border-radius:999px;background:${bg};color:#03132C;font-weight:800;text-decoration:none">${label}</a>`;
  const html = `
  <div style="font-family:Arial,sans-serif;max-width:720px;color:#03132C">
    <h2 style="margin:0">ProSwim. News — approval needed</h2>
    <table style="margin:12px 0;font-size:15px">
      <tr><td><b>WHAT</b></td><td>${esc_(id)} · ${esc_(fmt)} · ${esc_(v[col('rubric')])}<br><b>${esc_(v[col('title')])}</b></td></tr>
      <tr><td><b>WHERE</b></td><td>${where_(fmt)}</td></tr>
      <tr><td><b>WHEN</b></td><td>${when}</td></tr>
      <tr><td><b>RIGHTS</b></td><td>${esc_(v[col('rights')])} ${v[col('media_check')] ? '· ' + esc_(v[col('media_check')]) : ''}</td></tr>
    </table>
    <div>${thumbs}</div>
    <h3>Instagram caption</h3>
    <pre style="white-space:pre-wrap;background:#ECF5FA;padding:14px;border-radius:10px">${esc_(v[col('caption')])}\n\n${esc_(v[col('hashtags')])}</pre>
    ${v[col('yt_title')] ? `<p><b>YouTube title:</b> ${esc_(v[col('yt_title')])}</p>` : ''}
    <div style="margin-top:18px">
      ${btn('✅ APPROVE', link_(id, 'approve'), '#63E9F7')}
      ${btn('❌ REJECT', link_(id, 'reject'), '#F7B2B2')}
      ${forEmail ? btn('👁 Open preview', link_(id, 'preview'), '#ECF5FA') : ''}
    </div>
    <p style="color:#666;font-size:12px">Nothing is published without your approval. If you don't decide before the scheduled time, the post is skipped.</p>
  </div>`;
  return { html, images };
}

/** Hourly: send approval requests for posts coming up in the next APPROVAL_WINDOW_HOURS. */
function requestApprovals() {
  const p = props_();
  const windowMs = (Number(p.APPROVAL_WINDOW_HOURS) || 48) * 3600e3;
  const { sh, values, col } = rows_();
  const now = Date.now();
  for (let r = 1; r < values.length; r++) {
    const v = values[r];
    const st = v[col('status')];
    const set = (name, val) => sh.getRange(r + 1, col(name) + 1).setValue(val);
    const when = whenOf_(v, col).getTime();
    if (st === 'Awaiting approval' && when <= now) {
      set('status', 'Missed — not approved');
      MailApp.sendEmail(p.OWNER_EMAIL || p.ADMIN_EMAIL, 'ProSwim. News — skipped (not approved): ' + v[col('id')],
        'The post "' + v[col('title')] + '" was not approved before its time and was NOT published. Set status back to Ready with a new date to reschedule.');
      continue;
    }
    if (st !== 'Ready' || !String(v[col('media_file_ids')]).trim()) continue;
    if (when - now > windowMs || when <= now) continue;
    try { gate_(v, col); } catch (e) { set('last_error', String(e)); continue; }
    const { html, images } = previewHtml_(v, col, true);
    MailApp.sendEmail({
      to: p.OWNER_EMAIL || p.ADMIN_EMAIL,
      subject: `Approve? ${v[col('id')]} · ${where_(v[col('format')])} · ${Utilities.formatDate(new Date(when), TZ, 'EEE MMM d HH:mm')} ET`,
      htmlBody: html, inlineImages: images,
    });
    set('status', 'Awaiting approval');
    set('approval_sent_at', new Date());
  }
}

/** Web app endpoint for the Approve / Reject / Preview buttons. */
function doGet(e) {
  const id = e.parameter.id, action = e.parameter.action, sig = e.parameter.sig;
  const page = body => HtmlService.createHtmlOutput(body).setTitle('ProSwim. News approval');
  if (!id || !action || sig !== sign_(id, action)) return page('<h3>Invalid or expired link.</h3>');
  const { sh, values, col } = rows_();
  const r = values.findIndex((v, i) => i > 0 && v[col('id')] === id);
  if (r < 1) return page('<h3>Post not found: ' + esc_(id) + '</h3>');
  const v = values[r];
  const st = v[col('status')];
  const set = (name, val) => sh.getRange(r + 1, col(name) + 1).setValue(val);
  if (action === 'preview') return page(previewHtml_(v, col, false).html + `<p>Current status: <b>${esc_(st)}</b></p>`);
  if (st !== 'Awaiting approval') return page(`<h3>${esc_(id)} is already "${esc_(st)}". Nothing changed.</h3>`);
  if (whenOf_(v, col).getTime() <= Date.now()) return page('<h3>Too late: the scheduled time has passed. Reschedule it in the sheet.</h3>');
  if (action === 'approve') {
    set('status', 'Approved'); set('approved_at', new Date());
    return page(`<h2>✅ Approved</h2><p>${esc_(v[col('title')])}<br>will be published to <b>${where_(v[col('format')])}</b> on <b>${Utilities.formatDate(whenOf_(v, col), TZ, "EEE MMM d, HH:mm 'ET'")}</b>.</p>`);
  }
  if (action === 'reject') {
    set('status', 'Rejected'); set('approved_at', '');
    return page(`<h2>❌ Rejected</h2><p>${esc_(v[col('title')])} will NOT be published. Edit the row and set status back to Ready to send it again.</p>`);
  }
  return page('<h3>Unknown action.</h3>');
}
