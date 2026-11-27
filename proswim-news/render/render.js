// Renders ProSwim. News carousels (1080x1350) and reel covers (1080x1920)
// in the PRO SWIM brand style. Input: JSON from build.py. Output: PNG files.
// Usage: node render.js <jobs.json> <outDir>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BRAND = {
  ink: '#03132C', navy: '#031845', ocean: '#043372', pool: '#1B82C5',
  aqua: '#63E9F7', aquaSoft: '#82EEFA', ice: '#ECF5FA',
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function shell(w, h, inner) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:${w}px;height:${h}px;font-family:'Inter','Inter Display',sans-serif;color:#fff;overflow:hidden;
    background:radial-gradient(120% 80% at 85% 0%, ${BRAND.pool}55 0%, transparent 55%),
               radial-gradient(90% 60% at 0% 100%, ${BRAND.aqua}22 0%, transparent 60%),
               linear-gradient(160deg, ${BRAND.ocean} 0%, ${BRAND.navy} 45%, ${BRAND.ink} 100%);}
  .lanes{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 178px,rgba(99,233,247,.05) 178px 180px)}
  .wm{position:absolute;left:72px;top:64px;font-family:'Inter Display';font-weight:900;font-style:italic;font-size:40px;letter-spacing:-1px}
  .wm b{color:${BRAND.aqua};font-size:26px;font-style:normal;font-weight:700;margin-left:2px}
  .wm small{display:block;font-size:14px;letter-spacing:5px;font-style:normal;font-weight:700;color:${BRAND.aquaSoft};margin-top:2px}
  .count{position:absolute;right:72px;top:72px;font-weight:700;font-size:24px;color:${BRAND.aquaSoft};letter-spacing:2px}
  .kicker{display:inline-block;font-weight:800;font-size:26px;letter-spacing:6px;color:${BRAND.ink};background:${BRAND.aqua};padding:10px 20px;border-radius:999px}
  h1{font-family:'Inter Display';font-weight:900;font-style:italic;text-transform:uppercase;line-height:.98;letter-spacing:-2px;text-shadow:0 6px 30px rgba(0,0,0,.35)}
  .body{font-weight:500;color:#DDEFF7;line-height:1.35}
  .foot{position:absolute;left:72px;right:72px;bottom:60px;display:flex;justify-content:space-between;font-weight:600;font-size:24px;color:${BRAND.aquaSoft}}
  .bar{position:absolute;left:72px;bottom:118px;width:120px;height:8px;border-radius:8px;background:linear-gradient(90deg,${BRAND.aqua},${BRAND.pool})}
  .swipe{color:#fff}
  </style></head><body><div class="lanes"></div>${inner}</body></html>`;
}

function slideHtml(s, i, n) {
  const [kicker, title, body] = s;
  const big = i === 0 || i === n - 1;
  const tSize = big ? (title.length > 34 ? 92 : 110) : (title.length > 30 ? 76 : 88);
  return shell(1080, 1350, `
    <div class="wm">PROSWIM<b>.club</b><small>OLYMPIC MENTALITY</small></div>
    <div class="count">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</div>
    <div style="position:absolute;left:72px;right:72px;top:${big ? 360 : 330}px">
      <span class="kicker">${esc(kicker)}</span>
      <h1 style="font-size:${tSize}px;margin-top:44px">${esc(title)}</h1>
      <p class="body" style="font-size:${big ? 40 : 42}px;margin-top:40px;max-width:900px">${esc(body)}</p>
    </div>
    <div class="bar"></div>
    <div class="foot"><span>Coach Pavlo · @proswim.news</span><span class="swipe">${i < n - 1 ? 'SWIPE →' : 'SAVE ★'}</span></div>`);
}

// ---------- Rich "flagship" slides (sets + science + keyword CTA) ----------
const RICH_CSS = `
  .k2{font-weight:800;font-size:24px;letter-spacing:7px;color:${BRAND.aqua};text-transform:uppercase}
  .src{font-weight:600;font-size:19px;letter-spacing:4px;color:#8FB3C9;text-transform:uppercase}
  .t2{font-family:'Inter Display';font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:-2px;line-height:.98;font-size:84px;margin-top:22px}
  .t2 span{color:${BRAND.aqua};display:block}
  .row{display:flex;align-items:center;gap:28px;background:rgba(3,19,44,.72);border:1px solid rgba(99,233,247,.18);border-radius:18px;padding:22px 28px;margin-top:14px}
  .row .n{font-family:'Inter Display';font-weight:900;font-style:italic;font-size:54px;color:${BRAND.aqua};min-width:230px;white-space:nowrap}
  .row .d{flex:1;font-weight:600;font-size:30px;line-height:1.25}
  .chip{background:${BRAND.aqua};color:${BRAND.ink};font-weight:800;font-size:18px;letter-spacing:3px;padding:10px 14px;border-radius:8px;white-space:nowrap}
  .lab{display:flex;justify-content:space-between;margin-top:34px;font-weight:700;font-size:20px;letter-spacing:5px;color:#B7CFDD}
  .chips{display:flex;gap:8px;margin-top:12px}
  .chips div{flex:1;text-align:center;font-family:'Inter Display';font-weight:900;font-style:italic;font-size:30px;padding:18px 6px;border-radius:10px;background:#0B2A55;color:#CFE6F2;text-transform:uppercase}
  .chips div:first-child,.chips div:last-child{background:${BRAND.aqua};color:${BRAND.ink}}
  .note{font-size:34px;line-height:1.35;color:#BCD3E0;margin-top:44px;font-weight:500}
  .note b{color:#fff}
  .bx{margin-top:30px}.bx .h{display:flex;justify-content:space-between;font-weight:700;font-size:21px;letter-spacing:4px;color:#D6E8F1}
  .bx .h i{font-style:normal;font-family:'Inter Display';font-weight:900;font-size:28px;letter-spacing:0;color:${BRAND.aqua}}
  .bx .tr{height:50px;border-radius:10px;background:rgba(255,255,255,.08);margin-top:10px;overflow:hidden}
  .bx .tr div{height:100%;border-radius:10px;background:linear-gradient(90deg,${BRAND.aqua},${BRAND.pool})}
  .box{border:2px solid rgba(99,233,247,.55);border-radius:16px;padding:22px 26px;margin-top:18px;background:rgba(3,19,44,.6)}
  .box.dim{border-color:rgba(255,255,255,.12)}
  .box small{display:block;font-weight:700;font-size:20px;letter-spacing:5px;color:${BRAND.aqua}}
  .box b{display:block;font-family:'Inter Display';font-weight:900;font-style:italic;font-size:46px;text-transform:uppercase;margin-top:6px}
  .stats{display:flex;border:1px solid rgba(99,233,247,.25);border-radius:18px;margin-top:40px;background:rgba(3,19,44,.6)}
  .stats div{flex:1;padding:26px 28px;border-left:1px solid rgba(255,255,255,.1)}.stats div:first-child{border:0}
  .stats b{display:block;font-family:'Inter Display';font-weight:900;font-style:italic;font-size:64px}
  .stats small{font-weight:700;font-size:19px;letter-spacing:5px;color:#B7CFDD}
  .pill{display:flex;justify-content:space-between;align-items:center;background:linear-gradient(90deg,${BRAND.aqua},${BRAND.aquaSoft});color:${BRAND.ink};border-radius:999px;padding:26px 48px;margin-top:40px}
  .pill span{font-weight:800;font-size:34px}.pill b{font-family:'Inter Display';font-weight:900;font-style:italic;font-size:68px;letter-spacing:1px}
  .ft{position:absolute;left:72px;right:72px;bottom:56px;display:flex;align-items:center;gap:18px;border-top:1px solid rgba(255,255,255,.12);padding-top:26px}
  .av{width:62px;height:62px;border-radius:50%;background:linear-gradient(135deg,${BRAND.aqua},${BRAND.pool});color:${BRAND.ink};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px}
  .ft .who{flex:1;font-weight:700;font-size:24px}.ft .who small{display:block;font-weight:500;font-size:19px;color:#9FBCCD}
  .ft .go{font-weight:700;font-size:21px;letter-spacing:5px;color:${BRAND.aquaSoft}}
  .light{background:linear-gradient(160deg,${BRAND.aquaSoft},${BRAND.aqua}) !important;color:${BRAND.ink}}
  .light .k2,.light .src,.light .t2 span{color:${BRAND.ink}} .light .note{color:#0A2A44}.light .note b{color:${BRAND.ink}}
  .light .bar .h{color:${BRAND.ink}}.light .bx .h i{color:${BRAND.ink}}.light .bx .tr{background:rgba(3,24,69,.15)}.light .bx .tr div{background:${BRAND.ink}}
  .light .ft{border-color:rgba(3,24,69,.25)}.light .ft .who small,.light .ft .go{color:#0A2A44}.light .av{background:${BRAND.ink};color:${BRAND.aqua}}
  .light .wm b,.light .wm small,.light .count{color:${BRAND.ink}}
  .light .bx .h span{color:#03132C !important}
`;

function richHtml(s, i, n) {
  const go = s.type === 'cta' ? 'FOLLOW FOR MORE →' : i === 0 ? 'SWIPE →' : 'KEEP GOING →';
  const head = `<div class="wm">PROSWIM<b>.club</b><small>OLYMPIC MENTALITY</small></div>
    <div class="count">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</div>`;
  const foot = `<div class="ft"><div class="av">CP</div><div class="who">Coach Pavlo<small>Head Coach · proswim.club</small></div><div class="go">${go}</div></div>`;
  const title = `<div class="t2">${esc(s.title)}<span>${esc(s.accent || '')}</span></div>`;
  let body = '';
  if (s.type === 'cover') {
    body = `<div style="position:absolute;left:72px;right:72px;bottom:230px">
      <div class="k2">${esc(s.kicker)}</div>
      <div class="t2" style="font-size:120px">${esc(s.title)}<span style="display:inline-block;background:${BRAND.aqua};color:${BRAND.ink};padding:0 18px;margin-top:10px">${esc(s.accent)}</span></div>
      <p class="note" style="font-size:36px">${esc(s.body)}</p></div>`;
  } else {
    let mid = '';
    if (s.rows) mid += `<div style="margin-top:36px">` + s.rows.map(([a, b, c]) => `<div class="row"><div class="n">${esc(a)}</div><div class="d">${esc(b)}</div>${c ? `<div class="chip">${esc(c)}</div>` : ''}</div>`).join('') + `</div>`;
    if (s.chips) mid += `<div class="lab"><span>${esc(s.chips_label || '')}</span></div><div class="chips">` + s.chips.map(c => `<div>${esc(c)}</div>`).join('') + `</div>`;
    if (s.bars) mid += s.bars.map(([a, b, v]) => `<div class="bx"><div class="h"><span>${esc(a)}</span><i>${esc(b)}</i></div><div class="tr"><div style="width:${Math.round(v * 100)}%"></div></div></div>`).join('');
    if (s.boxes) mid += s.boxes.map(([a, b], k) => `<div class="box ${k ? 'dim' : ''}"><small>${esc(a)}</small><b>${esc(b)}</b></div>`).join('');
    if (s.lines) mid += `<div style="margin-top:30px">` + s.lines.map(l => `<div class="row"><div class="d">${esc(l)}</div></div>`).join('') + `</div>`;
    if (s.stats) mid += `<div class="stats">` + s.stats.map(([a, b]) => `<div><b>${esc(a)}</b><small>${esc(b)}</small></div>`).join('') + `</div>`;
    if (s.keyword) mid += `<div class="pill"><span>Comment</span><b>${esc(s.keyword)}</b></div>`;
    const note = s.type === 'cta' ? `<p class="note" style="text-align:center;margin-top:22px;font-size:30px">${esc(s.body)}</p>`
                                  : `<p class="note">${esc(s.body)}</p>`;
    body = `<div style="position:absolute;left:72px;right:72px;top:${s.source ? 190 : 230}px">
      ${s.source ? `<div class="src">${esc(s.source)}</div><div style="height:26px"></div>` : ''}
      <div class="k2">${esc(s.kicker)}</div>${title}${mid}${note}</div>`;
  }
  const html = shell(1080, 1350, head + body + foot).replace('</style>', RICH_CSS + '</style>');
  return s.light ? html.replace('<body>', '<body class="light">') : html;
}

function coverHtml(c) {
  // Reel cover: keep text inside the 1080x1350 centre safe area (grid crop)
  const lines = c.lines.map((l, k) => `<p class="body" style="font-size:44px;margin-top:${k ? 18 : 48}px">• ${esc(l)}</p>`).join('');
  return shell(1080, 1920, `
    <div class="wm" style="top:330px">PROSWIM<b>.club</b><small>OLYMPIC MENTALITY</small></div>
    <div style="position:absolute;left:72px;right:72px;top:560px">
      <span class="kicker">${esc(c.rubric.toUpperCase())}</span>
      <h1 style="font-size:${c.title.length > 30 ? 104 : 124}px;margin-top:44px">${esc(c.title)}</h1>
      ${lines}
    </div>
    <div class="foot" style="bottom:330px"><span>Coach Pavlo</span><span>@proswim.news</span></div>`);
}

(async () => {
  const [jobsFile, outDir] = process.argv.slice(2);
  const jobs = JSON.parse(fs.readFileSync(jobsFile, 'utf8'));
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const job of jobs) {
    if (job.type === 'carousel') {
      for (let i = 0; i < job.slides.length; i++) {
        await page.setViewportSize({ width: 1080, height: 1350 });
        const sl = job.slides[i];
        const html = Array.isArray(sl) ? slideHtml(sl, i, job.slides.length) : richHtml(sl, i, job.slides.length);
        await page.setContent(html, { waitUntil: 'load' });
        await page.screenshot({ path: path.join(outDir, `${job.id}_slide${String(i + 1).padStart(2, '0')}.png`) });
      }
    } else {
      await page.setViewportSize({ width: 1080, height: 1920 });
      await page.setContent(coverHtml(job), { waitUntil: 'load' });
      await page.screenshot({ path: path.join(outDir, `${job.id}_cover.png`) });
    }
  }
  await browser.close();
})();
