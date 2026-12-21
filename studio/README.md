# Phistory Studio

A local, read-only workbench for turning an idea into a finished AI video with the reusable skills already in this repo. No build step, no dependencies, no API keys.

![Studio](assets/img/demo-poster.jpg)

## Run it

From the repository root:

```bash
python3 studio/server.py
# → http://localhost:8080/studio/
```

Options: `--port 9000`, `--host 127.0.0.1`. The server only answers `GET`/`HEAD` requests and serves the repo root read-only, so the studio can reference real files in the workspace.

You can also open `studio/index.html` directly in a browser, or serve just the studio folder:

```bash
python3 -m http.server 8080 --directory studio
```

## What's on the page

1. **Choose a skill** — pick between the two skills installed in `tools/`:
   - **Map Shorts Studio** (`map-shorts`) — ready. Researched geography Shorts, 9:16 at 1080×1920, under 45 seconds.
   - **Lemo Opuscar** (`lemo-opuscar`) — beta. Code-drawn films in 99 art styles, 16:9 at 24 fps.
   - Every card has a **Skill brief** that opens the full workflow, outputs, sample topics and the command to run it in your agent.
2. **Set the topic** — write a question or bold claim, pick a suggestion chip, hit **Surprise me**, or send one over from the Ideas Lab. **Fine-tune the output** holds voice, length, film style (Lemo only), captions and music.
3. **Create video** — runs a simulated six-stage pipeline in the preview: a progress ring, progress bar, step counter, ETA and pipeline checklist over blurred AI-lookup imagery that crossfades as the stages advance.
4. **Ideas Lab** — a dedicated section that turns a messy brain-dump into sharp topics. Choose an angle (Auto, Hidden origin, Myth-buster, What if, Countdown, Versus) and how many topics to generate, then send any result straight to the studio or copy its hook.
5. **Render Shelf** — the real finished Sabah Short from `results/map-shorts/philippines-claim-on-sabah/`. Load it into the preview or reuse its topic.

## How the demo works

Rendering happens entirely in the browser and takes about 14 seconds. **It is a preview, not a real renderer:**

- For **Map Shorts**, the final ready state plays the real, compressed Sabah clip (`assets/demo-sabah.mp4`, 540×960, 42 s) — the actual output already in `results/`. Download MP4 saves that sample. The preview note says so.
- For **Lemo Opuscar**, the stage switches to 16:9 and the ready state shows a style frame from the six bundled posters (`assets/img/styles/`), taken from the Lemo Opuscar gallery.
- The pipeline checklist, elapsed times, download filename and Lemo still are illustrative of what the real skills do; no files are written anywhere.
- The **Ideas Lab** is a deterministic, offline topic engine (`engine.js` + `data.js`). It detects themes in your words, draws from a curated topic bank across ten categories, and falls back to templates built from your own phrases. Nothing leaves the page.

To produce a real video, run the actual skill in your agent — the exact command is in each skill brief:

```text
/map-shorts:make "your topic"
```

## Files

```text
studio/
├── index.html      page structure and copy
├── styles.css      editorial paper + ink control-room theme, responsive layout, motion
├── data.js         skill definitions, style library, topic bank, angle templates
├── engine.js       offline Ideas → Topics generator and text helpers
├── app.js          state, preview pipeline, playback, Ideas Lab, modal, shelf, toasts
├── server.py       optional read-only local static server
└── assets/
    ├── demo-sabah.mp4         compressed sample output from results/
    ├── fonts/                 Anton + Montserrat (copied from the map-shorts skill)
    └── img/                   lookup imagery, frames, shelf poster, 6 Lemo style posters
```

Only new files inside `studio/` were added. Existing repo files and skills were not modified.

## Notes

- Drafts (topic, ideas, skill, settings) are saved in `localStorage` under `phistory-studio-draft-v1`.
- The layout is responsive from 320 px phones up to wide desktops, with keyboard support for skill cards, dialogs and controls, and `prefers-reduced-motion` handling.
- Everything is static and offline-friendly; fonts and imagery are bundled locally.
