# Mix voice + music/SFX for the film. 48 kHz stereo.
import os, sys, json
import numpy as np
import soundfile as sf
import soxr

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get("LIB") or os.path.abspath(os.path.join(HERE, "..", "..", "..", "tools", "lemo-opuscar"))
sys.path.insert(0, LIB)
try:
    from core.audio import sfx as S
except Exception:
    S = None

SR = 48000
TIMELINE = os.environ.get("TIMELINE", "timeline.json")
VOICE_DIR = os.environ.get("VOICE_DIR", "voice")
MIX_OUT = os.environ.get("MIX_OUT", os.path.join("out", "mix.wav"))
tl = json.load(open(os.path.join(HERE, TIMELINE)))
DUR = tl["dur"]
N = int(round(DUR * SR))

def load_stereo(path, target_len=None):
    a, sr = sf.read(path, always_2d=True)
    if sr != SR:
        a = soxr.resample(a, sr, SR, quality="HQ")
    if a.shape[1] == 1:
        a = np.repeat(a, 2, axis=1)
    elif a.shape[1] > 2:
        a = a[:, :2]
    if target_len is not None:
        if len(a) < target_len:
            a = np.pad(a, ((0, target_len - len(a)), (0, 0)))
        else:
            a = a[:target_len]
    return a.astype(np.float32)

def rms(x):
    return float(np.sqrt(np.mean(x.astype(np.float64) ** 2) + 1e-12))

# --- voice track ---
voice = np.zeros((N, 2), dtype=np.float32)
for L in tl["lines"]:
    a, sr = sf.read(os.path.join(HERE, VOICE_DIR, L["id"] + ".wav"), always_2d=False)
    if a.ndim > 1: a = a.mean(axis=1)
    a = a.astype(np.float32)
    if sr != SR:
        a = soxr.resample(a, sr, SR, quality="HQ")
    if S is not None:
        a = S.compress(a, thr=0.18, ratio=3.2, att=0.005, rel=0.10)
    # gentle fade edges
    f = int(0.012 * SR)
    if len(a) > 2 * f:
        a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f)
    i = int(round(L["start"] * SR))
    j = min(N, i + len(a))
    voice[i:j, 0] += a[: j - i]
    voice[i:j, 1] += a[: j - i]

# Active voice RMS and normalisation
vmask = np.zeros(N, dtype=bool)
for L in tl["lines"]:
    vmask[int(L["start"] * SR):min(N, int((L["end"] + 0.06) * SR))] = True
vr = rms(voice[vmask])
voice *= (0.145 / max(vr, 1e-6))

# --- music + SFX ---
music = load_stereo(os.path.join(HERE, "out", "music.wav"), N)
# target music bed roughly 6 dB under the voice; then duck under narration
mmask = np.zeros(N, dtype=bool)
mmask[int(5 * SR):int(22 * SR)] = True
mmask[int(34 * SR):int(48 * SR)] = True
mr = rms(music[mmask])
music *= (0.058 / max(mr, 1e-6))

# sidechain-like envelope from voice
mono_v = np.abs(voice.mean(axis=1))
win = int(0.045 * SR)
k = np.hanning(win); k /= k.sum()
env_v = np.convolve(mono_v, k, mode="same")
duck = 1.0 - 0.50 * np.clip(env_v / 0.045, 0, 1)
music *= duck[:, None]

mix = voice + music
# soft safety limiter
peak = np.max(np.abs(mix))
if peak > 0.95:
    mix *= 0.95 / peak
# short head/tail fades
f = int(0.02 * SR)
mix[:f] *= np.linspace(0, 1, f)[:, None]
fo = int(0.8 * SR)
mix[-fo:] *= np.linspace(1, 0, fo)[:, None]

out = os.path.join(HERE, MIX_OUT)
os.makedirs(os.path.dirname(out), exist_ok=True)
sf.write(out, mix, SR, subtype="PCM_16")
print(f"mix ok: {out}  dur={len(mix)/SR:.2f}s  voice_rms={rms(voice[vmask]):.4f}  music_rms={rms(music[mmask]):.4f}  peak={np.max(np.abs(mix)):.3f}")
