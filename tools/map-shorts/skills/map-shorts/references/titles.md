# Finding the topic and title (real data, never guesses)

## 1. Competitor research
`python "<ENGINE>/research.py" channels` pulls every Short of the competitors (titles + view counts only)
and prints: top Shorts by views that you have NOT done yet, and recent outliers (>= 3x that channel's median).
Default competitors: @WorldJike, @GeoGlobeTales, @GeoLoopog (edit `competitors` in channel.json; add new
map channels you find with `research.py search "map facts shorts"`).

Pick topics that are:
- **proven**: a competitor Short with 1M+ views or a recent 3x+ outlier,
- **map-visual**: borders, shapes, sizes, distances, coastlines, islands, enclaves, true size, what-if,
- **new for you**: `python "<ENGINE>/research.py" done "<title>"` must say "ok, new",
- **fresh angle**: same topic, your own list of 4-5 places / your own twist (never a copy).
Then `python "<ENGINE>/research.py" search "<topic> map"` to see who else made it and how it did.

## 2. Title (on the Short and in YouTube)
- 40-70 characters, Title Case, ONE word in CAPS for punch: "Countries That ALMOST Touch... But Don't",
  "US States BIGGER Than Whole Countries", "These Countries Are Secretly TWINS".
- Curiosity gap, no clickbait lies, no "Part 2/3" (tired), no `<` or `>` characters (YouTube rejects them).
- Upload title = title + 1-2 emoji + `#geography #shorts` (meta.py adds #shorts if missing, max 100 chars).

## 3. Upload pack (`spec["upload"]`, written by meta.py)
```json
"upload": {
  "title": "US States BIGGER Than Whole Countries 🤯 #geography #shorts",
  "hook": "Alaska could swallow Germany four times.",
  "items": ["🇺🇸 Alaska vs 🇩🇪 Germany", "🇺🇸 Texas vs 🇫🇷 France", "..."],
  "tags": ["us states", "true size", "alaska", "texas", "map comparison"],
  "hashtags": ["#geography", "#maps", "#usa", "#truesize", "#shorts"],
  "pinned": "Which state surprised you most?"
}
```
The description automatically gets the channel subscribe line and the REQUIRED imagery credits line
(Sentinel-2 cloudless by EOX, CC BY 4.0) — never remove it.

## 4. Posting (the user posts it themselves)
Best times for a US audience: 7 AM, 12 PM and 8 PM New York time. Always PUBLIC (unlisted Shorts get
no views). One a day minimum. This plugin never uploads anything.
