# Original synthesized score + SFX for the Phistory short on communist groups in the Philippines.
# Everything here is generated in code (no samples, no third-party recordings), so the bed is
# original and cleared for publication. D minor / 104 BPM, arranged in sections that follow the script.
import numpy as np, wave
SR = 48000
DUR = 75.3
N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(1968)

def add(sig, t0, gain=1.0, pan=0.0):
    i = int(round(t0 * SR))
    if i < 0: sig = sig[-i:]; i = 0
    if i >= N or len(sig) == 0: return
    sig = sig[:N - i] * gain
    a = (pan + 1) * np.pi / 4
    L[i:i + len(sig)] += sig * np.cos(a) * 1.414
    R[i:i + len(sig)] += sig * np.sin(a) * 1.414

def freq(m):
    # midi note -> Hz
    return 440.0 * 2 ** ((m - 69) / 12)

def marimba(f, dur=0.5, vel=1.0, bright=0.5):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 10)
    s += 0.35 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t * 26)
    s += bright * 0.18 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 18)
    s *= np.minimum(1, t / 0.003)
    return (s * vel).astype(np.float32)

def guitar(f, dur=0.7, vel=1.0, damp=6.5):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t + 0.6 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 9))
    s += 0.4 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 12)
    s += 0.22 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t * 18)
    s *= np.minimum(1, t / 0.004) * np.exp(-t * damp)
    return (s * vel).astype(np.float32)

def flute(f, dur=0.9, vel=1.0, vib=0.0045):
    n = int(dur * SR); t = np.arange(n) / SR
    ph = 2 * np.pi * f * t + vib * np.sin(2 * np.pi * 5.2 * t) * 30
    s = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph)
    breath = rng.standard_normal(n) * 0.035
    breath = np.convolve(breath, np.ones(24) / 24, 'same')
    env = np.minimum(1, t / 0.06) * np.minimum(1, (dur - t) / 0.12)
    return ((s + breath) * env * vel).astype(np.float32)

def pad(f, dur=2.2, vel=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.005 * t + 0.4) + 0.3 * np.sin(2 * np.pi * 2 * f * t)
    env = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.5)
    return (s * env * vel * 0.5).astype(np.float32)

def bass(f, dur=0.5, vel=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)
    return (s * np.minimum(1, t / 0.008) * np.exp(-t / (dur * 0.55)) * vel).astype(np.float32)

def kick(dur=0.26):
    n = int(dur * SR); t = np.arange(n) / SR
    fr = 48 + 85 * np.exp(-t * 38)
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 14)).astype(np.float32)

def tom(f=92, dur=0.34):
    n = int(dur * SR); t = np.arange(n) / SR
    fr = f + 55 * np.exp(-t * 26)
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 10)).astype(np.float32)

def snap(dur=0.12):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n)
    x = np.convolve(x, [1, -0.8], 'same')
    return (x * np.exp(-t * 42) * 0.5).astype(np.float32)

def shaker(dur=0.09):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n)
    x = np.convolve(x, np.ones(5) / 5, 'same')
    return (x * np.exp(-t * 52) * 0.32).astype(np.float32)

def tick(dur=0.035):
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 120) * 0.5).astype(np.float32)

def bell(f, dur=1.4, vel=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.0)
    s += 0.45 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6)
    s += 0.2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 11)
    return (s * np.minimum(1, t / 0.002) * vel).astype(np.float32)

def choke(f, dur=0.5, vel=1.0):
    # short choked low-mid hit for stamps / gavels
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 16) + 0.4 * np.sin(2 * np.pi * f * 2.5 * t) * np.exp(-t * 30)
    return (s * np.minimum(1, t / 0.004) * vel).astype(np.float32)

# ---------- harmony ----------
# i - VI - III - VII in D minor: Dm, Bb, F, C
CH = {
    'Dm': [50, 57, 62, 65],
    'Bb': [46, 53, 58, 62],
    'F':  [41, 48, 53, 57],
    'C':  [48, 55, 60, 64],
}
MEL = {
    'Dm': [74, 69, 77, 74, 72, 69, 74, 0],
    'Bb': [70, 65, 74, 70, 69, 65, 70, 0],
    'F':  [72, 69, 77, 72, 69, 65, 69, 0],
    'C':  [67, 64, 72, 67, 64, 60, 64, 0],
}
PROG = ['Dm', 'Bb', 'F', 'C']
BPM = 104.0
BEAT = 60.0 / BPM
BAR = BEAT * 4

