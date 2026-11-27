"""ProSwim. News — content source of truth.

Every row of the content calendar is generated from this file.
Weeks 1-2 carry fully written, publish-ready packages; weeks 3-12 carry
topic, hook, format and source so a package can be written in the same shape.

Rights field (gate for the publisher):
  OWNED      - footage filmed by PRO SWIM with signed media release
  LICENSED   - written permission from the rights holder is on file
  LINK_ONLY  - reference only; the clip itself must NOT appear in the post
All library clips (World Aquatics, The Race Club, NBC, Speedo...) are LINK_ONLY
until a licence is on file. Breakdowns are therefore produced as Coach Pavlo
on camera + PRO SWIM diagrams/demo footage, with the original credited by link.
"""

import datetime as dt

START = dt.date(2026, 11, 30)  # Monday
LIB = "https://drive.google.com/drive/folders/1rbm6e5LZtcKS9OL5lx8C26Y3EZzfFrDs"

SIGN = "— Coach Pavlo\nHead Coach, PRO SWIM | proswim.club"
CTA_BOOK = "Train with us in Ontario → proswim.club (link in bio)"
CTA_SAVE = "Save this for your next practice and send it to your swim buddy."
CTA_FOLLOW = "Follow @proswim.news for a new breakdown every day."

# Instagram allows max 5 hashtags per post. YouTube: up to 3 shown above title.
TAGS = {
    "breast": "#breaststroke #swimtechnique #swimcoach #competitiveswimming #proswim",
    "free":   "#freestyle #swimtechnique #swimtraining #competitiveswimming #proswim",
    "fly":    "#butterfly #swimtechnique #swimcoach #competitiveswimming #proswim",
    "back":   "#backstroke #swimtechnique #swimcoach #competitiveswimming #proswim",
    "im":     "#individualmedley #swimtechnique #swimcoach #competitiveswimming #proswim",
    "turns":  "#swimturns #underwaters #swimtechnique #competitiveswimming #proswim",
    "set":    "#swimworkout #swimset #swimtraining #swimmers #proswim",
    "dry":    "#drylandtraining #swimmobility #swimstrength #swimmers #proswim",
    "local":  "#ontarioswimming #torontoswimming #swimcamp #swimclinic #proswim",
    "mind":   "#swimmindset #olympicmentality #swimmers #swimcoach #proswim",
}
YT_TAGS = "swimming, swim technique, swim coach, competitive swimming, swim drills, PRO SWIM, Coach Pavlo"

RUBRICS = {
    "Mon": ("REEL", "Pro Breakdown"),
    "Tue": ("REEL", "Drill of the Week"),
    "Wed": ("CAROUSEL", "Fix It"),
    "Thu": ("REEL", "Myth vs Fact"),
    "Fri": ("REEL", "Race IQ / PRO SWIM Life"),
    "Sat": ("CAROUSEL", "Save This Set"),
    "Sun": ("REEL", "Dryland & Mobility"),
}

