"""Check (and install) everything Map Shorts needs.
usage: python doctor.py [--fix] [--hook]
--fix   pip-installs missing packages (Pillow, numpy, shapely, edge-tts, yt-dlp, imageio-ffmpeg)
--hook  quiet first-run mode used by the plugin's SessionStart hook (installs once, then stays silent)
Needs only Python 3.10+. ffmpeg comes bundled through imageio-ffmpeg if it is not on PATH.
"""
import importlib
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
NEED = {"PIL": "Pillow", "numpy": "numpy", "shapely": "shapely", "edge_tts": "edge-tts",
        "yt_dlp": "yt-dlp", "imageio_ffmpeg": "imageio-ffmpeg"}
MARK = os.path.join(os.path.expanduser("~"), ".map-shorts", "ready-1")


def missing():
    out = []
    for mod, pkg in NEED.items():
        try:
            importlib.import_module(mod)
        except Exception:
            out.append(pkg)
    return out


def pip(pkgs):
    cmd = [sys.executable, "-m", "pip", "install", "--user", "--quiet", "--disable-pip-version-check", *pkgs]
    r = subprocess.run(cmd)
    if r.returncode:
        subprocess.run([sys.executable, "-m", "pip", "install", "--quiet", "--disable-pip-version-check", *pkgs])
    importlib.invalidate_caches()


def main():
    fix = "--fix" in sys.argv or "--hook" in sys.argv
    hook = "--hook" in sys.argv
    if hook and os.path.exists(MARK):
        return
    if sys.version_info < (3, 10):
        print(f"[MISSING] Python 3.10+ (you have {sys.version.split()[0]}) - install from python.org")
        sys.exit(0 if hook else 1)
    miss = missing()
    if miss and fix:
        if hook:
            print("Map Shorts: first-time setup, installing " + ", ".join(miss) + " ...")
        pip(miss)
        miss = missing()
    ok = not miss
    if not hook:
        for mod, pkg in NEED.items():
            print(f"[{'MISSING' if pkg in miss else 'ok'}] {pkg}")
    sys.path.insert(0, HERE)
    ff = None
    if ok:
        import render as R
        ff = R.FFMPEG if os.path.exists(R.FFMPEG) or R.FFMPEG != "ffmpeg" else None
        if not hook:
            print(f"[{'ok' if ff else 'MISSING'}] ffmpeg {ff or '- run: python doctor.py --fix'}")
        ok &= bool(ff)
    data = ["countries.geojson", "countries10m.geojson", "mapunits10m.geojson", "states.geojson", "bluemarble.jpg"]
    lost = [d for d in data if not os.path.exists(os.path.join(HERE, "data", d))]
    fonts = [f for f in ("Anton-Regular.ttf", "Montserrat.ttf", "Montserrat-Italic.ttf")
             if not os.path.exists(os.path.join(HERE, "fonts", f))]
    if not hook:
        print(f"[{'ok' if not lost else 'MISSING'}] map data {'' if not lost else lost}")
        print(f"[{'ok' if not fonts else 'MISSING'}] fonts {'' if not fonts else fonts}")
        print(f"[info] voice: FREE Edge neural voice (no key). ElevenLabs only if you set ELEVENLABS_API_KEY yourself.")
    ok &= not lost and not fonts
    if ok:
        os.makedirs(os.path.dirname(MARK), exist_ok=True)
        open(MARK, "w").write("ok")
    if hook:
        print("Map Shorts: ready." if ok else "Map Shorts: setup incomplete - run /map-shorts:setup")
        return
    print("READY" if ok else "NOT READY - run: python doctor.py --fix")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
