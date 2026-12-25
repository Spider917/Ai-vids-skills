# Original score + SFX for "What Was Marcos Sr.'s Justification for Martial Law?"
# Fully synthesized in code (no samples/loops). 120 BPM, one bar = 2 s.
import numpy as np
from scipy.signal import lfilter, butter
import wave, sys, os

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'music.wav')
os.makedirs(os.path.dirname(OUT), exist_ok=True)
SR = 48000
DUR = 68.9
N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(1081)
BEAT = 0.5; BAR = 2.0

def mtof(m): return 440.0 * 2 ** ((m - 69) / 12)
def add(sig, t0, gain=1.0, pan=0.0):
    i = int(round(t0 * SR))
    if i < 0: sig = sig[-i:]; i = 0
    if i >= N or len(sig) == 0: return
    sig = sig[: N - i] * gain
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    L[i:i + len(sig)] += sig * l * 1.414
    R[i:i + len(sig)] += sig * r * 1.414

def env(n, a=0.002, d=0.2, s=0.0, rel=0.05, hold=None):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    if hold is None: e = e * np.exp(-np.maximum(0, t - a) / d)
    else: e = np.where(t < hold, e, e * np.exp(-(t - hold) / rel))
    return e

def lp(x, fc, order=2): b, a = butter(order, min(fc / (SR / 2), 0.99)); return lfilter(b, a, x)
def hp(x, fc, order=2): b, a = butter(order, fc / (SR / 2), 'high'); return lfilter(b, a, x)
def bp(x, lo, hi, order=2): b, a = butter(order, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)

def kick(g=1.0):
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 48 + 110 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t * 9) + 0.25 * np.exp(-t * 300) * rng.standard_normal(n) * 0.3
    return np.tanh(s * 1.6) * g

def snare():
    n = int(0.22 * SR); t = np.arange(n) / SR
    noise = bp(rng.standard_normal(n), 1500, 8000) * np.exp(-t * 18)
    tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30)
    return noise * 0.7 + tone * 0.5

def clap():
    n = int(0.25 * SR); out = np.zeros(n)
    for k, off in enumerate([0, 0.011, 0.022]):
        i = int(off * SR); m = n - i; t = np.arange(m) / SR
        out[i:] += bp(rng.standard_normal(m), 900, 5000) * np.exp(-t * (60 if k < 2 else 16))
    return out * 0.6

def snap():
    n = int(0.08 * SR); t = np.arange(n) / SR
    return bp(rng.standard_normal(n), 2000, 7000) * np.exp(-t * 70) * 0.8

def hat(open_=False):
    n = int((0.18 if open_ else 0.05) * SR); t = np.arange(n) / SR
    return hp(rng.standard_normal(n), 7000) * np.exp(-t * (18 if open_ else 90)) * 0.35

def pluck(m, dur=0.35, bright=1.0):
    n = int(dur * SR); t = np.arange(n) / SR; f = mtof(m)
    s = (np.sin(2 * np.pi * f * t) * np.exp(-t * 7)
         + 0.35 * bright * np.sin(2 * np.pi * f * 3.99 * t) * np.exp(-t * 30)
         + 0.12 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 12))
    return s * np.minimum(1, t / 0.002)

def bell(m, dur=1.6):
    n = int(dur * SR); t = np.arange(n) / SR; f = mtof(m)
    s = (np.sin(2 * np.pi * f * t) * np.exp(-t * 2.6)
         + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6)
         + 0.2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 11))
    return s * np.minimum(1, t / 0.001)

def bass(m, dur=0.22):
    n = int(dur * SR); t = np.arange(n) / SR; f = mtof(m)
    ph = 2 * np.pi * f * t
    s = lp(np.sin(ph) + 0.3 * np.sign(np.sin(ph)) * 0.5, 900)
    return s * env(n, 0.004, 0.18, hold=dur * 0.7, rel=0.03)

def pizz(m, dur=0.18):
    n = int(dur * SR); t = np.arange(n) / SR; f = mtof(m)
    s = lp(np.sign(np.sin(2 * np.pi * f * t)) * 0.6 + np.sin(2 * np.pi * f * t), 1400)
    return s * np.exp(-t * 16) * np.minimum(1, t / 0.003)