# ---------------------------------------------------------------------------
# WEEK THEMES (12 weeks). Each: theme, tag key, library source, 7 topics.
# ---------------------------------------------------------------------------
WEEKS = [
    ("Breaststroke Lab — Adam Peaty", "breast", "Брасс / Adam Peaty (10 MP4 + index)", [
        "Why Adam Peaty's head barely moves",
        "2 Kicks, 1 Pull — the timing drill",
        "5 breaststroke timing mistakes (and the fix)",
        "Myth: a longer glide always makes breaststroke faster",
        "Olympic Performance Skill Lab — Brantford, Dec 5",
        "Breaststroke tempo set (save it)",
        "3 hip mobility moves for a stronger breaststroke kick",
    ]),
    ("Freestyle Pacing — David Popovici", "free", "Кроль / Distance / David Popovici", [
        "How Popovici swims the back half of a 200 free",
        "6-Kick Switch — rotation drill",
        "How to split your 200 freestyle",
        "Myth: more strokes = more speed",
        "Christmas Break Camps — Toronto Pan Am, Dec 20–24 & 26–30",
        "200 free race-pace set (save it)",
        "Thoracic rotation for a longer freestyle stroke",
    ]),
    ("Butterfly Rhythm — McIntosh & Dressel", "fly", "Баттерфляй / Summer McIntosh, Caeleb Dressel, Roland Schoeman", [
        "Summer McIntosh: arms + two kicks in one rhythm",
        "Left, Right, Front — butterfly drill",
        "Why your butterfly dies after 25 m",
        "Myth: butterfly is all shoulders",
        "Race IQ: sprint fly tempo vs 200 fly tempo",
        "Butterfly rhythm set (save it)",
        "Core sequence for a smoother body wave",
    ]),
    ("Backstroke Engine — Smith & McKeown", "back", "Спина / Regan Smith, Kaylee McKeown, Junya Koga", [
        "Regan Smith: long course vs short course rhythm",
        "Body Rotation Drill (no arms)",
        "Backstroke: hips sinking? Check these 4 things",
        "Myth: backstroke kick is just for balance",
        "Holiday at home: 15-min dryland for swimmers",
        "Backstroke kick + rotation set (save it)",
        "Shoulder care routine for backstrokers",
    ]),
    ("New Season Goals — Olympic Mentality", "mind", "Спина / Hubert Kos + coach content", [
        "Hubert Kos: the 50 back finish",
        "One Arm Backstroke — catch drill",
        "How to set swim goals that actually work",
        "Myth: more yardage always means faster times",
        "PRO SWIM 2027: private, clinics, camps — what's next",
        "Test set: track your progress every 6 weeks",
        "Sleep, food, recovery — the 3 things swimmers skip",
    ]),
    ("Turns & Underwaters — Marchand & Kornev", "turns", "Брасс / Léon Marchand underwater; Кроль / Egor Kornev 25 m", [
        "Léon Marchand underwater: the 5th stroke",
        "Dolphin kick on your back — drill",
        "Flip turn: 5 mistakes that cost you 0.3 s",
        "Myth: you should breathe right after the wall",
        "Race IQ: Egor Kornev's short-course walls",
        "Underwater kick set (save it)",
        "Ankle mobility for a faster dolphin kick",
    ]),
    ("Breaststroke Kick — Soni & Douglass", "breast", "Брасс / Rebecca Soni drills; Kate Douglass underwater", [
        "Kate Douglass: the 200 breast pullout",
        "Rebecca Soni Speed Kick drill",
        "Breaststroke kick: knees too wide? Fix it",
        "Myth: breaststroke kick is all about the knees",
        "Clinic spotlight: breaststroke kick clinic",
        "Breaststroke kick set (save it)",
        "Knee-friendly strength for breaststrokers",
    ]),
    ("IM Transitions — Summer McIntosh", "im", "Брасс / Summer McIntosh back-to-breast turn", [
        "McIntosh: the back-to-breast crossover turn",
        "Fly-to-back turn — drill progression",
        "IM turns legal checklist (DQ-proof)",
        "Myth: IM is just four strokes in a row",
        "Skill Lab recap — IM transitions",
        "200 IM transition set (save it)",
        "Hip flexibility for all four strokes",
    ]),
    ("Sprint Butterfly — Walsh, Ponti, Grousset", "fly", "Баттерфляй / Gretchen Walsh; Noè Ponti & Maxime Grousset", [
        "Gretchen Walsh: how sprint fly stays flat",
        "Freestyle Kick Butterfly — drill",
        "Breathing in fly: every stroke or every 2?",
        "Myth: sprinting is just trying harder",
        "Race IQ: Ponti vs Grousset — two sprint styles",
        "50 fly speed set (save it)",
        "Explosive dryland for sprinters",
    ]),
    ("Distance Freestyle — O'Callaghan", "free", "Кроль / Distance / Mollie O'Callaghan 200 m", [
        "Mollie O'Callaghan: an easy-looking 200 free",
        "Catch-up with breathing pattern — drill",
        "Breathing every 2, 3 or 4? Coach's answer",
        "Myth: distance swimmers don't need speed",
        "Athlete story: from 2:10 to 2:02 (PRO SWIM swimmer)",
        "Threshold freestyle set (save it)",
        "Lat & shoulder mobility for long freestyle",
    ]),
    ("Starts & Breakouts", "turns", "Брасс / Adam Peaty start (01, 02, 04)", [
        "Adam Peaty's start: slow motion explained",
        "Breakout drill: first stroke timing",
        "Track start vs grab start",
        "Myth: the dive is only about legs",
        "Race IQ: the first 15 m decide sprint races",
        "Starts & breakouts set (save it)",
        "Jump training for faster starts",
    ]),
    ("Best Of + Spring Programs", "local", "Archive top performers", [
        "Top 3 breakdowns of the season",
        "Your most-saved drill — revisited",
        "12 weeks of coaching in one carousel",
        "Myth roundup: 5 myths we busted",
        "Spring programs open — private, clinics, camps",
        "Coach Pavlo's favorite set (save it)",
        "Q&A: your questions, answered",
    ]),
]

