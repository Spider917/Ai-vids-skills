# Why Filipinos Blow Up the Sky on New Year's Eve

A Lemo-Opuscar **Halftone Dossier** explainer for Phistory: a festive holiday case file that traces Philippine New Year fireworks from an 1867 Bulacan church alarm clock to the 2025–26 injury toll and New Year 2026 air-quality data.

Two language variants share the same artwork/layout, score and SFX, with every overlay localized:

- **English** — Kokoro `am_michael` narration with burned-in English captions and English overlays.
- **Tagalog** — Edge TTS `fil-PH-AngeloNeural` narration with burned-in Tagalog captions and Tagalog word overlays: title, headlines, HUD, stamps, labels and captions (`?lang=tl`).

## Deliverables

| File | What it is |
|---|---|
| `new-year-fireworks-philippines.mp4` | English variant — 1080×1920, 30 fps, 2,067 frames, 68.9 s; H.264 + AAC 48 kHz stereo; −14.2 LUFS, −1.6 dBTP; Kokoro `am_michael`, burned-in English captions and title overlay. |
| `new-year-fireworks-philippines-tl.mp4` | Tagalog variant — same artwork/timing, Edge TTS `fil-PH-AngeloNeural` narration, and Tagalog word overlays + burned-in Tagalog captions. |
| `subtitles_tl.srt` | Tagalog subtitle sidecar matching the burned-in Tagalog captions. |
| `upload_tl/` | Tagalog upload pack: `title.txt`, `description.txt`, `tags.txt`, `pinned_comment.txt`, `hashtags.txt`. |
| `lines_tl.json` / `voice_tl/` | Tagalog script + per-line Edge TTS stems and durations. |
| `timeline_tl.json` / `make_voice_tl.py` | Tagalog line timings and voice generator. |
| `poster.jpg` | 1080×1920 English cover frame (title overlay + fireworks). |
| `poster_tl.jpg` | 1080×1920 Tagalog cover frame (Tagalog title overlay + caption). |
| `contact_final.jpg` | English contact sheet of all 15 scenes for visual QA. |
| `contact_final_tl.jpg` | Tagalog variant contact sheet. |
| `subtitles_en.srt` | English subtitle sidecar matching the burned-in captions. |
| `upload/` | Upload pack for YouTube Shorts: `title.txt`, `description.txt`, `tags.txt`, `pinned_comment.txt`, `hashtags.txt`. |
| `FACTS.md` | Every claim with source links, quoted wording and caveats. |
| `TREATMENT.md` | Structures considered, logline/arc, benchmark, look, shot list, cue map and sound design. |
| `CREDITS` | Third-party assets and licences (fonts, tools, voice engine, style toolkit). |
| `index.html` | All picture, typography, halftone, title overlay, captions and motion in one deterministic page. |
| `lines.json` / `voice/` | TTS input and per-line Kokoro narration + ASR check output. |
| `timeline.json` / `subtitles_en.srt` | Line timings, caption holds and scene cuts. |
| `music.py` / `mix.py` / `out/mix.wav` | Original score + synthesized SFX and final mix. |
| `build.sh` | One-command English rebuild: voice check → score → mix → subtitles → picture → mux → poster. |
| `build_tl.sh` | One-command Tagalog rebuild (shares music/artwork, renders with `?lang=tl`). |

## Upload packs

English (`upload/`) — target is the vertical Short (`new-year-fireworks-philippines.mp4`):

- **Title:** `Why Filipinos Blow Up the Sky on New Year's Eve #shorts`
- **Hashtags:** `#Philippines #NewYear #Fireworks #Culture #History #HowItWorks #Shorts`
- `description.txt` has the summary, caveats, sources and hashtags at the bottom; `pinned_comment.txt` asks the audience how their family celebrates and lists the main sources.

Tagalog (`upload_tl/`) — target is the vertical Short (`new-year-fireworks-philippines-tl.mp4`):

- **Title:** `Bakit Pinapasabog ng Pilipinas ang Langit sa Bagong Taon? #shorts`
- **Hashtags:** `#Pilipinas #BagongTaon #Paputok #Kultura #Kasaysayan #HowItWorks #Shorts`
- Same structure; the Tagalog poster is `poster_tl.jpg`.

## Rebuild

```bash
./build.sh              # English: fonts -> ASR check -> music -> mix -> srt -> picture -> mux -> poster
WORKERS=4 ./build.sh    # more parallel render workers
./build_tl.sh           # Tagalog: voice check (if missing) -> music -> mix_tl -> subtitles_tl -> picture ?lang=tl -> mux
```

The Tagalog stems in `voice_tl/` are committed; `make_voice_tl.py` regenerates them with `edge-tts` if missing (needs network). Both variants use the same 68.9 s timeline, cuts, music and SFX.

Requires Node 20+, Python 3.11+ (the Lemo-Opuscar venv), Playwright/Chromium and the local `tools/ffmpeg/bin/ffmpeg`. The `node_modules` symlink in this folder points at the Lemo-Opuscar toolkit; `build.sh` recreates it if missing. Render intermediates (`out/`, `stills/`) are gitignored.
