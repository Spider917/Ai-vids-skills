"""Find what is going viral in map / geography Shorts RIGHT NOW (real YouTube data via yt-dlp, metadata only).

usage:
  python research.py channels [@handle ...] [--top 15]   competitor Shorts ranked by views and by outlier score
  python research.py search "query" [--n 20]              YouTube search: who already made this, how many views
  python research.py done "title or topic"                is a topic already in topics_done.json?

Default competitors = channel.json "competitors" or the built-in list below.
Results are also saved to <WORKSPACE>/research/ so the skill can read them back.
Nothing is downloaded except titles / view counts.
"""
import datetime
import json
import os
import re
import statistics
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as R  # noqa: E402

DEFAULT_COMPETITORS = ["@WorldJike", "@GeoGlobeTales", "@GeoLoopog"]
STOP = set("the a an of in on to is are and or with that this these those why how what which who most world".split())


def ydl():
    import yt_dlp
    return yt_dlp.YoutubeDL({"quiet": True, "no_warnings": True, "extract_flat": True,
                             "skip_download": True, "ignoreerrors": True})


def words(s):
    return {w for w in re.findall(r"[a-z]+", s.lower()) if w not in STOP and len(w) > 2}


def done_titles():
    p = os.path.join(R.WS, "topics_done.json")
    if not os.path.exists(p):
        return []
    d = json.load(open(p, encoding="utf-8"))
    return [(e.get("title") or "") + " " + (e.get("topic") or "") for e in d.get("done", [])]


def similar_done(title, done):
    w = words(title)
    best = 0.0
    for d in done:
        dw = words(d)
        if w and dw:
            best = max(best, len(w & dw) / len(w | dw))
    return best


def fmt(n):
    n = n or 0
    return f"{n / 1e6:.1f}M" if n >= 1e6 else f"{n / 1e3:.0f}K" if n >= 1e3 else str(n)


def save(name, data):
    d = os.path.join(R.WS, "research")
    os.makedirs(d, exist_ok=True)
    p = os.path.join(d, f"{name}_{datetime.date.today()}.json")
    json.dump(data, open(p, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    return p


def channels(handles, top):
    done = done_titles()
    rows = []
    with ydl() as y:
        for h in handles:
            url = h if h.startswith("http") else f"https://www.youtube.com/{h}/shorts"
            info = y.extract_info(url, download=False) or {}
            ents = [e for e in (info.get("entries") or []) if e]
            views = [e.get("view_count") or 0 for e in ents]
            med = statistics.median(views) if views else 1
            for i, e in enumerate(ents):
                v = e.get("view_count") or 0
                rows.append({"channel": h, "title": e.get("title", ""), "views": v,
                             "outlier": round(v / max(med, 1), 1), "recent_rank": i,
                             "url": f"https://youtube.com/shorts/{e.get('id')}",
                             "done_similarity": round(similar_done(e.get("title", ""), done), 2)})
            print(f"{h}: {len(ents)} Shorts, median {fmt(med)} views")
    p = save("competitors", rows)
    fresh = [r for r in rows if r["done_similarity"] < 0.5]
    print(f"\nTOP {top} BY VIEWS (not yet done):")
    for r in sorted(fresh, key=lambda r: -r["views"])[:top]:
        print(f"  {fmt(r['views']):>6}  x{r['outlier']:<5} {r['channel']:15s} {r['title'][:80]}")
    print(f"\nRECENT OUTLIERS (newest 30 per channel, >= 3x channel median):")
    for r in sorted([r for r in fresh if r["recent_rank"] < 30 and r["outlier"] >= 3], key=lambda r: -r["outlier"])[:top]:
        print(f"  x{r['outlier']:<5} {fmt(r['views']):>6}  {r['channel']:15s} {r['title'][:80]}")
    print("\nsaved ->", p)


def search(q, n):
    with ydl() as y:
        info = y.extract_info(f"ytsearch{n}:{q}", download=False) or {}
    rows = [{"title": e.get("title"), "channel": e.get("channel") or e.get("uploader"),
             "views": e.get("view_count") or 0, "url": e.get("url")}
            for e in (info.get("entries") or []) if e]
    for r in sorted(rows, key=lambda r: -r["views"]):
        print(f"  {fmt(r['views']):>6}  {str(r['channel'])[:22]:22s} {r['title'][:80]}")
    big = sum(1 for r in rows if r["views"] >= 1e6)
    print(f"\n{len(rows)} results, {big} with 1M+ views -> {'proven demand' if big else 'untested / low demand'}")
    print("saved ->", save("search_" + re.sub(r'[^a-z0-9]+', '_', q.lower())[:40], rows))


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    cmd = sys.argv[1]
    if cmd == "channels":
        top = int(sys.argv[sys.argv.index("--top") + 1]) if "--top" in sys.argv else 15
        hs = [a for a in sys.argv[2:] if a.startswith("@") or a.startswith("http")]
        if not hs:
            cp = os.path.join(R.WS, "channel.json")
            hs = (json.load(open(cp, encoding="utf-8")).get("competitors") if os.path.exists(cp) else None) \
                or DEFAULT_COMPETITORS
        channels(hs, top)
    elif cmd == "search":
        n = int(sys.argv[sys.argv.index("--n") + 1]) if "--n" in sys.argv else 20
        search(sys.argv[2], n)
    elif cmd == "done":
        s = similar_done(sys.argv[2], done_titles())
        print(f"similarity to done topics: {s:.2f} -> {'ALREADY DONE (pick another)' if s >= 0.5 else 'ok, new'}")
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