# ---------------------------------------------------------------------------
# FULL PACKAGES — weeks 1 and 2 (publish-ready)
# key = (week_index, day_index)
# ---------------------------------------------------------------------------
P = {}

P[(0, 0)] = dict(
    hook="Watch Adam Peaty's head. It almost never moves.",
    on_screen=["WHY PEATY'S HEAD BARELY MOVES", "Head rides WITH the shoulders", "Breathe with the body, not the chin", "Eyes down on the lunge"],
    script="""0-2s  HOOK (Coach Pavlo, poolside, freeze-frame diagram): "Watch Adam Peaty's head. It almost never moves."
2-8s  Diagram: neutral spine line from crown to hips. "His head stays in line with his spine. It rides with the shoulders - it never leads."
8-15s PRO SWIM swimmer demo, side view: wrong (chin lifts to breathe) vs right (shoulders rise, head follows).
15-22s "The breath comes from the body rising, not from the chin lifting. Lift the chin and your hips drop."
22-28s Demo: eyes down as hands shoot forward. "On the lunge, eyes go down and the head stays between the arms."
28-32s CTA: "Try it tomorrow: 4 x 50 breaststroke thinking only about your head. Watch the original Peaty underwater footage - link in caption."
""",
    caption="""Watch Adam Peaty's head. It almost never moves. 👀

One of the most underrated details in elite breaststroke is head position. Here's what we coach at PRO SWIM:

1️⃣ The head stays in line with the spine. It rides with the shoulders — it never leads.
2️⃣ You breathe because the body rises, not because the chin lifts. Lift the chin and the hips drop.
3️⃣ On the lunge forward, the eyes go down and the head stays between the arms.

Try it: 4 x 50 breaststroke, thinking ONLY about your head. Film one length if you can — you'll see the difference.

📺 Original footage: World Aquatics — Adam Peaty underwater (search "Adam Peaty underwater World Aquatics").

{sign}

{follow}""",
    yt_title="Why Adam Peaty's Head Barely Moves #shorts #swimming #breaststroke",
    source="Брасс/Adam Peaty: BONUS_Adam_Peaty_Head_Position_Analysis.mp4, 03_Underwater_2017",
    shoot="Coach Pavlo poolside (vertical 9:16), 1 swimmer demo side-view underwater (GoPro), diagram overlay",
)

P[(0, 1)] = dict(
    hook="This one drill fixes 80% of breaststroke timing problems.",
    on_screen=["2 KICKS, 1 PULL", "Pull → kick → glide → kick", "Arms stay forward on kick #2", "4 x 50 · rest 20 s"],
    script="""0-2s  HOOK: "This one drill fixes most breaststroke timing problems."
2-10s Demo (overhead + side): 1 full stroke, then an extra kick with arms extended.
10-18s Pavlo VO: "The second kick teaches you to finish the kick BEFORE the arms start again. Pull, breathe, kick, stretch - kick again."
18-25s Common error (demo): arms start pulling during the second kick. Red X.
25-30s Set card on screen + CTA "Save it."
""",
    caption="""This one drill fixes most breaststroke timing problems. 🐸

2 KICKS, 1 PULL
• 1 full stroke (pull → breathe → kick → stretch)
• then ONE extra kick with the arms locked forward
• repeat

Why it works: it forces you to finish the kick before the arms start again. That's the moment most swimmers lose speed — pulling while the legs are still recovering.

Common mistake: starting the next pull during the second kick. Stay long. Let the kick push you.

Try: 4 x 50 drill, rest 20 s → 4 x 50 swim holding the same feeling.

{save}

{sign}""",
    yt_title="2 Kicks 1 Pull: The Breaststroke Timing Drill #shorts #swimming",
    source="PRO SWIM own demo (OWNED). Reference: Брасс/Rebecca Soni drill cards",
    shoot="Swimmer demo overhead (deck, 9:16) + underwater side; Pavlo VO",
)

