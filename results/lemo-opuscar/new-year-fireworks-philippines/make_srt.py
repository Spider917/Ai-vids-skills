import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
tl_name = sys.argv[1] if len(sys.argv) > 1 else "timeline.json"
out_name = sys.argv[2] if len(sys.argv) > 2 else "subtitles_en.srt"
tl = json.load(open(os.path.join(HERE, tl_name), encoding="utf-8"))
def ts(t):
    h=int(t//3600); t-=h*3600; m=int(t//60); t-=m*60; s=int(t); ms=int(round((t-s)*1000))
    if ms==1000: s+=1; ms=0
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"
out=os.path.join(HERE,out_name)
with open(out,"w",encoding="utf-8") as f:
    for i,L in enumerate(tl["lines"],1):
        f.write(f"{i}\n{ts(max(0,L['start']-0.05))} --> {ts(L['cap_end'])}\n{L['text']}\n\n")
print("srt ->", out)
