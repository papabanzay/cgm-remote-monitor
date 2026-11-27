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
        await page.setContent(slideHtml(job.slides[i], i, job.slides.length), { waitUntil: 'load' });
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