P[(0, 2)] = dict(
    hook="5 breaststroke timing mistakes (and the fix)",
    slides=[
        ("FIX IT · BREASTSTROKE", "5 timing mistakes that slow your breaststroke", "Swipe → and check which one is yours"),
        ("MISTAKE 01", "Pulling while you kick", "FIX: finish the kick, then start the pull. Drill: 2 kicks, 1 pull."),
        ("MISTAKE 02", "Lifting the chin to breathe", "FIX: let the shoulders rise. The head follows the spine."),
        ("MISTAKE 03", "Pulling too wide and too deep", "FIX: hands stay in front of the shoulders. Fast in-sweep, then shoot forward."),
        ("MISTAKE 04", "Slow hand recovery", "FIX: hands shoot forward FASTER than they pulled. Elbows squeeze, then lunge."),
        ("MISTAKE 05", "Gliding the same in a 50 and a 200", "FIX: shorter glide for sprints, longer for 200s. Match glide to race pace."),
        ("COACH PAVLO", "Pick ONE fix per practice.", "Save this · Share with your lane · Book a technique session at proswim.club"),
    ],
    caption="""5 breaststroke timing mistakes we see every week at PRO SWIM — and how to fix them. Swipe →

Most swimmers try to fix everything at once. Don't. Pick ONE fix per practice, make it automatic, then move to the next.

Which one is yours? Tell me the number in the comments and I'll reply with a drill. 👇

{save}

{sign}""",
    source="Coach content + Брасс/Adam Peaty index",
)

P[(0, 3)] = dict(
    hook="Myth: a longer glide always makes breaststroke faster.",
    on_screen=["MYTH ❌ Longer glide = faster", "FACT ✅ Glide must match race speed", "50: short glide, high tempo", "200: longer glide, same timing"],
    script="""0-2s  Pavlo to camera, big red MYTH title: "Longer glide always makes breaststroke faster."
2-8s  "Partly true - for slow swimming. At race speed, a long glide means you slow down below your average speed, then pay to accelerate again."
8-15s Split-screen demo: same swimmer, 50 pace (short glide) vs 200 pace (longer glide).
15-22s "Elite sprinters spend almost no time gliding. 200 swimmers glide a bit longer - but the timing is the same."
22-28s CTA: "Next practice: 4 x 25 at sprint tempo, 4 x 25 at 200 tempo. Feel the difference."
""",
    caption="""MYTH ❌ A longer glide always makes breaststroke faster.

FACT ✅ The glide has to match your race speed.

At race speed, every extra moment of glide means you drop below your average speed — and then you pay energy to accelerate again. That's why elite sprinters barely glide at all, while 200 swimmers glide a little longer with the SAME timing.

Practice it:
• 4 x 25 at sprint tempo (short glide)
• 4 x 25 at 200 tempo (longer glide)
Count your strokes both ways. 🔁

{sign}

{follow}""",
    yt_title="Breaststroke Myth: Is a Longer Glide Faster? #shorts #swimming",
    source="Coach content (OWNED)",
    shoot="Pavlo to camera (deck), split-screen demo of 2 tempos",
)

P[(0, 4)] = dict(
    hook="Tomorrow: 2 hours of Olympic-level skill work. 8 swimmers max.",
    on_screen=["OLYMPIC PERFORMANCE SKILL LAB", "SAT DEC 5 · 2:00–4:00 PM", "Wayne Gretzky Sports Centre, Brantford", "Starts · SC turns · IM transitions", "8 swimmers max · CAD 150"],
    script="""0-2s  Fast cuts of starts/turns (PRO SWIM footage). Text: OLYMPIC PERFORMANCE SKILL LAB.
2-10s Pavlo: "Tomorrow in Brantford: two hours of starts, short-course turns and IM transitions - deep end, real blocks."
10-16s Text cards: date/time/location/8 max/CAD 150.
16-20s CTA: "Last spots - proswim.club."
""",
    caption="""🏁 OLYMPIC PERFORMANCE SKILL LAB — this Saturday.

📅 Sat, Dec 5, 2026 · 2:00–4:00 PM
📍 Wayne Gretzky Sports Centre, Brantford, ON
🎯 Starts · short-course turns · IM transitions
🏊 Deep end with starting blocks
👥 8 swimmers max — for competitive swimmers
💳 CAD 150 per swimmer

Two hours of the skills that decide races — the parts of the race most swimmers never train on purpose.

Book your place → proswim.club (link in bio)
*Subject to facility confirmation.

{sign}""",
    tags_key="local",
    yt_title="PRO SWIM Skill Lab: Starts, Turns & IM Transitions #shorts #swimming",
    source="PRO SWIM - Olympic Performance Skill Lab - December 5 2026.png (OWNED)",
    shoot="Use existing PRO SWIM training clips + flyer frames",
)

