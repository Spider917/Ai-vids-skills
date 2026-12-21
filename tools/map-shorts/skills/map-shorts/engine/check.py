"""Quality check of a finished Short: length, loudness, and a contact sheet to LOOK at.
usage: python check.py <WORKSPACE>/out/<id>.mp4
prints PASS/FAIL lines and writes <WORKSPACE>/work/<id>/contact.jpg (one frame every ~1.5 s)
"""
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as R  # noqa: E402


def run(args):
    return subprocess.run([R.FFMPEG, "-hide_banner", *args], capture_output=True, text=True, errors="ignore")


def main():
    mp4 = os.path.abspath(sys.argv[1])
    vid = os.path.splitext(os.path.basename(mp4))[0]
    work = os.path.join(R.WS, "work", vid)
    os.makedirs(work, exist_ok=True)
    info = run(["-i", mp4]).stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", info)
    dur = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3)) if m else 0
    res = re.search(r", (\d{3,4})x(\d{3,4})", info)
    ok_len = 0 < dur < 45
    print(f"[{'PASS' if ok_len else 'FAIL'}] length {dur:.1f}s (must be < 45 s)")
    if res:
        w, h = int(res.group(1)), int(res.group(2))
        print(f"[{'PASS' if (w, h) == (1080, 1920) else 'FAIL'}] size {w}x{h} (vertical 1080x1920)")
    lo = run(["-i", mp4, "-af", "ebur128", "-f", "null", "-"]).stderr
    li = re.findall(r"I:\s+(-?[\d.]+) LUFS", lo)
    if li:
        lv = float(li[-1])
        print(f"[{'PASS' if -17 <= lv <= -11 else 'WARN'}] loudness {lv:.1f} LUFS (target about -14)")
    sheet = os.path.join(work, "contact.jpg")
    step = max(1.0, dur / 30)
    r = run(["-y", "-loglevel", "error", "-i", mp4, "-vf",
             f"fps=1/{step:.2f},scale=216:384,tile=10x3:padding=4:color=white", "-frames:v", "1", sheet])
    if r.returncode == 0 and os.path.exists(sheet):
        print(f"[LOOK] contact sheet -> {sheet}  (Read it: check frame 1 is a bright map, labels readable, nothing off-screen)")
    else:
        print("[WARN] could not make contact sheet:", r.stderr[-300:])
    sys.exit(0 if ok_len else 1)


if __name__ == "__main__":
    main()
