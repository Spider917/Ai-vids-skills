import numpy as np, soundfile as sf, soxr
SR = 48000
DUR = 75.3
voice, sr = sf.read('voice_tight.wav', always_2d=False); voice = voice.astype(np.float32)
if voice.ndim > 1: voice = voice.mean(axis=1)
if sr != SR: voice = soxr.resample(voice, sr, SR, quality='HQ')
bed, sr2 = sf.read('bed.wav', always_2d=True); bed = bed.astype(np.float32)
if sr2 != SR: bed = soxr.resample(bed, sr2, SR, quality='HQ')
N = int(DUR * SR)
v = np.zeros(N, dtype=np.float32); v[:min(N, len(voice))] = voice[:N]
b = np.zeros((N, 2), dtype=np.float32); b[:min(N, len(bed))] = bed[:N]

def comp(x, thr=0.16, ratio=3.0):
    env = np.abs(x); k = int(0.005 * SR); env = np.convolve(env, np.ones(k) / k, 'same')
    gain = np.where(env > thr, (thr + (env - thr) / ratio) / (env + 1e-9), 1.0)
    return x * gain

v = comp(v)
peak = np.max(np.abs(v)) + 1e-9; v *= 0.9 / peak
act = np.abs(v) > 0.01; vr = np.sqrt(np.mean(v[act] ** 2) + 1e-9)
br = np.sqrt(np.mean(b ** 2) + 1e-9)
b *= (vr * 10 ** (-18.5 / 20)) / br
env = np.abs(v); k = int(0.05 * SR); env = np.convolve(env, np.ones(k) / k, 'same')
duck = 1 - 0.18 * np.clip(env / (vr * 2.5), 0, 1)
b *= duck[:, None]
mix = np.stack([v + b[:, 0], v + b[:, 1]], 1)
pk = np.max(np.abs(mix)) + 1e-9
if pk > 0.95: mix *= 0.95 / pk
fo = int(0.8 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
sf.write('mix_raw.wav', mix, SR, subtype='PCM_16')
print(f'voice_rms={vr:.4f} bed_rms={np.sqrt(np.mean((b * duck[:, None]) ** 2)):.4f} peak={np.max(np.abs(mix)):.3f}')