def pad(ms, dur):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        f = mtof(m)
        for det in (-0.12, 0.12):
            ph = 2 * np.pi * f * (1 + det / 100) * t
            s += 2 / np.pi * np.arcsin(np.sin(ph))
    s = lp(s / (len(ms) * 2), 2200)
    a = np.minimum(1, t / 0.08); r = np.minimum(1, (dur - t) / 0.15)
    return s * a * np.clip(r, 0, 1)

def stamp(big=False):
    n = int(0.95 * SR); t = np.arange(n) / SR
    f = 40 + 90 * np.exp(-t * 18)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (4 if big else 7))
    click = lp(rng.standard_normal(n), 3000) * np.exp(-t * 55)
    s = np.tanh((boom * 1.4 + click * 0.9) * 1.5)
    if big: s = s + hp(rng.standard_normal(n), 4000) * np.exp(-t * 3.2) * 0.35
    return s

def shutter():
    n = int(0.16 * SR); out = np.zeros(n)
    for off in (0, 0.06):
        i = int(off * SR); m = n - i; t = np.arange(m) / SR
        out[i:] += bp(rng.standard_normal(m), 1200, 6000) * np.exp(-t * 110)
    return out * 0.9

def pop(f=900):
    n = int(0.12 * SR); t = np.arange(n) / SR
    fr = f * (1 + 1.2 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 35)

def key_click():
    n = int(0.04 * SR); t = np.arange(n) / SR
    return bp(rng.standard_normal(n), 2500, 9000) * np.exp(-t * 160) * 0.5

def paper_slide(dur=0.22):
    n = int(dur * SR); t = np.arange(n) / SR
    return bp(rng.standard_normal(n), 1200, 6000) * np.sin(np.pi * t / dur) ** 2 * 0.55

def tear(dur=0.32):
    n = int(dur * SR); t = np.arange(n) / SR
    e = np.exp(-t * 7) * (0.7 + 0.3 * np.sin(2 * np.pi * 55 * t))
    return hp(rng.standard_normal(n), 1800) * e * 0.55

def whoosh(dur=0.45, up=True):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n); out = np.zeros(n); seg = 512
    for i in range(0, n, seg):
        p = i / n; fc = 400 + 3200 * (p if up else 1 - p)
        out[i:i + seg] = bp(x[max(0, i - 2048):i + seg], fc * 0.7, fc * 1.3)[-len(x[i:i + seg]):]
    return out * np.sin(np.pi * t / dur) ** 2 * 1.0

def roll(t0, t1):
    t = t0
    while t < t1:
        p = (t - t0) / (t1 - t0)
        add(snare(), t, 0.12 + 0.42 * p, pan=rng.uniform(-.2, .2))
        t += 0.125 * (1 - p) + 0.03 * p


def firework(big=False):
    n = int((1.5 if big else 1.0) * SR); t = np.arange(n) / SR
    f = 42 + 150 * np.exp(-t * (16 if big else 22))
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (3.5 if big else 6))
    crack = hp(rng.standard_normal(n), 1800) * np.exp(-t * (5 if big else 9))
    spark = bp(rng.standard_normal(n), 3000, 9000) * np.exp(-t * 28) * 0.5
    return np.tanh((boom * (1.05 if big else 0.8) + crack * 0.65 + spark * 0.35) * 1.45)

def honk():
    n = int(0.34 * SR); t = np.arange(n) / SR
    s = 0.5 * np.sign(np.sin(2 * np.pi * 392 * t)) + 0.5 * np.sign(np.sin(2 * np.pi * 523.25 * t))
    s = lp(s, 1800) * np.minimum(1, t / 0.01) * np.clip((0.34 - t) / 0.05, 0, 1)
    return s * 0.55

def clang():
    n = int(0.55 * SR); t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * 1180 * t) * np.exp(-t * 12) + 0.5 * np.sin(2 * np.pi * 1570 * t) * np.exp(-t * 16)
         + 0.3 * np.sin(2 * np.pi * 2630 * t) * np.exp(-t * 22) + 0.5 * hp(rng.standard_normal(n), 2500) * np.exp(-t * 55))
    return s * 0.45

