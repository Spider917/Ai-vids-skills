"""Start a new Short: next id, empty spec from the template, workspace folders.
usage: python new.py <slug> "Working title"
-> <WORKSPACE>/specs/<id>.json  (id = msNN_<slug>, NN continues topics_done.json)
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as R  # noqa: E402


def main():
    slug = re.sub(r"[^a-z0-9]+", "_", sys.argv[1].lower()).strip("_")
    title = sys.argv[2] if len(sys.argv) > 2 else slug.replace("_", " ").title()
    ws = R.WS
    for d in ("specs", "work", "out", "upload", "research", "cache"):
        os.makedirs(os.path.join(ws, d), exist_ok=True)
    tdp = os.path.join(ws, "topics_done.json")
    td = json.load(open(tdp, encoding="utf-8")) if os.path.exists(tdp) else {"done": []}
    nums = [int(m.group(1)) for e in td["done"] for m in [re.match(r"ms(\d+)_", e.get("id", ""))] if m]
    vid = f"ms{(max(nums) + 1) if nums else 1:02d}_{slug}"
    chp = os.path.join(ws, "channel.json")
    ch = json.load(open(chp, encoding="utf-8")) if os.path.exists(chp) else {}
    spec = {
        "id": vid, "title": title, "watermark": (ch.get("watermark") or ch.get("name") or "MAP FACTS").upper(),
        "res": "10m", "intro": 0, "tail": 1.5,
        "edge_rate": ch.get("voice", {}).get("rate", "+18%"),
        "narration": "", "shapes": {}, "events": [],
        "upload": {"title": "", "hook": "", "items": [], "tags": [], "hashtags": []},
    }
    p = os.path.join(ws, "specs", vid + ".json")
    if os.path.exists(p):
        sys.exit(f"exists: {p}")
    json.dump(spec, open(p, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(vid)
    print("spec ->", p)


if __name__ == "__main__":
    main()
