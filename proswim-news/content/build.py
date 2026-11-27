"""Build ProSwim. News deliverables from plan.py.

Outputs (in ../out):
  calendar.csv            - 12-week content calendar (sheet source + publisher input)
  W01_packages.md, ...    - publish-ready post packages per week
  render_jobs.json        - carousel slides + reel covers for render.js
"""
import csv
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import plan  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")
os.makedirs(OUT, exist_ok=True)

rows = plan.calendar()
cols = ["id", "date", "day", "publish_time_et", "week", "theme", "format", "rubric", "title", "hook",
        "platforms", "production", "source", "rights", "hashtags", "yt_title", "caption", "status",
        "media_file_ids", "media_check", "ig_media_id", "yt_video_id", "published_at", "last_error",
        "approval_sent_at", "approved_at"]
with open(os.path.join(OUT, "calendar.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=cols)
    w.writeheader()
    for r in rows:
        w.writerow({c: r.get(c, "") for c in cols})

jobs = []
for wk in (0, 1):
    theme = plan.WEEKS[wk][0]
    md = [f"# ProSwim. News — Week {wk+1:02d}: {theme}", "",
          "Publish times are Eastern Time (Toronto). Reels: IG Reels + YouTube Shorts (same file). "
          "Carousels: Instagram (PNG slides in this folder).", ""]
    week_rows = [x for x in rows if x["week"] == wk + 1 and x["format"] != "YOUTUBE LONG"]
    for r in week_rows:
        n = r["id"].split("-")[1]
        p = plan.P[(wk, "F")] if n == "8" else plan.P[(wk, int(n) - 1)]
        md += [f"## {r['id']} · {r['date']} ({r['day']}) {r['publish_time_et']} ET — {r['rubric']}",
               f"**{r['title']}**", "",
               f"- Format: {r['format']} · Platforms: {r['platforms']}",
               f"- Rights: {r['rights']}",
               f"- Production: {p.get('shoot', r['production'])}",
               f"- Source: {r['source']}", ""]
        if p.get("keyword"):
            md += [f"- **DM keyword: {p['keyword']}** — auto-reply sends the lead-magnet program (see 08_Lead_Magnets)", ""]
        if "slides" in p:
            md.append("### Slides")
            for i, sl in enumerate(p["slides"], 1):
                if isinstance(sl, dict):
                    md.append(f"{i}. [{sl['type']}] **{sl.get('kicker','')}** — {sl.get('title','')} {sl.get('accent','')} — _{sl.get('body','')}_")
                else:
                    k, t, b = sl
                    md.append(f"{i}. **{k}** — {t} — _{b}_")
            md.append("")
            jobs.append(dict(type="carousel", id=r["id"], slides=p["slides"]))
        else:
            md += ["### Hook", p["hook"], "", "### On-screen text"] + [f"- {t}" for t in p["on_screen"]] + \
                  ["", "### Script / shot list", "```", p["script"].strip(), "```", ""]
            jobs.append(dict(type="cover", id=r["id"], rubric=r["rubric"].split(" (")[0],
                             title=p["on_screen"][0].title() if p["on_screen"][0].isupper() else p["on_screen"][0],
                             lines=p["on_screen"][1:4]))
        md += ["### Instagram caption", "```", plan.render_caption(p).strip(), "", r["hashtags"], "```", ""]
        if r["format"] == "REEL":
            md += ["### YouTube Shorts", f"- Title: {r['yt_title']}",
                   f"- Description: first 2 paragraphs of the caption + \"Train with PRO SWIM: https://proswim.club\"",
                   f"- Tags: {plan.YT_TAGS}", ""]
        if p.get("yt_long"):
            md += ["## Weekly YouTube long-form (Sunday 10:00 ET)", f"**{p['yt_long']['title']}**", "",
                   "Chapters:", "```", p["yt_long"]["outline"], "```", ""]
        md.append("---")
    with open(os.path.join(OUT, f"W{wk+1:02d}_packages.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(md))

with open(os.path.join(OUT, "render_jobs.json"), "w", encoding="utf-8") as f:
    json.dump(jobs, f, ensure_ascii=False, indent=1)
print(len(rows), "calendar rows;", len(jobs), "render jobs")
