# Light playful score + SFX for the Ricks-style time-travel short (synthesized in code; no samples).
import numpy as np, wave, os, sys
SR=48000; DUR=65.3; N=int(SR*DUR)
L=np.zeros(N); R=np.zeros(N); rng=np.random.default_rng(1972)
def add(sig,t0,gain=1.0,pan=0.0):
    i=int(round(t0*SR))
    if i<0: sig=sig[-i:]; i=0
    if i>=N or len(sig)==0: return
    sig=sig[:N-i]*gain
    l=np.cos((pan+1)*np.pi/4); r=np.sin((pan+1)*np.pi/4)
    L[i:i+len(sig)]+=sig*l*1.414; R[i:i+len(sig)]+=sig*r*1.414
def env(n,a=0.003,d=0.2,curve=1.0):
    t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)**curve
def pluck(f,dur=0.5,bright=0.5,vel=1.0):
    n=int(dur*SR); t=np.arange(n)/SR
    s=np.sin(2*np.pi*f*t)*np.exp(-t*7)+bright*0.45*np.sin(2*np.pi*f*2*t)*np.exp(-t*12)+bright*0.25*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*20)
    s*=np.minimum(1,t/0.004)
    return (s*vel).astype(np.float32)
def uke(freqs,dur=0.55,vel=0.8):
    n=int(dur*SR); out=np.zeros(n,dtype=np.float32)
    for k,f in enumerate(freqs):
        p=pluck(f,dur,0.7,vel*(0.85 if k else 1.0)); off=int(k*0.012*SR)
        out[off:]+=p[:n-off]
    return out
def bass(f,dur=0.4):
    n=int(dur*SR); t=np.arange(n)/SR; ph=2*np.pi*f*t
    s=np.sin(ph)+0.25*np.sin(2*ph)
    return (s*np.minimum(1,t/0.01)*np.exp(-t/(dur*0.55))).astype(np.float32)
def glock(f,dur=1.1):
    n=int(dur*SR); t=np.arange(n)/SR
    s=np.sin(2*np.pi*f*t)*np.exp(-t*3.2)+0.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*7)+0.18*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*12)
    return (s*np.minimum(1,t/0.002)).astype(np.float32)
def shaker(dur=0.11):
    n=int(dur*SR); t=np.arange(n)/SR
    x=rng.standard_normal(n); x=np.convolve(x,np.ones(4)/4,'same')
    return (x*np.exp(-t*45)*np.sin(np.pi*np.minimum(1,t/dur))*0.35).astype(np.float32)
def kick(dur=0.28):
    n=int(dur*SR); t=np.arange(n)/SR; f=52+70*np.exp(-t*35)
    return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*13)).astype(np.float32)
def snare(dur=0.18):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    return (np.convolve(x,[1,-0.7],'same')*np.exp(-t*30)*0.45).astype(np.float32)
def clampf(x): return np.clip(x,-1,1)
# chords (Hz) C Am F G
CH={'C':[130.81,164.81,196.0,261.63],'Am':[110.0,130.81,164.81,220.0],'F':[87.31,110.0,130.81,174.61],'G':[98.0,123.47,146.83,196.0]}
MEL={'C':[261.63,0,329.63,392.0,523.25,392.0,329.63,0],'Am':[440.0,0,523.25,440.0,392.0,0,329.63,293.66],'F':[349.23,392.0,440.0,0,523.25,0,440.0,349.23],'G':[392.0,0,349.23,0,293.66,349.23,392.0,0]}
BPM=112; beat=60/BPM; bar=beat*4
prog=['C','Am','F','G']
# sections: gentle intro 0-2.2, main 2.2-44.5, mystery 44.5-47.3, main 47.3-57.5, upbeat end 57.5-65.3
t0=0.0; b=0
while t0<DUR-0.2:
    ch=prog[b%4]
    section='main'
    if t0<2.2: section='intro'
    elif 44.55<=t0<47.3: section='mystery'
    elif 47.3<=t0<57.55: section='main2'
    elif t0>=57.55: section='end'
    uke_vel=0.45 if section=='intro' else 0.7
    if section=='mystery':
        # sparse mysterious plucks / low pulse
        add(pluck(CH[ch][0]*2,0.7,0.3,0.35),t0,0.5,-0.2); add(pluck(CH[ch][2]*2,0.6,0.3,0.28),t0+beat*2,0.45,0.25)
        add(bass(CH[ch][0]/2,0.7),t0,0.35); add(bass(CH[ch][0]/2,0.7),t0+beat*2,0.28)
    else:
        # ukulele strum on beats 1 & 3 (lighter)
        for k,off in enumerate([0,2]):
            add(uke([f*2 for f in CH[ch]],0.5,uke_vel),t0+off*beat,0.38, -0.25 if k==0 else 0.25)
        for k in range(4):
            add(shaker(),t0+k*beat,0.25 if k%2 else 0.16,0.35 if k%2 else -0.25)
            if k in (0,2): add(kick(),t0+k*beat,0.35 if section!='intro' else 0.2)
            if k in (1,3) and section!='intro': add(snare(),t0+k*beat,0.22,0.15)
            add(bass(CH[ch][0]/2,0.42),t0+k*beat,0.32 if section!='intro' else 0.22)
        if section!='intro':
            for k,m in enumerate(MEL[ch]):
                if m and (k%2==0 or section=='end'):
                    add(glock(m if section=='end' else m*0.5,0.7),t0+k*beat/2,0.16, pan=0.25 if k%2 else -0.25)
        if section=='end':
            add(uke([f*4 for f in CH[ch]],0.4,0.55),t0+beat*3.5,0.25,0.1)
    t0+=bar; b+=1
