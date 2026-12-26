#!/usr/bin/env python3
"""Generate the Tagalog narration stems with edge-tts (fil-PH-AngeloNeural) and trim silence."""
import json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "voice_tl")
FFMPEG = os.environ.get("FFMPEG") or (os.path.join(HERE, "..", "..", "..", "tools", "ffmpeg", "bin", "ffmpeg") if os.path.exists(os.path.join(HERE, "..", "..", "..", "tools", "ffmpeg", "bin", "ffmpeg")) else "ffmpeg")
lines = json.load(open(os.path.join(HERE, "lines_tl.json"), encoding="utf-8"))
os.makedirs(OUT, exist_ok=True)
durs = {}
with tempfile.TemporaryDirectory() as td:
    for L in lines:
        mp3 = os.path.join(td, L["id"] + ".mp3")
        wav = os.path.join(OUT, L["id"] + ".wav")
        subprocess.run(["edge-tts", "--voice", L["voice"], "--rate=" + L.get("rate", "+0%"),
                        "--text", L["text"], "--write-media", mp3], check=True)
        subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", mp3, "-ar", "24000", "-ac", "1", wav], check=True)
        a, sr = sf.read(wav)
        nz = np.where(np.abs(a) > np.abs(a).max() * 0.02)[0]
        if len(nz):
            a = a[max(0, nz[0] - int(0.03 * sr)): nz[-1] + int(0.08 * sr)]
        sf.write(wav, a, sr)
        durs[L["id"]] = round(len(a) / sr, 3)
        print(L["id"], f"{durs[L['id']]:.3f}", L["text"])
json.dump(durs, open(os.path.join(OUT, "dur.json"), "w"), indent=1)
