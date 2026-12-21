---
description: First-time setup / health check for Map Shorts - installs Pillow, numpy, shapely, edge-tts, yt-dlp and a bundled ffmpeg, creates channel.json, makes the sound effects and reports READY.
argument-hint: "[optional channel name]"
---

Set up Map Shorts Studio in the current folder (this folder becomes the channel workspace). $ARGUMENTS

1. Find the plugin engine: the `skills/map-shorts/engine/` folder of this plugin (`${CLAUDE_PLUGIN_ROOT}/skills/map-shorts/engine`).
2. Run `python -X utf8 "<ENGINE>/doctor.py" --fix` (try `python3` if `python` is missing). If Python itself is
   missing, tell the user to install Python 3.10+ from python.org (tick "Add python.exe to PATH") and stop.
3. If `channel.json` does not exist, ask ONE AskUserQuestion: channel name (or use the argument), voice
   (FREE en-US-ChristopherNeural recommended / another free voice from references/voice.md / own ElevenLabs key
   set as env ELEVENLABS_API_KEY). Write `channel.json` and `{"done": []}` to `topics_done.json`.
4. Run `python -X utf8 "<ENGINE>/sfxgen.py"` (makes the free music + sound effects in `cache/sfx`).
5. Report READY, the workspace path, the voice, and the one command to use next: `/map-shorts:make` (or `/map-shorts:make 3`).
