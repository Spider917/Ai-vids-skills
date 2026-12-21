# The map spec (`specs/<id>.json`) — complete reference

One JSON file = one Short. The renderer (`engine/geo_render2.py`) turns it into a 1080x1920 MP4:
bright satellite map (Sentinel-2 cloudless 2016), waving flags inside countries, neon outlines,
white label boxes, big stamps, yellow badges, green karaoke captions, globe outro loop, music + SFX.

Study 2-3 files in `engine/examples/` before writing a new spec. They are real, tested videos:

| example | shows how to do |
|---|---|
| `other_side.json` | basic countdown: view / show / fly / tag / badge2 / cry / outro |
| `almost_beach.json` | deep zoom to a tiny place, `dashline` with km label, `arrow`, `tag` |
| `almost_touch.json` | `gap` between two countries with distance text, `carve` |
| `almost_landlocked.json` / `useless_coasts.json` | `coast` (glowing coastline + km text) |
| `regions_bigger.json` / `big_small.json` | true-size `drag` of a state/region onto a country, `admin`, `poly` |
| `country_human.json` | `drag` with `scale`, `drop`, building a picture from shapes |
| `true_africa.json` / `fits_canada.json` | `continent`, `exclude`, `union`, `color`, `opacity` overlays |

## Top-level keys
```json
{
 "id": "ms07_tiny_neighbors",          // from engine/new.py; work/<id>/ and out/<id>.mp4
 "title": "Big Countries And Their TINY Neighbors",
 "watermark": "YOUR CHANNEL",          // channel name, shown small top-left
 "res": "10m",                         // always 10m (detailed borders; 50m breaks on zooms)
 "intro": 0,                           // ALWAYS 0: first frame = bright map (no dark globe intro)
 "tail": 1.5,                          // seconds after the last word (globe outro)
 "edge_rate": "+18%",                  // free voice speed (optional; else channel.json)
 "narration": "90-105 words ...",
 "shapes": { "name": { ... } },
 "events": [ { "at": "word", ... } ],
 "upload": { "title": "", "hook": "", "items": [], "tags": [], "hashtags": [] },
 "music": "my_music.mp3"               // optional: your own track (path relative to the workspace)
}
```

## Shapes (`"shapes": {"bolivia": {...}}`)
Pick ONE source key:
- `"country": "<ADMIN name>"` — Natural Earth ADMIN name. Get exact names with `geofacts.py find "<part>"`
  (e.g. "United States of America", "Czechia", "East Timor", "Republic of the Congo").
- `"mapunit": "Northern Ireland"` — parts of countries (England, Scotland, Wales, Northern Ireland, ...).
- `"state": "Queensland"` (+ `"admin": "Australia"` when the name exists in several countries) — US states,
  Australian states, Russian/Canadian/Chinese regions, etc.
- `"continent": "Africa"` (+ `"exclude": ["Russia"]`).
- `"poly": [[lon, lat], ...]` — your own outline (tiny places like Vatican or a city).

Options:
| key | meaning |
|---|---|
| `iso` | flag code from flagcdn.com (`fr`, `us`, `gb-sct`, `us-ak`). ~165 flags are bundled; rare ones download once from flagcdn.com (needs internet). Omit for no flag. |
| `label` | text in the white label box |
| `simplify` | outline simplification in degrees: big countries 0.02-0.05, small 0.002-0.01, micro 0.00002 |
| `min_area` | drop islands smaller than this (deg²): 0.05-0.5 for big countries, 1e-07 for micro-states |
| `clip` | `[lon_min, lat_min, lon_max, lat_max]` keep only this box (e.g. mainland USA, mainland Chile) |
| `pick` | `[[lat, lon]]` keep only the polygon containing this point (one island / exclave) |
| `drop` | `[[lat, lon]]` remove the polygon containing this point (e.g. drop Sardinia from Italy) |
| `carve` | `[[lat, lon, radius_deg]]` cut a hole (to reveal a tiny gap) |
| `union` | `["Austria", "Belgium", ...]` merge several countries into one shape (EU, whole island) |
| `color` / `opacity` | `[r,g,b]` fill instead of the flag, and its opacity 0-1 (overlay comparisons) |
| `alpha` | flag opacity 0-1 (0.75 lets the map show through) |
| `z` | draw order (higher = on top), use for small shapes over big ones |

## Events (`"events": [...]`, in SPOKEN order)
Every event has `"at": "<word>"` = the spoken word that triggers it (copy it from the word timeline that
`voice.py` prints; punctuation does not matter; repeated words are matched in order; several events
may share one word). Common extras: `"shift": -0.25` (seconds earlier/later), `"hold": 1.5` (how long
it stays), `"kick": true` (zoom punch, `"kick_amt": 0.12`), `"shake": true` (`"shake_amt": 10`),
`"dur": 1.0` (animation time), `"sfx": "grow"` + `"sfx_delay": 0.4`.