# ---------- chords & melody ----------
C, Am, F, G, Dm, Bb, Em = [60,64,67], [57,60,64], [53,57,60], [55,59,62], [50,53,57], [46,50,53], [52,55,59]
MEL = {
    'C':  [72,0,76,79,81,79,76,0], 'Am': [81,0,84,81,79,0,76,74],
    'F':  [72,74,77,0,81,0,79,77], 'G':  [79,0,74,0,71,74,79,0],
    'C2': [84,0,83,84,79,0,76,79], 'F2': [77,0,81,84,86,84,81,77],
    'G2': [79,81,83,86,0,83,86,0], 'Dm': [74,77,81,0,84,0,81,77],
    'Bb': [77,0,82,86,89,0,86,82], 'Em': [76,0,79,83,86,83,79,76],
}
PLAN = {
    0: (C, 'C', 'intro'), 1: (F, 'F', 'full'),
    2: (Dm, None, 'clock'), 3: (G, None, 'clock'),
    4: (F, 'F', 'full'), 5: (C, 'C2', 'full'), 6: (G, 'G', 'full'),
    7: (F, 'F2', 'tender'),
    8: (C, 'C', 'full'), 9: (F, 'F', 'full'), 10: (G, 'G2', 'full'),
    11: (Am, 'Am', 'sneak'), 12: (Dm, 'Dm', 'sneak'),
    13: (G, 'G2', 'full'), 14: (C, 'C2', 'full'), 15: (F, 'F2', 'full'), 16: (G, 'G2', 'full'),
    17: (Dm, None, 'tense'), 18: (Bb, None, 'tense'), 19: (Dm, None, 'tense'), 20: (Am, None, 'sneak'), 21: (G, None, 'tense'),
    22: (C, 'C', 'full'), 23: (F, 'F', 'full'), 24: (G, 'G2', 'full'),
    25: (Am, None, 'smoke'),
    26: (Dm, None, 'tense'), 27: (Bb, None, 'tense'), 28: (Am, None, 'tense'),
    29: (G, 'G2', 'full'),
    30: (F, 'F', 'tender'), 31: (C, 'C', 'tender'),
    32: (F, 'F2', 'full'), 33: (C, 'C', 'outro'), 34: (C, None, 'end'),
}

