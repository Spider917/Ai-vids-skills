"""Write the upload pack for a finished Short (nothing is uploaded).
usage: python meta.py <spec.json>
reads spec["upload"] = {"title": "...", "hook": "...", "items": ["🇫🇷 France", ...], "tags": [...], "hashtags": [...]}
and channel.json (name, handle). Writes <WORKSPACE>/upload/<id>/ title.txt, description.txt, tags.txt, pinned_comment.txt
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as R  # noqa: E402

CREDITS = ("Imagery: Sentinel-2 cloudless 2016 by EOX IT Services GmbH (https://s2maps.eu), contains modified "
           "Copernicus Sentinel data 2016, CC BY 4.0. Globe: NASA Blue Marble. Borders: Natural Earth. Flags: flagcdn.com.")
BASE_TAGS = ["geography", "geography facts", "maps", "world map", "map facts", "countries", "shorts"]


def clean(s):
    # YouTube rejects < and > in titles/descriptions (invalidDescription)
    return s.replace("<", "").replace(">", "").strip()


def main():
    spec_p = sys.argv[1]
    spec = json.load(open(spec_p, encoding="utf-8"))
    up = spec.get("upload") or {}
    chp = os.path.join(R.WS, "channel.json")
    ch = json.load(open(chp, encoding="utf-8")) if os.path.exists(chp) else {}
    name = ch.get("name", "")
    handle = ch.get("handle", "")
    title = clean(up.get("title") or spec.get("title", spec["id"]))
    if "#shorts" not in title.lower() and len(title) + 8 <= 100:
        title += " #shorts"
    title = title[:100]
    hashtags = up.get("hashtags") or ["#geography", "#maps", "#countries", "#facts", "#shorts"]
    lines = [clean(up.get("hook") or spec["narration"].split(".")[0] + ".")]
    if up.get("items"):
        lines += ["", "In this video:"] + [clean(i) for i in up["items"]]
    if name or handle:
        lines += ["", f"A new map fact every day - subscribe to {handle or name}"]
    lines += ["", CREDITS, "", " ".join(hashtags[:5])]
    desc = "\n".join(lines)[:4900]
    tags, total = [], 0
    for t in [*(up.get("tags") or []), *( [name.lower()] if name else []), *BASE_TAGS]:
        t = clean(t)
        if t and t not in tags and total + len(t) + 1 <= 480:
            tags.append(t)
            total += len(t) + 1
    out = os.path.join(R.WS, "upload", spec["id"])
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, "title.txt"), "w", encoding="utf-8").write(title + "\n")
    open(os.path.join(out, "description.txt"), "w", encoding="utf-8").write(desc + "\n")
    open(os.path.join(out, "tags.txt"), "w", encoding="utf-8").write(", ".join(tags) + "\n")
    pin = up.get("pinned") or "Which country should be next? Comment below!"
    open(os.path.join(out, "pinned_comment.txt"), "w", encoding="utf-8").write(clean(pin) + "\n")
    mp4 = os.path.join(R.WS, "out", spec["id"] + ".mp4")
    print(f"upload pack -> {out}")
    print(f"  title ({len(title)} chars): {title}")
    print(f"  tags: {len(tags)} ({total} chars)   video: {mp4 if os.path.exists(mp4) else 'NOT RENDERED YET'}")
    if re.search(r"[<>]", up.get("title", "") + up.get("hook", "")):
        print("  [fixed] removed < > characters (YouTube rejects them)")


if __name__ == "__main__":
    main()
