# The Lamigo Muffler — how a jeepney gets its lagapak

A Machine Skill explainer: a stylised 3D jeepney, its Isuzu 4BC2 diesel, and a cutaway of a representative **Lamigo 4-divider** muffler showing how exhaust pulses are shaped into that loud, crackling "lagapak".

## Deliverables

| File | What it is |
|---|---|
| `lamigo-muffler.html` | Self-contained interactive 3D page. Opens from disk (loads Three.js and Google Fonts from the CDN). |
| `lamigo-muffler.mp4` | 1280×720, 24 fps landscape film with narration, captions, music and SFX (~53 s). |
| `lamigo-muffler-shorts.mp4` | 1080×1920, 24 fps vertical Shorts cut of the same film (~53 s). |
| `lamigo-muffler-shorts-poster.jpg` | Shorts cover frame. |
| `audio_lines/` | Per-line English narration (MP3 + text + subtitles) used for the revised mix. |
| `audio/mix.wav` | Final mixed audio bed. |
| `scripts/record.mjs` | Frame-exact film renderer for this codespace. | |
| `scripts/audio_build.py` | Procedural diesel/afterfire sound synthesis. |
| `scripts/render-shorts.sh` / `finalize-shorts.sh` | Segmented 9:16 render and stitch. |

## The film

1. Hook — the whole jeepney on the studio set. *"Every jeepney ride has a soundtrack: that loud, crackling lagapak."*
2. Cut away to the **Isuzu 4BC2**: 3,268 cc inline-4 diesel, 102 × 100 mm bore/stroke, no spark plugs, firing order **1-3-4-2**. Revving the slider climbs from 25 Hz to 73 Hz (at 2,200 rpm), then settles back to idle.
3. Cut to the **Lamigo 4-divider**: four steel baffles make five chambers with alternating top/bottom offset ports. Hot gas expands, turns and loses energy at every wall; with no fibreglass packing, the low thump and sharp crack survive.
4. Back to the whole jeepney: "Lift off" triggers afterfire — unburnt diesel igniting in the hot exhaust — with a calculated energy burst (0.18 kJ at idle), flame, heat glow and sparks out of the tailpipe.
5. End card: four dividers, five chambers, one red-hot pulse; Philippine LTO exhaust noise limit note (99 dB).

## What is real vs. modelled

**Published facts used**
- Isuzu 4BC2: 3,268 cc, 4 cylinders, 102 × 100 mm, naturally aspirated direct-injection diesel, ~90 PS @ 3,500 rpm, 200 Nm @ 2,000 rpm, firing order 1-3-4-2, idle ~750 rpm.
- Jeepney engine use: Isuzu 4BC2 among the most common surplus jeepney engines (Clean Air Asia / Blacksmith Institute, 2016; UP NCTS).
- Jeepney size: traditional jeepneys roughly 5.5–6 m long, ~1.8–1.9 m wide, ~2 m high. Model is ~5.6 m long.
- Lamigo: Philippine aftermarket jeepney muffler shop/brand sold in 3/4/5/7/9-divider versions, known for the "lamigo lagapak" sound.
- LTO exhaust noise standard cited in Philippine coverage: 99 dB maximum.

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
- This is a small engineering-style model, **not CFD/FEA or a certified acoustic simulation**. The afterfire is a modelled burst, not a prediction of a specific engine's tune.
- Piston motion is slowed ×0.075 for readability; the Hz, flow, gas speed and temperatures are real computed values.
- This is an independent educational explainer, not affiliated with or endorsed by the Lamigo shop or Isuzu.
- Rendering uses the Machine Skill lab kit with light Phong/Lambert coachwork and a simplified render path so it could be rendered on CPU-only software WebGL in this environment.

## Credits / sources

- Machine Skill by AirsupHQ (MIT) — page runtime, cutaway/flow/editorial system and film format.
- Isuzu 4BC2 specs: Isuzu engine references, tractorgearbox.com / enginedesk summaries; Wikipedia Isuzu B engine.
- Jeepney fleet context: *Alternative Technologies for the Philippine Utility Jeepney* (Blacksmith Institute & Clean Air Asia, 2016); Bacero & Vergel, UP NCTS.
- Muffler design/acoustics: reactive/chambered muffler principles, US patents 5,444,197 / 6,089,347 / 7,214,176 and Philippine chambered-muffler explainers.
- Afterfire explanation: Wikipedia Afterfire; automotive exhaust explainers.
- Lamigo product context: Lamigo Muffler Shop public listings (3/4/5/7/9-divider pricing) and TikTok/Facebook sound references ("lamigo lagapak").
- Music: "Bit Bit Loop" by Kevin MacLeod, released on FreePD (public domain / CC0).
- Narration: edge-tts `en-PH-JamesNeural`.

## Rebuild

```bash
# interactive page preview
python3 -m http.server 8080 --directory .

# film frames (1280x720, 24 fps)
node results/lamigo-muffler/scripts/record.mjs --w 1280 --h 720 --fps 24 --out results/lamigo-muffler/out/lamigo-muffler.silent.mp4
# mux the final mix
/workspaces/Ai-vids-skills/tools/ffmpeg/bin/ffmpeg -y -i results/lamigo-muffler/out/lamigo-muffler.silent.mp4 \
  -i results/lamigo-muffler/audio/mix.wav -c:v copy -c:a aac -b:a 192k -shortest results/lamigo-muffler/out/lamigo-muffler.mp4
```