# SFX helpers
def whoosh(dur=0.35):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    # sweeping band via simple fft multiply chunks? do short filtered noise bursts
    y=np.convolve(x,np.ones(max(2,int(0.015*SR)))/max(2,int(0.015*SR)),'same')
    return (y*np.sin(np.pi*t/dur)**2*0.8).astype(np.float32)
def pop(f=800,dur=0.1):
    n=int(dur*SR); t=np.arange(n)/SR; fr=f*(1+1.4*np.exp(-t*55))
    return (np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*35)).astype(np.float32)
def ding(f=1200,dur=0.7):
    n=int(dur*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)*np.exp(-t*4)+0.4*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*7)).astype(np.float32)
def boing(f0=220,f1=520,dur=0.35):
    n=int(dur*SR); t=np.arange(n)/SR
    fr=f0+(f1-f0)*(1-np.exp(-t*14))+20*np.sin(2*np.pi*18*t)*np.exp(-t*6)
    return (np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*7)*0.7).astype(np.float32)
def thunk(f0=80,dur=0.35):
    n=int(dur*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*np.cumsum(f0+60*np.exp(-t*30))/SR)*np.exp(-t*11)).astype(np.float32)
def paper(dur=0.25):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    x=np.convolve(x,[1,0.5,-0.3],'same')
    return (x*np.sin(np.pi*t/dur)**2*0.4).astype(np.float32)
def static(dur=0.35):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    return (x*(0.4+0.3*np.sin(2*np.pi*50*t))*np.sin(np.pi*t/dur)**2*0.3).astype(np.float32)
def snip():
    n=int(0.08*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    return (np.convolve(x,[1,-0.9],'same')*np.exp(-t*80)*0.8).astype(np.float32)
def sparkle():
    out=np.zeros(int(0.8*SR),dtype=np.float32)
    for k,m in enumerate([1320,1661,1976,2637]):
        b=ding(m,0.5)*0.25; i=int(k*0.045*SR); out[i:i+len(b)]+=b[:len(out)-i]
    return out
def riser(dur=0.7):
    n=int(dur*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*np.cumsum(220+440*(t/dur)**2)/SR)*((t/dur)**2)*0.4).astype(np.float32)
def clank():
    n=int(0.4*SR); t=np.arange(n)/SR
    s=np.sin(2*np.pi*180*t)*np.exp(-t*14)+0.5*np.sin(2*np.pi*540*t)*np.exp(-t*20)+0.3*np.sin(2*np.pi*1180*t)*np.exp(-t*28)
    return (s*0.6).astype(np.float32)
# transition whooshes
for ct in [2.15,9.95,16.45,19.95,24.85,29.55,37.15,41.2,44.55,47.3,57.55]:
    add(whoosh(0.35),ct-0.22,0.5,-0.2)
# action SFX table (t, sound, gain, pan)
SFX=[
 (1.3,sparkle(),0.55,0),(2.48,ding(1175),0.45,0.1),(5.28,pop(700),0.5,0.1),(7.55,static(0.4),0.55,-0.2),
 (8.75,paper(0.35),0.6,0.25),(10.32,pop(900),0.5,0.1),(12.58,ding(880),0.5,0.2),(16.62,thunk(110),0.5,-0.2),
 (17.62,pop(1000),0.5,0),(20.46,sparkle(),0.5,0),(22.54,ding(1320),0.45,-0.2),(23.74,boing(260,600),0.45,0.2),
 (24.8,clank(),0.55,-0.2),(26.32,pop(760),0.45,0),(27.98,ding(880,0.9),0.45,0.2),(29.7,paper(0.3),0.45,-0.1),
 (31.14,pop(920),0.35,-0.2),(32.34,thunk(120),0.55,0.1),(34.1,whoosh(0.5),0.5,0.2),(35.5,riser(0.8),0.45,0.3),
 (37.5,paper(0.25),0.35,-0.2),(38.88,pop(600),0.35,0),(40.12,snip(),0.7,0.2),(40.3,snip(),0.55,0.2),
 (41.2,thunk(90),0.35,-0.1),(42.7,ding(1046),0.55,0.2),(44.58,boing(240,520,0.45),0.5,0),
 (45.62,pop(700),0.35,0),(48.26,ding(784),0.5,-0.2),(49.72,thunk(95),0.55,-0.1),(51.48,ding(988),0.5,0.2),
 (52.4,ding(1175),0.5,0.2),(54.26,whoosh(0.45),0.55,0),(56.72,pop(850),0.4,0),(58.0,ding(880),0.45,-0.2),
 (60.54,ding(988),0.45,0),(62.12,ding(1046),0.45,0.2),(64.28,pop(1000),0.55,0),(64.8,sparkle(),0.5,0),
]
# filler foley hits for ~8 per 10s (pops/clicks/shaker ticks at action beats)
for i in range(38):
    t=1.0+i*1.65+rng.uniform(-0.15,0.15)
    if t<64.5: SFX.append((t,pop(600+((i*97)%700)),0.18+0.1*rng.random(),rng.uniform(-0.4,0.4)))
for t,s,g,p in SFX: add(s,t,g,p)
# end fade
t=np.arange(N)/SR; mix_fade=np.clip((DUR-t)/1.0,0,1)
L*=mix_fade; R*=mix_fade
mix=np.stack([L,R]); mix=mix/(np.max(np.abs(mix))+1e-9)*1.45; mix=np.tanh(mix)*0.9
out=np.int16(np.clip(mix.T,-1,1)*32767)
w=wave.open('bed.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes()); w.close()
print('bed ok',out.shape)