P[(0, 5)] = dict(
    hook="Breaststroke tempo set (save it)",
    slides=[
        ("SAVE THIS SET · BREASTSTROKE", "Breaststroke Tempo Set", "~2,000 m · 60 min · competitive age-group & masters"),
        ("WARM-UP", "400 choice · 4 x 50 kick", "Easy → moderate. Focus: long body line."),
        ("DRILL", "8 x 50 · 2 kicks 1 pull", "Rest 15 s. Finish the kick before the pull starts."),
        ("MAIN SET", "6 x 100 breaststroke", "Descend 1→3, repeat. Rest 20 s. Count strokes per 25."),
        ("SPEED", "8 x 25 fast from a push", "Rest 30 s. Short glide, fast hands, head still."),
        ("COOL-DOWN", "200 easy choice", "Shake it out. Note your best 100 time."),
        ("COACH PAVLO", "Hold the same stroke count while you descend.", "That's how you build speed without losing technique. proswim.club"),
    ],
    caption="""Breaststroke tempo set — save it for your next practice. 💾

Warm-up: 400 choice + 4 x 50 kick
Drill: 8 x 50 — 2 kicks 1 pull (rest 15 s)
Main: 6 x 100 breast, descend 1→3, repeat (rest 20 s)
Speed: 8 x 25 fast from a push (rest 30 s)
Cool-down: 200 easy

Key: hold the SAME stroke count while you descend. That's how you build speed without losing technique.

Adjust the distance to your level — the structure is what matters.

{save}

{sign}""",
    tags_key="set",
    source="Coach content (OWNED)",
)

P[(0, 6)] = dict(
    hook="Tight hips = weak breaststroke kick. 3 moves, 5 minutes.",
    on_screen=["3 HIP MOVES FOR BREASTSTROKE", "1 · 90/90 hip switches × 10", "2 · Frog rock-backs × 10", "3 · Ankle dorsiflexion × 10 / side", "Daily · 5 min"],
    script="""0-2s  Hook text + Pavlo: "Tight hips = weak breaststroke kick."
2-10s Move 1: 90/90 hip switches - slow, chest tall.
10-18s Move 2: frog rock-backs - knees wide, rock hips back to heels.
18-26s Move 3: ankle dorsiflexion - knee over toes against a wall.
26-30s "5 minutes a day. Stop if anything hurts." CTA.
""",
    caption="""Tight hips = weak breaststroke kick. Here are 3 moves, 5 minutes a day. 🦵

1️⃣ 90/90 hip switches × 10 — slow, chest tall
2️⃣ Frog rock-backs × 10 — knees wide, sit back toward the heels
3️⃣ Ankle dorsiflexion × 10 each side — knee over the toes against a wall

Why it matters: the breaststroke kick needs hip rotation AND flexible ankles to catch the water with the feet.

Move gently and stop if anything hurts. If you have a knee or hip injury, check with your physio first.

{save}

{sign}""",
    tags_key="dry",
    yt_title="3 Hip Mobility Moves for a Stronger Breaststroke Kick #shorts",
    source="Dryland folder (OWNED: PRO SWIM coach demo)",
    shoot="Pavlo or athlete on deck/mat, 3 angles, 9:16",
    yt_long=dict(
        title="Adam Peaty's Breaststroke Explained by a Coach | Head, Timing, Start",
        outline="00:00 Why Peaty is different\n00:40 Head position\n02:30 Timing: kick before pull\n04:30 Glide vs tempo\n06:00 The start\n07:30 Drills to copy it\n09:00 Set for this week",
    ),
)

