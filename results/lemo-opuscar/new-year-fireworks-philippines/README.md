# Why Filipinos Blow Up the Sky on New Year's Eve

A Lemo-Opuscar **Halftone Dossier** explainer for Phistory: a festive holiday case file that traces Philippine New Year fireworks from an 1867 Bulacan church alarm clock to the 2025–26 injury toll and New Year 2026 air-quality data.

## Deliverables

| File | What it is |
|---|---|
| `new-year-fireworks-philippines.mp4` | 1080×1920, 30 fps, 2,067 frames, 68.9 s; H.264 + AAC 48 kHz stereo; −14.2 LUFS, −1.6 dBTP; English narration, burned-in captions and title overlay. |
| `poster.jpg` | 1080×1920 cover frame (title overlay + fireworks). |
| `contact_final.jpg` | Contact sheet of all 15 scenes for visual QA. |
| `subtitles_en.srt` | English subtitle sidecar matching the burned-in captions. |
| `upload/` | Upload pack for YouTube Shorts: `title.txt`, `description.txt`, `tags.txt`, `pinned_comment.txt`, `hashtags.txt`. |
| `FACTS.md` | Every claim with source links, quoted wording and caveats. |
| `TREATMENT.md` | Structures considered, logline/arc, benchmark, look, shot list, cue map and sound design. |
| `CREDITS` | Third-party assets and licences (fonts, tools, voice engine, style toolkit). |
| `index.html` | All picture, typography, halftone, title overlay, captions and motion in one deterministic page. |
| `lines.json` / `voice/` | TTS input and per-line Kokoro narration + ASR check output. |
| `timeline.json` / `subtitles_en.srt` | Line timings, caption holds and scene cuts. |
| `music.py` / `mix.py` / `out/mix.wav` | Original score + synthesized SFX and final mix. |
| `build.sh` | One-command rebuild: voice check → score → mix → subtitles → picture → mux → poster. |

## Upload pack

Target is the vertical Short (`new-year-fireworks-philippines.mp4`).

- **Title:** `Why Filipinos Blow Up the Sky on New Year's Eve #shorts`
- **Hashtags:** `#Philippines #NewYear #Fireworks #Culture #History #HowItWorks #Shorts`
- `description.txt` has the summary, caveats, sources and hashtags at the bottom; `pinned_comment.txt` asks the audience how their family celebrates and lists the main sources.

## Rebuild

```bash
./build.sh              # fonts check -> ASR check -> music -> mix -> srt -> picture -> mux -> poster
WORKERS=4 ./build.sh    # more parallel render workers
```

Requires Node 20+, Python 3.11+ (the Lemo-Opuscar venv), Playwright/Chromium and the local `tools/ffmpeg/bin/ffmpeg`. The `node_modules` symlink in this folder points at the Lemo-Opuscar toolkit; `build.sh` recreates it if missing. Render intermediates (`out/`, `stills/`) are gitignored.