def section(t):
    if t < 6.06: return 'intro'
    if t < 18.4: return 'folk'
    if t < 24.96: return 'build'
    if t < 32.32: return 'drive'
    if t < 38.4: return 'martial'
    if t < 42.1: return 'peak'
    if t < 45.58: return 'purge'
    if t < 48.16: return 'split'
    if t < 51.78: return 'repeal'
    if t < 58.34: return 'tense'
    if t < 61.46: return 'mourn'
    if t < 66.66: return 'count'
    if t < 69.98: return 'reject'
    return 'finale'

def strum(chord, t, vel, dur=0.6, spread=0.014):
    for k, m in enumerate(chord):
        add(guitar(freq(m + 12), dur, vel * (1.0 if k == 0 else 0.8), 7.0), t + k * spread, 0.26, -0.28 + 0.18 * k)

def play_bar(t0, i):
    sec = section(t0 + 0.01)
    ch = PROG[i % 4]
    notes = CH[ch]
    root = freq(notes[0] - 12)

    if sec == 'intro':
        for k, m in enumerate(notes):
            add(marimba(freq(m + 12), 0.9, 0.85), t0 + k * BEAT * 0.5, 0.32, -0.3 + 0.2 * k)
        add(pad(freq(notes[0]), 2.4, 0.9), t0, 0.22)
        if i % 2 == 1: add(bell(freq(notes[2] + 24), 1.2), t0 + BEAT * 2.5, 0.12, 0.2)

    elif sec == 'folk':
        for off in (0, 2, 2.5, 3.5):
            strum([m + 12 for m in notes], t0 + off * BEAT, 0.9)
        for k in range(4):
            add(bass(root, 0.48), t0 + k * BEAT, 0.5)
            add(shaker(), t0 + k * BEAT + BEAT * 0.5, 0.18, 0.3)
            if k in (1, 3): add(snap(), t0 + k * BEAT, 0.2, 0.15)
        for k, m in enumerate(MEL[ch]):
            if m: add(flute(freq(m), 0.42, 0.8), t0 + k * BEAT * 0.5, 0.2, 0.12)

    elif sec == 'build':
        for off in (0, 0.75, 2, 2.75, 3.25):
            strum([m + 12 for m in notes], t0 + off * BEAT, 1.0)
        for k in range(4):
            add(bass(root, 0.46), t0 + k * BEAT, 0.55)
            add(shaker(), t0 + k * BEAT + BEAT * 0.5, 0.2, 0.3)
            if k in (0, 2): add(kick(), t0 + k * BEAT, 0.3)
            if k in (1, 3): add(snap(), t0 + k * BEAT, 0.24, 0.15)
        for k, m in enumerate(MEL[ch]):
            if m: add(flute(freq(m), 0.4, 0.85), t0 + k * BEAT * 0.5, 0.2, 0.12)
            if m and k % 2 == 0: add(marimba(freq(m), 0.4, 0.7), t0 + k * BEAT * 0.5, 0.14, -0.25)

    elif sec == 'drive':
        for k in range(8):
            m = notes[k % 4]
            add(guitar(freq(m + 12), 0.3, 0.75, 12), t0 + k * BEAT * 0.5, 0.2, -0.15 + 0.1 * (k % 2))
        for k in range(4):
            add(bass(root, 0.44), t0 + k * BEAT, 0.6)
            add(kick(), t0 + k * BEAT, 0.42 if k % 2 == 0 else 0.25)
            add(snap(), t0 + k * BEAT + BEAT * 0.5, 0.24, 0.2)
            add(shaker(), t0 + k * BEAT + BEAT * 0.25, 0.16, -0.2)
        for k, m in enumerate(MEL[ch]):
            if m: add(marimba(freq(m), 0.45, 0.85), t0 + k * BEAT * 0.5, 0.22, 0.2)

    elif sec == 'martial':
        add(pad(freq(notes[0] - 12), BAR * 1.02, 1.2), t0, 0.34)
        for k in range(4):
            add(tom(86 if k % 2 else 70, 0.4), t0 + k * BEAT, 0.42, -0.1)
            if k % 2 == 1: add(tom(112, 0.26), t0 + k * BEAT + BEAT * 0.5, 0.26, 0.2)
        for k, m in enumerate([notes[0], notes[1], notes[2], notes[3]]):
            add(guitar(freq(m + 12), 0.35, 0.8, 13), t0 + k * BEAT, 0.2, -0.3)
        if i % 2 == 0: add(flute(freq(notes[2] + 12), 0.7, 0.7), t0 + BEAT * 2, 0.14, 0.2)

    elif sec == 'peak':
        for off in (0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5):
            add(guitar(freq(notes[int(off * 2) % 4] + 12), 0.3, 0.8, 12), t0 + off * BEAT, 0.19, -0.25 + 0.16 * (off * 2 % 3))
        for k in range(4):
            add(bass(root, 0.44), t0 + k * BEAT, 0.62)
            add(kick(), t0 + k * BEAT, 0.42)
            add(snap(), t0 + k * BEAT + BEAT * 0.5, 0.26, 0.2)
            add(shaker(), t0 + k * BEAT + BEAT * 0.5, 0.2, -0.2)
        for k, m in enumerate(MEL[ch]):
            if m:
                add(flute(freq(m + 12), 0.36, 0.9), t0 + k * BEAT * 0.5, 0.18, 0.1)
                add(bell(freq(m + 12), 0.5, 0.5), t0 + k * BEAT * 0.5, 0.08, -0.1)

    elif sec == 'purge':
        add(pad(freq(notes[0] - 12), BAR * 1.05, 1.4), t0, 0.4)
        for off in (0, 1.5, 2.5):
            add(choke(58 if off == 0 else 66, 0.6), t0 + off * BEAT, 0.34, -0.15)
        if i % 2 == 0: add(bell(freq(notes[0] + 24), 1.2, 0.5), t0 + BEAT * 3, 0.1, 0.3)

    elif sec == 'split':
        for k in range(4):
            add(bass(root, 0.3), t0 + k * BEAT, 0.42)
            add(tick(), t0 + k * BEAT, 0.3, -0.35)
            add(tick(), t0 + k * BEAT + BEAT * 0.5, 0.3, 0.35)
        a = notes[1] + 12; b = notes[3] + 10
        add(marimba(freq(a), 0.35, 0.8), t0, 0.2, -0.35)
        add(marimba(freq(b), 0.35, 0.8), t0 + BEAT * 2, 0.2, 0.35)
        add(marimba(freq(a), 0.35, 0.7), t0 + BEAT * 3, 0.16, -0.1)

    elif sec == 'repeal':
        add(pad(freq(notes[0] + 12), BAR, 0.9), t0, 0.16)
        for off in (0, 2):
            strum([m + 12 for m in notes], t0 + off * BEAT, 0.85, 0.8)
        for k in range(4):
            add(bass(root, 0.45), t0 + k * BEAT, 0.46)
            if k in (0, 2): add(kick(), t0 + k * BEAT, 0.28)
            add(shaker(), t0 + k * BEAT + BEAT * 0.5, 0.18, 0.25)
        for k, m in enumerate(MEL[ch]):
            if m: add(bell(freq(m + 12), 0.9, 0.6), t0 + k * BEAT * 0.5, 0.14, 0.15)

    elif sec == 'tense':
        for k in range(4):
            add(bass(root, 0.36), t0 + k * BEAT, 0.36)
            add(tick(), t0 + k * BEAT, 0.34, -0.2)
            add(tick(), t0 + k * BEAT + BEAT * 0.5, 0.22, 0.25)
        add(pad(freq(notes[0] - 12), BAR * 1.02, 1.0), t0, 0.2)
        if i % 2 == 0:
            add(marimba(freq(notes[2] + 12), 0.6, 0.7), t0 + BEAT * 2.5, 0.16, 0.15)

    elif sec == 'mourn':
        add(pad(freq(notes[0]), BAR * 1.05, 1.2), t0, 0.36)
        add(pad(freq(notes[2] + 12), BAR * 1.0, 0.8), t0, 0.14)
        add(bell(freq(notes[2] + 24), 1.6, 0.8), t0 + BEAT, 0.16, 0.2)
        add(guitar(freq(notes[1] + 12), 1.2, 0.7, 4), t0 + BEAT * 2, 0.18, -0.2)

    elif sec == 'count':
        for k in range(4):
            add(bass(root, 0.34), t0 + k * BEAT, 0.4)
            add(tick(), t0 + k * BEAT, 0.32, -0.25)
        for k in (0, 2):
            add(guitar(freq(notes[2] + 12), 0.5, 0.7, 10), t0 + k * BEAT, 0.16, 0.2)
        if i % 2 == 1: add(marimba(freq(notes[1] + 24), 0.4, 0.6), t0 + BEAT * 3, 0.1, -0.2)

    elif sec == 'reject':
        for k in range(4):
            add(bass(root, 0.3), t0 + k * BEAT, 0.52)
            add(guitar(freq(notes[k] + 12), 0.25, 0.9, 14), t0 + k * BEAT, 0.24, -0.2 + 0.13 * k)
            add(snap(), t0 + k * BEAT + BEAT * 0.5, 0.24, 0.15)
        add(tom(84, 0.3), t0 + BEAT * 2, 0.28)

    elif sec == 'finale':
        for off in (0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5):
            add(guitar(freq(notes[int(off * 2) % 4] + 12), 0.34, 0.85, 11), t0 + off * BEAT, 0.2, -0.22 + 0.14 * (off * 2 % 4))
        for k in range(4):
            add(bass(root, 0.46), t0 + k * BEAT, 0.6)
            add(kick(), t0 + k * BEAT, 0.42)
            add(snap(), t0 + k * BEAT + BEAT * 0.5, 0.26, 0.2)
            add(shaker(), t0 + k * BEAT + BEAT * 0.5, 0.2, -0.2)
        for k, m in enumerate(MEL[ch]):
            if m:
                add(flute(freq(m + 12), 0.42, 0.95), t0 + k * BEAT * 0.5, 0.2, 0.12)
                add(bell(freq(m + 24), 0.7, 0.5), t0 + k * BEAT * 0.5, 0.085, -0.15)