P[(1, 0)] = dict(
    hook="Most swimmers die in the last 50 of a 200. Popovici speeds up.",
    on_screen=["HOW POPOVICI SWIMS THE BACK HALF", "Stroke length stays the same", "Kick builds — tempo follows", "No panic sprint"],
    script="""0-2s  Hook text + Pavlo: "Most swimmers die in the last 50 of a 200. Popovici speeds up."
2-10s Diagram: stroke count per 50 stays almost flat; tempo line rises slightly at the end.
10-18s "He keeps his stroke long. The speed comes from the kick building and a small tempo increase - not from spinning the arms."
18-25s Demo: PRO SWIM swimmer: 'panic sprint' (short strokes) vs 'build' (long strokes + kick).
25-30s CTA: "Watch the original 200 on World Aquatics - and try the set on Saturday."
""",
    caption="""Most swimmers die in the last 50 of a 200 freestyle. David Popovici speeds up. 🚀

What to watch for:
1️⃣ Stroke length stays almost the same all race.
2️⃣ The kick builds in the second half — the tempo follows.
3️⃣ No panic sprint. Spinning your arms at the end shortens the stroke and costs more than it gives.

The lesson for age-group and masters swimmers: control the first 100 so you can BUILD the second.

📺 Original race footage: World Aquatics — "Popovici 200m freestyle".

Saturday I'll post the race-pace set we use to train this. 💾

{sign}

{follow}""",
    tags_key="free",
    yt_title="How Popovici Swims the Back Half of a 200 Free #shorts #swimming",
    source="Кроль/Distance/David Popovici (LINK_ONLY: World Aquatics)",
    shoot="Pavlo + diagram overlay; swimmer demo 2 versions",
)

P[(1, 1)] = dict(
    hook="Flat freestyle? This drill teaches you to rotate.",
    on_screen=["6-KICK SWITCH", "6 kicks on your side", "1 stroke → switch sides", "Head still, eyes down", "6 x 50 · fins optional"],
    script="""0-2s  Hook text.
2-12s Demo: 6 kicks on the side (bottom arm extended), 1 stroke, rotate to other side.
12-20s Pavlo VO: "Rotation starts from the hips, not the shoulders. Keep the head still and the eyes down."
20-26s Error: head lifts / swimmer lies flat. Red X.
26-30s CTA set card.
""",
    caption="""Flat freestyle? This drill teaches you to rotate. 🔄

6-KICK SWITCH
• 6 kicks on your side — bottom arm extended, top arm on the hip
• 1 stroke and switch to the other side
• head still, eyes down, breathe by rotating — not lifting

Rotation starts from the hips, not the shoulders. When you rotate, the stroke gets longer and the shoulders get a break.

Try: 6 x 50, rest 15 s (fins are fine while learning).

{save}

{sign}""",
    tags_key="free",
    yt_title="6-Kick Switch: The Freestyle Rotation Drill #shorts #swimming",
    source="PRO SWIM own demo (OWNED)",
    shoot="Underwater front + side angles",
)

P[(1, 2)] = dict(
    hook="How to split your 200 freestyle",
    slides=[
        ("FIX IT · FREESTYLE", "How to split your 200 free", "The race plan most age-groupers never practise"),
        ("FIRST 50", "Fast — but controlled", "Use the dive. Long strokes. You should feel smooth, not maxed out."),
        ("SECOND 50", "Settle into rhythm", "Most swimmers drop the most time here. Hold your stroke count."),
        ("THIRD 50", "The race happens here", "Start building the kick. Stay long. Don't wait for the last 50."),
        ("FOURTH 50", "Build, don't panic", "Tempo up, stroke length the same. Finish into the wall — no glide."),
        ("THE GOAL", "Second 100 close to the first", "A big fade means the first 100 was too fast. Plan it, then test it."),
        ("COACH PAVLO", "Write your splits after every race.", "Bring them to your next session at proswim.club"),
    ],
    caption="""How to split your 200 freestyle — the race plan most swimmers never practise. Swipe →

The goal: a second 100 close to the first. A big fade usually means the first 100 was too fast, not that you're "not fit enough".

Write your 50 splits after every race. Patterns tell you more than final times.

Drop your last 200 splits in the comments and I'll tell you where the time is. 👇

{save}

{sign}""",
    tags_key="free",
    source="Coach content; reference Кроль/Distance/David Popovici",
)

