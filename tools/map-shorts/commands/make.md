---
description: Make complete map-animation geography Shorts A to Z on autopilot - viral topic from real competitor data, sourced facts, script, free voice, map animation, render, check, upload pack. No questions asked.
argument-hint: "[how many, e.g. 3] [optional topic or title]"
---

Run the `map-shorts` skill in **AUTOPILOT** mode for this request: $ARGUMENTS

Autopilot rules (they override every "ask the user" step):
- Never stop to ask. Decide everything yourself and keep going until every requested `out/<id>.mp4` exists.
- Workspace = the current folder. Run `doctor.py --fix` first; if Python packages or ffmpeg are still missing,
  say exactly what to install and stop.
- If `channel.json` is missing create it with defaults (name = folder name, free Edge voice
  en-US-ChristopherNeural +18%, default competitors) and an empty `topics_done.json`.
- Count: a number in the arguments (1-5), else 1. Topic: if the arguments name a topic/title use it (still
  check it is new); otherwise run competitor research and take the strongest new map-visual topics.
- Do every step for every video: research with sources -> FACTS.md -> script -> fact-checker agent -> voice
  (<= 41 s speech) -> spec events -> preview + at least one fix pass -> full render (background) -> check.py
  PASS -> meta.py upload pack -> topics_done.json.
- Never upload anything.
- Final report: per video title, length, path, source competitor video + views, upload pack folder, voice used,
  anything not verified.