# arrange bars across the full runtime
b = 0
t0 = 0.0
while t0 < DUR - 0.15:
    play_bar(t0, b)
    t0 += BAR
    b += 1

# final sustained chord + rising flourish into the last title
for k, m in enumerate([50, 57, 62, 66, 69]):
    add(pad(freq(m), 3.6, 1.0), 73.32, 0.17, -0.3 + 0.15 * k)
for k, m in enumerate([74, 78, 81, 86, 90]):
    add(bell(freq(m), 1.8, 0.9), 73.42 + k * 0.07, 0.12, -0.3 + 0.15 * k)

# ---------- SFX ----------
def whoosh(dur=0.4):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n)
    x = np.convolve(x, np.ones(40) / 40, 'same')
    return (x * np.sin(np.pi * t / dur) ** 2 * 0.85).astype(np.float32)

def pop(f=700, dur=0.11):
    n = int(dur * SR); t = np.arange(n) / SR
    fr = f * (1 + 1.5 * np.exp(-t * 52))
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 32)).astype(np.float32)

def paper(dur=0.28):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n)
    x = np.convolve(x, [1, 0.5, -0.3], 'same')
    return (x * np.sin(np.pi * t / dur) ** 2 * 0.45).astype(np.float32)

def sparkle(dur=0.9):
    out = np.zeros(int(dur * SR), dtype=np.float32)
    for k, m in enumerate([86, 90, 93, 98, 102]):
        b_ = bell(freq(m), 0.55, 0.7) * 0.3
        i = int(k * 0.05 * SR)
        out[i:i + len(b_)] += b_[:len(out) - i]
    return out