P[(1, 3)] = dict(
    hook="Myth: more strokes = more speed.",
    on_screen=["MYTH ❌ More strokes = more speed", "FACT ✅ Speed = tempo × distance per stroke", "Spin faster → stroke gets shorter", "Find YOUR best mix"],
    script="""0-2s  MYTH title.
2-10s Pavlo: "Speed is tempo times distance per stroke. Spin your arms faster and your stroke usually gets shorter."
10-18s Demo: swimmer at 3 tempos, stroke count on screen.
18-25s "Your job is to find the tempo where you go fastest WITHOUT losing length."
25-30s CTA: "Test it: 3 x 50 at 3 tempos. Count strokes, check time."
""",
    caption="""MYTH ❌ More strokes = more speed.

FACT ✅ Speed = tempo × distance per stroke.

Spin your arms faster and the stroke usually gets shorter — so you work harder for the same speed. The fastest swimmers find the tempo where they go fastest WITHOUT losing length.

Test it next practice:
• 3 x 50 freestyle: easy tempo / medium / fast
• count strokes, check the time
• find your best combination 📊

{sign}

{follow}""",
    tags_key="free",
    yt_title="Swimming Myth: More Strokes = More Speed? #shorts",
    source="Coach content (OWNED)",
    shoot="Pavlo to camera + swimmer demo 3 tempos",
)

P[(1, 4)] = dict(
    hook="Christmas Break Camps are coming. Limited spots.",
    on_screen=["CHRISTMAS BREAK CAMPS", "CAMP 01 · DEC 20–24", "CAMP 02 · DEC 26–30", "Toronto Pan Am Sports Centre", "Led by Coach Pavlo", "Join the waiting list"],
    script="""0-3s  Winter-brand frames (PROSWIM Christmas visuals) + aurora/pool.
3-12s Pavlo: "Two Christmas camps at the Toronto Pan Am Sports Centre. Technique, starts, turns, race skills - while everyone else takes a break."
12-18s Text: dates, location, limited spots.
18-22s CTA: "Join the waiting list - proswim.club."
""",
    caption="""❄️ PRO SWIM CHRISTMAS BREAK CAMPS 2026

🗓 CAMP 01 · Dec 20–24
🗓 CAMP 02 · Dec 26–30
📍 Toronto Pan Am Sports Centre
🏊 Led by Coach Pavlo

While most swimmers take a break, we work on what makes the difference in the new season: technique, starts, turns and race skills.

Limited spots. Join the waiting list — no payment required → proswim.club (link in bio)
Planned dates · daily times to follow.

{sign}""",
    tags_key="local",
    yt_title="PRO SWIM Christmas Break Camps 2026 — Toronto #shorts",
    source="PROSWIM-Christmas-* visuals (OWNED)",
    shoot="Use Christmas carousel visuals + training clips",
)

P[(1, 5)] = dict(
    hook="200 free race-pace set (save it)",
    slides=[
        ("SAVE THIS SET · FREESTYLE", "200 Free Race-Pace Set", "~2,400 m · 70 min · competitive swimmers"),
        ("WARM-UP", "400 swim · 200 kick · 4 x 50 build", "Last 50 of each build close to race speed."),
        ("DRILL", "6 x 50 · 6-kick switch", "Rest 15 s. Rotation from the hips."),
        ("MAIN SET", "4 rounds: 4 x 50 @ 200 goal pace", "Rest 20 s between 50s · 100 easy between rounds."),
        ("THE RULE", "Same stroke count every 50", "Lose the count = slow down. Pace with length, not panic."),
        ("COOL-DOWN", "300 easy choice", "Write down your average 50 time."),
        ("COACH PAVLO", "Train the pace you want to race.", "Holding goal pace in practice builds race confidence. proswim.club"),
    ],
    caption="""200 free race-pace set — this is how you train the back half of a 200. 💾

Warm-up: 400 swim + 200 kick + 4 x 50 build
Drill: 6 x 50 6-kick switch (rest 15 s)
Main: 4 rounds of 4 x 50 @ 200 goal pace (rest 20 s), 100 easy between rounds
Cool-down: 300 easy

The rule: same stroke count every 50. If you lose the count, slow down. Pace with length, not panic.

Goal pace = your target 200 time ÷ 4.

{save}

{sign}""",
    tags_key="set",
    source="Coach content (OWNED)",
)

