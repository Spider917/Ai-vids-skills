import numpy as np, wave, math, os
SR = 48000
DUR = 52.93
N = int(SR * DUR)
OUT = '/workspaces/Ai-vids-skills/results/lamigo-muffler/audio'
os.makedirs(OUT, exist_ok=True)

def write_wav(path, stereo):
    x = np.clip(stereo, -1, 1)
    pcm = (x * 32767.0).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())

def smooth(x, win):
    if win <= 1: return x
    c = np.cumsum(np.concatenate([np.zeros(win//2, x.dtype), x, np.zeros(win - win//2, x.dtype)]).astype(np.float64))
    # simple centered moving average
    out = (c[win:] - c[:-win]) / win
    return out[:len(x)].astype(np.float32)

# ---------------------------------------------------------------- engine / exhaust bed
t = (np.arange(N, dtype=np.float32) / SR).astype(np.float32)
rpm = np.interp(t, [0, 10.95, 12.80, 17.75, 19.40, DUR], [750, 750, 2200, 2200, 750, 750]).astype(np.float32)
f_fire = rpm / 30.0
phase = (2 * np.pi * np.cumsum(f_fire) / SR).astype(np.float32)
tone = np.zeros(N, dtype=np.float32)
for k in range(1, 16):
    tone += (1.0 / (k ** 0.85)) * np.sin(k * phase + 0.27 * k * k).astype(np.float32)
tone += 0.55 * np.sin(0.5 * phase + 0.4).astype(np.float32)
tone /= 4.2
pulse = np.maximum(0, np.cos(phase)) ** 2
rng = np.random.default_rng(17)
white = rng.standard_normal(N).astype(np.float32)
rumble = smooth(white, 101) * 5.5
clatter = white - smooth(white, 5)
clatter = smooth(clatter, 2)
engine = 0.36 * tone + 0.62 * rumble * (0.52 + 0.48 * pulse) + 0.16 * clatter * (0.22 + 0.78 * pulse)
# subtle exhaust flutter on the engine beat / idle
gain = np.interp(t, [0, 0.35, 8.0, 9.5, 12.8, 17.75, 19.4, 22.2, 22.8, 35.2, 35.7, 38.0, 42.0, 45.3, 47.0, 51.2, DUR],
                    [0.48, 0.44, 0.38, 0.32, 0.58, 0.58, 0.40, 0.32, 0.22, 0.18, 0.36, 0.54, 0.46, 0.34, 0.34, 0.25, 0.0]).astype(np.float32)
engine *= gain
rms = float(np.sqrt(np.mean(engine ** 2)))
engine *= 0.075 / max(rms, 1e-6)
write_wav(f'{OUT}/engine.wav', np.stack([engine, np.roll(engine, 31) * 0.96], axis=1))

# ---------------------------------------------------------------- afterfire pops
def pop_wave(seed=3, f0=48.0, bright=1.0):
    rng = np.random.default_rng(seed)
    L = int(1.45 * SR)
    tt = (np.arange(L) / SR).astype(np.float32)
    w = rng.standard_normal(L).astype(np.float32)
    crack = w - smooth(w, 5)
    crack *= np.exp(-tt / 0.020) * 0.9 * bright
    crack2 = np.roll(crack, int(0.043 * SR)) * 0.42
    freq = f0 + 125.0 * np.exp(-tt / 0.065)
    ph = (2 * np.pi * np.cumsum(freq) / SR).astype(np.float32)
    thump = np.sin(ph) * np.exp(-tt / 0.20)
    body = smooth(w, 34) * 4.2 * np.exp(-tt / 0.42)
    pop = 1.0 * thump + 0.62 * crack + 0.35 * crack2 + 0.42 * body
    pop *= np.minimum(1.0, tt / 0.002)
    pop *= np.minimum(1.0, (L / SR - tt) / 0.08)
    pop = pop / max(1e-6, np.max(np.abs(pop))) * 0.94
    return pop

pops = np.zeros((N, 2), dtype=np.float32)
for onset, seed, f0, gain, pan in [(37.95, 3, 46.0, 0.95, 0.0), (40.55, 9, 52.0, 0.82, 0.0)]:
    p = pop_wave(seed, f0)
    i0 = int(onset * SR)
    n = min(len(p), N - i0)
    pops[i0:i0 + n, 0] += p[:n] * gain * (1.0 - 0.15 * max(0.0, pan))
    pops[i0:i0 + n, 1] += p[:n] * gain * (1.0 + 0.15 * max(0.0, -pan))
write_wav(f'{OUT}/pops.wav', pops)
print('wrote engine.wav, pops.wav')