def riser(dur=0.8):
    n = int(dur * SR); t = np.arange(n) / SR
    fr = 180 + 620 * (t / dur) ** 2
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * (t / dur) ** 2 * 0.42).astype(np.float32)

def buzz(f=170, dur=0.45):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sign(np.sin(2 * np.pi * f * t)) * 0.4 + np.sin(2 * np.pi * f * 0.5 * t) * 0.5
    s = np.convolve(s, np.ones(28) / 28, 'same')
    return (s * np.sin(np.pi * t / dur) ** 2 * 0.6).astype(np.float32)

def glitch(dur=0.3):
    n = int(dur * SR); t = np.arange(n) / SR
    gate = (np.sin(2 * np.pi * 37 * t) > 0.1).astype(np.float32)
    x = rng.standard_normal(n) * 0.25 + np.sign(np.sin(2 * np.pi * 320 * t)) * 0.3
    return (x * gate * np.sin(np.pi * t / dur) ** 2 * 0.6).astype(np.float32)

def gong(f=64, dur=1.8):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 2.4) + 0.5 * np.sin(2 * np.pi * f * 1.51 * t) * np.exp(-t * 3.5) + 0.3 * np.sin(2 * np.pi * f * 2.02 * t) * np.exp(-t * 4.5)
    return (s * np.minimum(1, t / 0.004) * 0.7).astype(np.float32)

