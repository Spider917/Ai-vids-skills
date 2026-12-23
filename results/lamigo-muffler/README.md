# The Lamigo Muffler — how a jeepney gets its lagapak

A Machine Skill explainer: a stylised 3D jeepney, its Isuzu 4BC2 diesel, and a cutaway of a representative **Lamigo 4-divider** muffler showing how exhaust pulses are shaped into that loud, crackling "lagapak".

## Deliverables

| File | What it is |
|---|---|
| `lamigo-muffler.html` | Self-contained interactive 3D page. Opens from disk (loads Three.js and Google Fonts from the CDN). |
| `lamigo-muffler.mp4` | 1280×720, 24 fps landscape film with narration, captions, music and SFX — 52.92 s, 1,270 frames. |
| `lamigo-muffler-shorts.mp4` | 1080×1920, 24 fps vertical Shorts cut of the same film — 52.92 s. |
| `poster.jpg` | Landscape cover frame (1280×720). |
| `lamigo-muffler-shorts-poster.jpg` | Shorts cover frame (1080×1920). |
| `FACTS.md` | Research, sources, solver equations and honesty caveats. |
| `CREDITS` | Picture, voice, music, SFX, typography and licence notes. |
| `upload/` | Upload pack: `title.txt`, `description.txt`, `tags.txt`, `pinned_comment.txt`, `hashtags.txt`. |
| `audio_lines/` | Final per-line English narration `l01`–`l11` (MP3 + text + subtitles). |
| `audio/mix.wav` | Final mixed audio bed used by both cuts (52.93 s, AAC 48 kHz stereo in the MP4s). |
| `audio/music.mp3` | Music bed ("Bit Bit Loop"). |
| `scripts/record.mjs` / `shot.mjs` | Frame-exact film renderer and review screenshot helper for this codespace. |
| `scripts/audio_build.py` | Procedural diesel/afterfire sound synthesis (writes gitignored `audio/engine.wav`, `audio/pops.wav`). |
| `scripts/render-all.sh` / `finalize.sh` | Segmented 16:9 render and stitch. |
| `scripts/render-shorts.sh` / `finalize-shorts.sh` | Segmented 9:16 render, upscale, stitch and Shorts poster. |
| `build.sh` | Rebuild the picture for both cuts and mux the existing final mix. |

## The film

1. Hook — the whole jeepney on the studio set. *"Every jeepney ride has a soundtrack: that loud, sharp pop from the muffler."*
2. Cut away to the **Isuzu 4BC2**: 3,268 cc inline-4 diesel, 102 × 100 mm bore/stroke, no spark plugs, firing order **1-3-4-2**. Revving the slider climbs from 25 Hz to 73 Hz (at 2,200 rpm), then settles back to idle.
3. Cut to the **Lamigo 4-divider**: four steel baffles make five chambers with alternating top/bottom offset ports. Hot gas expands, turns and loses energy at every wall; with no fibreglass packing, the low thump and sharp crack survive.
4. Back to the whole jeepney: "Lift off" triggers afterfire — unburnt diesel igniting in the hot exhaust — with a calculated energy burst (0.18 kJ at idle), flame, heat glow and sparks out of the tailpipe.
5. End card: four dividers, five chambers, one red-hot pulse; Philippine LTO exhaust-noise threshold note (99 dB).

## What is real vs. modelled

**Published facts used**
- Isuzu 4BC2: 3,268 cc, 4 cylinders, 102 × 100 mm, naturally aspirated direct-injection diesel, ~88–90 PS @ 3,500 rpm, 200 Nm @ 2,000 rpm, compression ratio 17.0–17.5:1, firing order 1-3-4-2, idle 750–850 rpm (film uses 750).
- Jeepney engine use: Isuzu 4BC2 among the common surplus/reconditioned jeepney engines, especially larger units (Blacksmith Institute & Clean Air Asia, 2016; UP NCTS).
- Jeepney size: the 3D jeepney is a stylised representative model ~5.6 m long × 1.8 m wide × 2.1 m high; conventional jeepney dimensions vary (roughly 5.5–7 m long, ~1.85 m wide, ~2.1 m tall).
- Lamigo: Philippine aftermarket jeepney muffler shop/brand in Dasmariñas, Cavite; public posts advertise 3-, 4-, 5- and 7-divider versions and a "lagapak" sound. The film models the 4-divider.
- LTO exhaust-noise threshold cited in Philippine guidance/coverage: 99 dB maximum, measured at 2,000–2,500 rpm (LTO MC 2020-2240; see `FACTS.md` for compliance caveats — the end card states the threshold, not a measured reading).