P[(1, 6)] = dict(
    hook="Short freestyle stroke? It might be your upper back.",
    on_screen=["THORACIC ROTATION", "1 · Open books × 10 / side", "2 · Thread the needle × 8 / side", "3 · Kneeling T-spine rotation × 8 / side", "Before every swim"],
    script="""0-2s  Hook text.
2-10s Open books on the side.
10-18s Thread the needle on all fours.
18-26s Kneeling T-spine rotation, hand behind head.
26-30s "Before every swim. Stop if anything hurts." CTA.
""",
    caption="""Short freestyle stroke? It might be your upper back, not your shoulders. 🔄

3 moves before every swim:
1️⃣ Open books × 10 each side
2️⃣ Thread the needle × 8 each side
3️⃣ Kneeling T-spine rotation × 8 each side

A mobile upper back lets you rotate and reach further — without forcing the shoulder.

Move slowly and stop if anything hurts.

{save}

{sign}""",
    tags_key="dry",
    yt_title="Thoracic Rotation for a Longer Freestyle Stroke #shorts",
    source="Dryland (OWNED)",
    shoot="Mat on deck, 9:16",
    yt_long=dict(
        title="How to Pace a 200 Freestyle Like Popovici | Coach Breakdown + Set",
        outline="00:00 Why swimmers fade\n00:45 Popovici's back half\n02:30 Tempo vs stroke length\n04:30 How to split your 200\n06:30 Race-pace set\n08:30 Mobility for a longer stroke",
    ),
)


def render_caption(pkg):
    return pkg["caption"].format(sign=SIGN, save=CTA_SAVE, follow=CTA_FOLLOW, book=CTA_BOOK)


def calendar():
    rows = []
    days = list(RUBRICS)
    for w, (theme, tkey, source, topics) in enumerate(WEEKS):
        for d, topic in enumerate(topics):
            date = START + dt.timedelta(days=7 * w + d)
            fmt, rubric = RUBRICS[days[d]]
            # Friday is promo for weeks 1,2,5,7,8,12; Race IQ otherwise
            if d == 4:
                rubric = "PRO SWIM Life (promo)" if w in (0, 1, 4, 6, 7, 11) else "Race IQ"
            pkg = P.get((w, d))
            key = (pkg or {}).get("tags_key", "dry" if d == 6 else "set" if d == 5 else tkey)
            if d == 4 and "promo" in rubric:
                key = "local"
            time_et = "07:30" if fmt == "CAROUSEL" else "18:30"
            platforms = "IG" if fmt == "CAROUSEL" else "IG Reels + YT Shorts"
            rights = "OWNED"
            mode = "Coach Pavlo + PRO SWIM demo"
            if d in (0,) or (d == 4 and rubric == "Race IQ"):
                rights, mode = "LINK_ONLY (reference)", "Coach Pavlo on camera + diagram; original credited by link, clip NOT shown"
            rows.append(dict(
                id=f"W{w+1:02d}-{d+1}",
                date=date.isoformat(), day=days[d], week=w + 1, theme=theme,
                format=fmt, rubric=rubric, title=topic,
                hook=(pkg or {}).get("hook", ""),
                source=(pkg or {}).get("source", source),
                rights=rights, production=mode,
                platforms=platforms, publish_time_et=time_et,
                hashtags=TAGS[key],
                yt_title=(pkg or {}).get("yt_title", (topic + " #shorts #swimming") if fmt == "REEL" else ""),
                caption=render_caption(pkg) if pkg else "",
                status="Ready — needs footage" if pkg and fmt == "REEL" else "Ready" if pkg else "Planned",
            ))
        if True:  # weekly YouTube long-form (Sunday)
            sun = START + dt.timedelta(days=7 * w + 6)
            lf = (P.get((w, 6)) or {}).get("yt_long")
            rows.append(dict(
                id=f"W{w+1:02d}-YT", date=sun.isoformat(), day="Sun", week=w + 1, theme=theme,
                format="YOUTUBE LONG", rubric="Coach Pavlo Breakdown (8–12 min)",
                title=lf["title"] if lf else f"{theme} — Coach Breakdown + Set",
                hook="", source=source, rights="OWNED + LINK_ONLY references",
                production="Coach Pavlo talking head + demo + diagrams; compile week's reels",
                platforms="YouTube", publish_time_et="10:00", hashtags="#swimming #swimtechnique #proswim",
                yt_title=lf["title"] if lf else "", caption=lf["outline"] if lf else "",
                status="Outline ready" if lf else "Planned",
            ))
    return rows