def thunk(f=86, dur=0.35):
    return choke(f, dur, 1.0)

# scene-change whooshes (kept soft so they never mask VO)
for ct in [6.06, 9.98, 12.6, 16.54, 18.4, 22.48, 24.96, 29.48, 32.32, 35.18, 38.4, 42.1, 45.58, 48.16, 51.78, 53.12, 58.34, 61.46, 66.66, 69.98, 73.32]:
    add(whoosh(0.32), ct - 0.16, 0.26, -0.15 if int(ct * 10) % 2 else 0.15)

SFX = [
    # 0-6: Mao's birthday / new CPP
    (0.10, sparkle(), 0.30, 0.0), (1.06, pop(680), 0.32, 0.15), (2.40, pop(520), 0.26, -0.1),
    (3.48, paper(0.3), 0.38, 0.1), (4.44, thunk(96), 0.34, 0.0),
    # 6-10: PKP 1930
    (6.12, paper(0.25), 0.3, -0.1), (8.12, pop(760), 0.34, 0.1), (8.86, thunk(88), 0.42, 0.05),
    # 10-12.6: Hukbalahap / fight Japan
    (10.32, pop(620), 0.24, -0.1), (11.86, whoosh(0.5), 0.3, 0.2), (12.06, thunk(70, 0.5), 0.36, 0.15),
    # 12.6-13.9: Huk rebellion
    (12.94, thunk(100), 0.32, -0.1),
    # 13.9-16.5: Taruc surrenders
    (14.30, bell(freq(74), 0.9), 0.2, 0.15), (14.80, thunk(84), 0.4, 0.05), (15.02, sparkle(0.6), 0.22, 0.1),
    # 16.5-18.4: Sison breaks away
    (17.36, paper(0.3), 0.36, -0.15), (17.58, pop(640), 0.28, 0.2),
    # 18.4-22.5: calendar / Mao's 75th
    (18.52, whoosh(0.3), 0.24, 0.0), (19.22, pop(700), 0.28, 0.1), (20.26, tick(), 0.36, -0.1),
    (21.14, bell(freq(81), 1.0), 0.24, 0.2), (21.94, sparkle(0.7), 0.24, 0.0),
    # 22.5-25: CPP founded
    (22.74, pop(820), 0.36, -0.05), (23.46, thunk(92), 0.42, 0.0), (24.14, sparkle(0.7), 0.28, 0.1),
    # 25-29.5: NPA launched
    (25.26, pop(680), 0.3, 0.15), (27.14, bell(freq(77), 0.8), 0.2, -0.15), (28.22, whoosh(0.5), 0.32, 0.05),
    (28.66, thunk(78, 0.5), 0.42, 0.0), (28.78, sparkle(0.8), 0.3, 0.1),
    # 29.5-32.3: 60 fighters / 35 guns
    (29.98, tick(), 0.3, -0.05), (30.28, pop(720), 0.3, 0.0), (31.06, tick(), 0.34, 0.05), (31.34, pop(860), 0.34, 0.05),
    # 32.3-35.2: martial law
    (32.32, gong(66, 1.6), 0.42, 0.0), (32.96, thunk(72, 0.45), 0.4, 0.05), (33.68, thunk(90), 0.34, 0.1),
    # 35.2-38.4: underground
    (35.60, paper(0.25), 0.28, -0.1), (36.74, whoosh(0.4), 0.26, 0.15), (37.78, pop(780), 0.3, 0.1),
    # 38.4-42.1: 1987 peak
    (38.52, pop(880), 0.36, 0.0), (39.80, riser(0.9), 0.34, 0.0), (40.36, tick(), 0.36, -0.1), (40.86, tick(), 0.36, 0.1),
    (41.38, thunk(94), 0.42, 0.0), (41.72, sparkle(0.8), 0.3, 0.1),
    # 42.1-45.6: purge
    (42.54, pop(420, 0.16), 0.3, 0.0), (43.74, tick(), 0.32, -0.1), (43.96, thunk(64, 0.5), 0.44, 0.0),
    (44.34, thunk(80, 0.45), 0.4, 0.05), (44.68, gong(56, 1.4), 0.34, -0.05),
    # 45.6-48.2: 1990s split
    (45.70, glitch(0.35), 0.34, -0.2), (46.62, glitch(0.3), 0.34, 0.2), (47.28, thunk(100, 0.3), 0.36, 0.0),
    # 48.2-51.8: repeal
    (49.56, thunk(88, 0.4), 0.44, 0.0), (49.70, sparkle(0.8), 0.3, 0.1), (50.32, paper(0.3), 0.3, -0.1), (51.06, pop(760), 0.28, 0.1),
    # 51.8-53.1: peace talks fail
    (51.86, tick(), 0.32, 0.0), (52.34, buzz(150, 0.45), 0.4, 0.0),
    # 53.1-58.3: 2017 Duterte / terrorist designation
    (53.22, pop(700), 0.3, -0.05), (54.48, thunk(90, 0.4), 0.36, 0.1), (55.34, paper(0.25), 0.3, 0.0),
    (55.86, thunk(74, 0.5), 0.44, 0.05), (57.52, gong(60, 1.5), 0.38, 0.0),
    # 58.3-61.5: Sison dies in exile
    (58.78, bell(freq(74), 1.6), 0.3, 0.0), (60.20, bell(freq(69), 1.6), 0.26, 0.1),
    # 61.5-66.7: 2025 government estimate
    (61.48, whoosh(0.5), 0.28, 0.0), (62.16, tick(), 0.3, -0.1), (63.42, tick(), 0.32, 0.1),
    (63.90, pop(600, 0.16), 0.34, 0.0), (64.34, thunk(72, 0.5), 0.42, 0.0),
    # 66.7-70: CPP rejects / admits setbacks
    (66.68, pop(740), 0.3, -0.1), (67.08, thunk(82, 0.45), 0.42, 0.05), (68.32, buzz(140, 0.35), 0.3, 0.15),
    (68.70, thunk(96), 0.34, -0.15), (69.30, pop(660), 0.26, 0.1),
    # 70-75.3: finale
    (70.02, marimba(freq(81), 0.5, 0.9), 0.34, -0.15), (70.66, marimba(freq(86), 0.5, 0.9), 0.34, 0.0),
    (70.92, riser(0.7), 0.3, 0.0), (72.14, bell(freq(84), 1.2), 0.28, 0.15), (73.38, riser(0.8), 0.34, 0.0),
    (73.92, sparkle(1.1), 0.4, 0.0), (74.38, sparkle(0.9), 0.3, 0.2),
]
for tt, sig, g, p in SFX:
    add(sig, tt, g, p)

# a few scattered foley ticks for life (not constant, never on top of VO transients)
for i in range(20):
    tt = 2.0 + i * 3.7 + rng.uniform(-0.2, 0.2)
    if tt < 74.0:
        add(pop(520 + (i * 71) % 480, 0.07), tt, 0.07 + 0.04 * rng.random(), rng.uniform(-0.35, 0.35))

# gentle end fade
t = np.arange(N) / SR
fade = np.clip((DUR - t) / 1.1, 0, 1) * np.clip(t / 0.08, 0, 1)
L *= fade; R *= fade
mix = np.stack([L, R])
mix = mix / (np.max(np.abs(mix)) + 1e-9) * 1.35
mix = np.tanh(mix) * 0.9
out = np.int16(np.clip(mix.T, -1, 1) * 32767)
w = wave.open('bed.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes(out.tobytes()); w.close()
print('bed ok', out.shape)