**Solver (live in the page)**
- Firing frequency: `f = rpm / 120 × 4 = rpm / 30` → 25 Hz at 750 rpm, 116.7 Hz at 3,500 rpm.
- Displacement: `π/4 × 0.102² × 0.100 × 4 = 3.268 L`.
- Exhaust volume flow: `Q_amb = Vd × rpm/120 × 0.80`.
- Mass flow: `ṁ = ρ_air Q_amb`, `ρ_air = 1.204 kg/m³`.
- Exhaust temperature model: `T = 573 + 200 (rpm − 750)/2750 K` (300 °C idle → 500 °C redline).
- Hot gas density `ρ_hot = P/(R T)`, `Q_hot = ṁ/ρ_hot`, pipe area `A = π/4 × 0.0508² m²`, `v = Q_hot/A`.
- Afterfire energy: `E = m_fuel × 0.25 × 42.6 MJ/kg × f × 0.09 s`, where `m_fuel` scales from 7.4 mg to 26 mg per injection between idle and redline.
- Idle operating point: 25 Hz, 15.8 m/s in the 2-inch pipe, 32 L/s hot gas, 573 K; revving to 2,200 rpm: 73 Hz, 54.7 m/s, 111 L/s, 678 K.

**Simplifications / honesty**
- The Lamigo 4-divider internals are a **representative model** — four baffle plates / five chambers with offset ports, a 0.76 m × 0.24 m can and no packing. Actual shop builds vary; the brand's exact internals are not published.
- This is a small engineering-style model, **not CFD/FEA or a certified acoustic simulation**. The afterfire is a modelled burst, not a prediction of a specific engine's tune, and no dB output is predicted.
- Piston motion is slowed ×0.075 for readability; the Hz, flow, gas speed and temperatures shown are the computed values.
- This is an independent educational explainer, not affiliated with or endorsed by Lamigo Muffler Shop or Isuzu.
- Rendering uses the Machine Skill lab kit with light Phong/Lambert coachwork and a simplified render path so it could be rendered on CPU-only software WebGL in this environment.

## Credits / sources

See `CREDITS` for the full list and `FACTS.md` for every claim's source link. Quick version:

- Machine Skill by AirsupHQ (MIT) — page runtime, cutaway/flow/editorial system and film format.
- Isuzu 4BC2 specs: tractorgearbox.com technical data, Wikipedia *List of Isuzu engines*, National Truck Wreckers torque sheet, Isuzu parts reference.
- Jeepney fleet context: *Alternative Technologies for the Philippine Utility Jeepney* (Blacksmith Institute & Clean Air Asia, 2016); Bacero & Vergel, UP NCTS.
- Muffler acoustics: Acoustical Society of America, *How does a muffler work?*; Potente, *General Design Principles for an Automotive Muffler*; Walker Exhaust; Burns Stainless.
- Afterfire: Wikipedia *Back-fire*; Cars Simplified; RevZilla; CarThrottle.
- Lamigo product context: Lamigo Muffler Shop public listings (3/4/5/7-divider posts, "lagapak" wording).
- LTO 99 dB threshold: Zigwheels Philippines; Philstar/The Freeman; MotoPinas; Cebu Daily News/Inquirer; LTO MC 2020-2240.
- Music: "Bit Bit Loop" by Kevin MacLeod, released on FreePD (public domain / CC0).
- Narration: edge-tts `en-PH-JamesNeural`.
- Typography: Instrument Serif, Inter, JetBrains Mono via Google Fonts (OFL).

## Upload pack

`upload/` is ready for YouTube Shorts (vertical `lamigo-muffler-shorts.mp4`):

- **Title:** `Why Does a Jeepney's Lamigo Muffler Pop? #shorts`
- **Hashtags:** `#Jeepney #Lamigo #Muffler #HowItWorks #Engineering #Philippines #Shorts`
- `description.txt` includes the sources, caveats and hashtags at the bottom; `tags.txt` is the comma-separated tag list; `pinned_comment.txt` is the pinned comment.

The landscape `lamigo-muffler.mp4` uses the same description/tags/pinned comment; drop `#shorts` from the title if posting it as a regular 16:9 video.

## Rebuild

```bash
# one command: picture for both cuts + mux the existing final audio mix
./build.sh              # landscape + Shorts
./build.sh landscape    # 1280x720 film only
./build.sh shorts       # 1080x1920 Shorts only

# interactive page preview
python3 -m http.server 8080 --directory results/lamigo-muffler
```

`build.sh` expects the pre-rendered `audio/mix.wav` and the local `tools/ffmpeg/bin/ffmpeg`; `scripts/record.mjs` uses this codespace's Playwright Chromium path. Render intermediates go to `out/` and `out-short/` (gitignored). To regenerate the procedural engine/pop stems, run `python3 scripts/audio_build.py` with NumPy available; the final voice/music/engine mix itself is the tracked `audio/mix.wav`.