| event | example | what it does |
|---|---|---|
| `view` | `{"at":"These","view":[lat,lon,z]}` | cut the camera to a place (use on the very first word) |
| `fly` | `{"at":"Bolivia","fly":[-19.5,-66,5.6]}` | smooth camera flight (whoosh sfx) |
| `zoom` | `{"at":"sea","zoom":[11.35,42.55,8.7],"dur":1.0,"fade_flags":true}` | push in deep; `fade_flags` when a flag would cover the screen, `fade_labels` to hide labels too |
| `show` | `{"at":"Bolivia","show":"bolivia"}` | pop a shape in (flag + outline + label) |
| `flashshapes` | `{"at":"These","flashshapes":["a","b","c"]}` | flash several shapes one after another (great hook) |
| `stamp` | `{"at":"These","stamp":"ALMOST\|A BEACH","hold":2.0,"kick":true,"shake":true}` | huge red/white slammed text, `\|` = new line. Use on word 1. |
| `badge2` | `{"at":"Chile","badge2":"LOST TO CHILE","hold":1.4,"y":520}` | yellow punch text (one line only, no `\|`). `y` 520 = top, 1560 = bottom. Count-up: `{"badge2":"{n} KM","count":[0,1500]}` animates `{n}` from 0 to 1,500 |
| `widths` | `{"at":"wide","widths":[["indonesia","INDONESIA ≈ 5,100 km",[255,226,40],true]]}` | width bar across a shape: [shape, text, colour, measure only the biggest piece]; 2nd entry is drawn below |
| `flash` | `{"at":"BOOM","flash":true}` | quick white flash on that word (use rarely, for a big reveal) |
| `tag` | `{"at":"Adriatic","tag":"Adriatic Sea","pos":[44.0,12.8]}` | label pinned to a map point (use when the shape's own label would be off-screen) |
| `dashline` | `{"at":"118","dashline":[[lat,lon],[lat,lon]],"label":"118 KM"}` | dashed measuring line with a label |
| `arrow` | `{"at":"Vatican","arrow":[[lat,lon],[lat,lon]],"color":[255,226,40]}` | animated arrow |
| `gap` | `{"at":"37","gap":["mongolia","kazakhstan"],"text":"37 km / 23 mi"}` | shortest gap between two shapes, drawn + labelled |
| `coast` | `{"at":"90","coast":"Lithuania","text":"90 km / 56 mi"}` | glow the coastline (`lat_min`, `polyline` for tiny coasts) |
| `drag` | `{"at":"Texas","drag":"texas","to":[47,2],"dur":1.4,"sfx":"shrink"}` | move a shape over the globe at TRUE size (ghost + trail). `scale` 0.25 shrinks while moving |
| `cry` | `{"at":"Ocean","cry":[-40,80],"scale":1.3}` | cartoon crying face at a point (funny beat) |
| `kick` | `{"at":"guesses","kick":true,"shake":true}` | just a zoom punch / shake on a word |
| `outro` | `{"at":"ocean","outro":true,"delay":0.5}` | fly out to the spinning globe loop (last word) |

## Camera rules (learned the hard way)
- Zoom floor: any z below ~2.93 looks the same (wide world). To centre a country use **z >= 3.3**
  (high-latitude countries like Canada 3.4-3.7); tiny places 4.3-8.7. `geofacts.py center` gives lat/lon.
- `drag` only works for moderate moves (about 35° of latitude or less) with a static camera. Across
  hemispheres the shape shrinks to a speck: use two `fly` events (a pan) or a zoom reveal instead.
- Labels that fall off-screen: hide the shape label (`"label": ""`) and use a `tag` with `pos`.
- Flags filling the whole screen after a deep zoom: add `"fade_flags": true` to the `zoom`.
- A new visual every 1-2 seconds: alternate `fly`/`show`/`badge2`/`kick`, never 3 s of nothing.

## Commands
```
python "<ENGINE>/voice.py" specs/<id>.json                       # voice + word timeline (prints speech end)
python "<ENGINE>/geo_render2.py" specs/<id>.json --preview 0,2,5,9  # stills -> work/<id>/preview.jpg (LOOK!)
python "<ENGINE>/geo_render2.py" specs/<id>.json                  # full render -> out/<id>.mp4 (CHUNKS=8 env = parallel)
python "<ENGINE>/check.py" out/<id>.mp4                           # length / loudness / contact sheet
python "<ENGINE>/meta.py" specs/<id>.json                         # upload pack -> upload/<id>/
```
First render of a new area downloads satellite tiles (cached in `cache/tiles`), so it is slower once.