for b, (ch, mel, mode) in sorted(PLAN.items()):
    t0 = b * BAR
    if t0 >= DUR: continue
    root = ch[0] - 12
    if root > 50: root -= 12
    if mode in ('intro', 'full'):
        for k in range(4):
            if t0 + k * BEAT < DUR: add(kick(), t0 + k * BEAT, 0.85 if mode == 'full' else 0.65)
        if mode == 'full':
            for k in (1, 3):
                add(snare(), t0 + k * BEAT, 0.52); add(clap(), t0 + k * BEAT, 0.33, 0.15)
        else:
            for k in (1, 3): add(clap(), t0 + k * BEAT, 0.4, -0.1)
        for k in range(8):
            add(hat(k == 7), t0 + k * BEAT / 2 + (0.012 if k % 2 else 0), 0.5, 0.35)
        bpat = [0, None, 12, 0, None, 0, 12, None]
        for k, o in enumerate(bpat):
            if o is None: continue
            add(bass(root + o), t0 + k * BEAT / 2, 0.5)
        if mode == 'full':
            add(pad([m + 12 for m in ch], BAR), t0, 0.15)
            for k, m in enumerate(MEL[mel]):
                if m:
                    add(pluck(m), t0 + k * BEAT / 2, 0.3, pan=0.2 if k % 2 else -0.2)
                    add(pluck(m + 12, bright=0.5), t0 + k * BEAT / 2 + 0.18, 0.06, 0.6)
    elif mode == 'clock':
        for k in range(8):
            add(key_click(), t0 + k * BEAT / 2, 0.26 if k % 2 == 0 else 0.14, 0.3 if k % 2 else -0.3)
        add(bass(root, 0.32), t0, 0.4); add(bass(root + 7, 0.22), t0 + 2 * BEAT, 0.32)
        for k, m in enumerate([72, 0, 76, 0, 79, 0, 76, 0] if b % 2 == 0 else [74, 0, 77, 0, 81, 0, 79, 0]):
            if m: add(bell(m, 0.85), t0 + k * BEAT / 2, 0.2, pan=0.25 if k % 2 else -0.25)
        for k in (1, 3): add(clap(), t0 + k * BEAT, 0.2, -0.1); add(kick(0.45), t0 + k * BEAT, 0.5)
    elif mode == 'sneak':
        line = [45,0,48,0,49,50,0,0] if b % 2 else [52,0,51,50,49,0,47,0]
        for k, m in enumerate(line):
            if m: add(pizz(m), t0 + k * BEAT / 2, 0.75)
        for k in (1, 3): add(snap(), t0 + k * BEAT, 0.5, 0.3)
        add(kick(0.55), t0, 0.65); add(kick(0.55), t0 + 2 * BEAT, 0.45)
        mel_s = [76,0,77,0,78,79,0,0] if b % 2 == 0 else [84,83,76,0,79,0,76,0]
        for k, m in enumerate(mel_s):
            if m: add(pluck(m, 0.2), t0 + k * BEAT / 2 + 0.03, 0.2, -0.3)
    elif mode == 'tense':
        add(pad([m + 12 for m in ch], BAR), t0, 0.2)
        for k in range(8):
            if k % 2 == 0: add(bass(root, 0.3), t0 + k * BEAT / 2, 0.55)
        for k in (1, 3): add(clap(), t0 + k * BEAT, 0.36, -0.15); add(kick(0.5), t0 + k * BEAT, 0.55)
        for k in (0, 2): add(pizz(ch[(k + b) % 3] + 12), t0 + k * BEAT, 0.28, 0.25)
    elif mode == 'tender':
        add(pad([m + 12 for m in ch], BAR), t0, 0.18)
        for k, m in enumerate(MEL.get(mel, [72, 0, 76, 0, 79, 0, 76, 0])):
            if m: add(pluck(m, 0.35, 0.6), t0 + k * BEAT / 2, 0.18, pan=-0.15 if k % 2 else 0.15)
        for k in (0, 2): add(kick(0.35), t0 + k * BEAT, 0.35)
        add(bass(root, 0.6), t0, 0.28)
    elif mode == 'smoke':
        add(pad([m + 12 for m in ch], BAR), t0, 0.24)
        add(bass(root, 1.4), t0, 0.34)
        for k, m in enumerate([84, 0, 0, 0, 79, 0, 0, 0]):
            if m: add(bell(m, 1.5), t0 + k * BEAT / 2, 0.16, pan=0.2)
        for k in (0, 4): add(kick(0.4), t0 + k * BEAT / 2, 0.35)
    elif mode == 'outro':
        add(pad([m + 12 for m in ch], BAR), t0, 0.16)
        for k, m in enumerate([84, 79, 76, 79, 84, 0, 86, 0]):
            if m: add(bell(m), t0 + k * BEAT / 2, 0.22, pan=-0.3 + 0.08 * k)
        add(bass(36, 1.2), t0, 0.32)
    elif mode == 'end':
        for k, m in enumerate([72, 76, 79, 84, 88]):
            add(bell(m, 2.2), t0 + k * 0.035, 0.2, pan=-0.4 + 0.2 * k)

# ---------- gate / quiet beats ----------
gate = np.ones(N)
for (st, pre, depth) in [(8.15, 0.18, 0.10), (23.25, 0.20, 0.12), (33.30, 0.16, 0.0),
                          (41.15, 0.14, 0.25), (45.25, 0.16, 0.16), (58.05, 0.18, 0.14), (66.0, 0.15, 0.35)]:
    a = max(0, int((st - pre) * SR)); b = int(st * SR); c = min(N, b + int(0.09 * SR))
    gate[a:b] = np.minimum(gate[a:b], depth)
    if c > b: gate[b:c] = np.minimum(gate[b:c], np.linspace(depth, 1, c - b))
# hard gap for the "cost" card: music drops out at 33.2, data pulse returns 35.3
a = int(33.18 * SR); b = int(35.28 * SR)
gate[a:b] = 0.0
r = int(0.16 * SR)
if b + r < N: gate[b:b + r] = np.linspace(0, 1, r)
gate = np.convolve(gate, np.ones(480) / 480, 'same')
L *= gate; R *= gate

# ---------- SFX aligned with picture (68.9 s, 30 fps) ----------
# hook / title
for i in range(14): add(pop(480 + 42 * i), 0.03 + i * 0.03, 0.17)
add(whoosh(0.32), 0.25, 0.24)
for ts in [0.45, 0.95, 1.5, 2.1, 2.65, 3.25]:
    add(firework(False), ts, 0.33, pan=(-0.4 if int(ts) % 2 else 0.4))
# wipes / scene cuts
for ct in [4.30, 7.30, 14.48, 16.70, 21.28, 26.80, 33.27, 35.32, 43.55, 49.10, 52.10, 58.00, 60.85, 63.45]:
    add(whoosh(0.38), max(0, ct - 0.34), 0.38)
# alarm
add(paper_slide(0.2), 4.35, 0.35); add(pop(760), 4.38, 0.22); add(pop(900), 4.84, 0.25)
for i in range(10): add(key_click(), 4.65 + i * 0.25, 0.12, 0.25 if i % 2 else -0.25)
add(stamp(), 5.15, 0.9)
# origin 1867
add(paper_slide(0.28), 7.40, 0.5); add(pop(860), 7.55, 0.24); add(stamp(big=True), 8.15, 0.95)
for ts in [8.45, 9.65, 10.85, 12.05, 13.2]: add(whoosh(0.34), ts, 0.28, pan=0.25)
add(pop(980), 8.05, 0.2)
# dawn mass
add(bell(72, 1.8), 14.48, 0.28); add(pop(900), 14.52, 0.22); add(paper_slide(0.18), 14.5, 0.3)
for ts in [14.75, 15.2, 15.65]: add(whoosh(0.32), ts, 0.25, pan=0.3)
# industry cards
add(paper_slide(0.22), 16.78, 0.4)
add(pop(820), 16.82, 0.28); add(pop(940), 17.45, 0.24); add(pop(980), 17.80, 0.28); add(pop(1120), 18.76, 0.28)
# belief
add(paper_slide(0.2), 21.34, 0.35); add(pop(760), 21.42, 0.24); add(pop(920), 21.52, 0.24)
add(pop(860), 21.88, 0.22); add(pop(1040), 21.95, 0.24)
for ts in [22.12, 22.62, 23.02]: add(firework(False), ts, 0.28, pan=0.2)
add(stamp(), 23.25, 0.92)
# scare the future
add(honk(), 27.02, 0.8, pan=-0.35); add(clang(), 27.72, 0.9, pan=-0.3)
for ts in [28.52, 28.76, 29.02]: add(firework(False), ts, 0.26, pan=-0.25)
add(pop(900), 29.10, 0.26); add(pop(1120), 29.72, 0.2)
# cost
add(stamp(big=True), 33.30, 1.08); add(firework(True), 33.30, 0.55)
# data
add(paper_slide(0.18), 35.36, 0.35); add(pop(900), 35.55, 0.28)
add(paper_slide(0.18), 39.52, 0.38); add(pop(980), 39.52, 0.3)
add(paper_slide(0.18), 40.92, 0.38); add(pop(1060), 40.92, 0.3)
add(stamp(), 41.15, 0.92)
# order
add(paper_slide(0.25), 43.70, 0.42); add(pop(850), 43.92, 0.22); add(stamp(), 45.25, 0.92)
# smoke
add(whoosh(0.7), 49.15, 0.22)
for ts in [49.55, 50.05, 50.55]: add(firework(False), ts, 0.24, pan=0.35)
# air
add(pop(900), 52.34, 0.26); add(pop(780), 52.8, 0.22)
add(whoosh(0.82), 53.2, 0.25); add(bell(76, 1.2), 53.4, 0.14)
# 7x
add(pop(900), 58.04, 0.25); add(firework(True), 58.08, 0.7)
add(paper_slide(0.22), 58.2, 0.35); add(paper_slide(0.22), 58.36, 0.32)
# call to prayer
add(bell(72, 2.0), 60.86, 0.22); add(paper_slide(0.2), 60.9, 0.28)
for ts in [61.25, 61.9]: add(whoosh(0.36), ts, 0.22, pan=0.3)
# finale
add(pop(900), 63.5, 0.22); add(pop(1060), 63.7, 0.24)
for ts in [63.65, 64.05, 64.55, 65.05, 65.55, 66.05]:
    add(firework(ts >= 66.0), ts, 0.4 if ts >= 64.5 else 0.3, pan=(-0.35 if int(ts * 10) % 2 else 0.35))
add(pop(980), 65.95, 0.24); add(bell(84, 2.0), 66.1, 0.22)

# ---------- master ----------
mix = np.stack([L, R])
t = np.arange(N) / SR
fade = np.clip((DUR - t) / 1.2, 0, 1)
mix *= fade
mix = mix / (np.max(np.abs(mix)) + 1e-9) * 1.55
mix = np.tanh(mix) * 0.9
out = (mix.T * 32767).astype(np.int16)
w = wave.open(OUT, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes(out.tobytes()); w.close()
print('music ok', out.shape, '->', OUT)
