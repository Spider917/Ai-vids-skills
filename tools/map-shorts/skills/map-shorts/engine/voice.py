"""Narration + word timings for a map spec.
usage: python voice.py <spec.json> [--voice en-US-ChristopherNeural] [--rate +18%] [--list]

FREE (default): Microsoft Edge neural voices via edge-tts. No key, no account.
PAID (optional): if channel.json has "voice": {"engine": "elevenlabs", "voice_id": "..."} AND the
environment variable ELEVENLABS_API_KEY is set, ElevenLabs is used instead.

Writes <WORKSPACE>/work/<id>/voice.mp3 + words.json and prints the word timeline + speech end.
Voice choice order: --voice flag > spec "voice" > channel.json voice > default.
"""
import asyncio
import base64
import json
import os
import re
import sys
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as R  # noqa: E402  (for WS)

DEFAULT_VOICE = "en-US-ChristopherNeural"
DEFAULT_RATE = "+18%"
GOOD_VOICES = [  # tested for fast, punchy geography Shorts
    ("en-US-ChristopherNeural", "deep, confident US male - best all-round (default)"),
    ("en-US-AndrewMultilingualNeural", "warm, natural US male - most human-sounding"),
    ("en-US-BrianMultilingualNeural", "young, upbeat US male - good for funny scripts"),
    ("en-US-GuyNeural", "classic US news-style male"),
    ("en-US-AvaMultilingualNeural", "bright, natural US female"),
    ("en-US-EmmaMultilingualNeural", "friendly, clear US female"),
    ("en-GB-RyanNeural", "British male, documentary feel"),
]


def channel():
    p = os.path.join(R.WS, "channel.json")
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}


def split_tokens(words):
    """edge-tts sometimes returns 'kilometers of beach,' as ONE word boundary: split it so every
    spoken word can be an event trigger."""
    out = []
    for w in words:
        parts = w["w"].split()
        if len(parts) <= 1:
            out.append(w)
            continue
        lens = [len(p) for p in parts]
        tot = sum(lens) or 1
        t = w["t"]
        for p, ln in zip(parts, lens):
            d = w["d"] * ln / tot
            out.append({"t": round(t, 3), "d": round(d, 3), "w": p})
            t += d
    return out


async def edge(text, voice, rate, work):
    import edge_tts
    com = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")
    words, audio = [], bytearray()
    async for ch in com.stream():
        if ch["type"] == "audio":
            audio += ch["data"]
        elif ch["type"] == "WordBoundary":
            words.append({"t": ch["offset"] / 1e7, "d": ch["duration"] / 1e7, "w": ch["text"]})
    open(os.path.join(work, "voice.mp3"), "wb").write(audio)
    return words


def eleven(text, voice_id, speed, work):
    key = os.environ["ELEVENLABS_API_KEY"]
    body = {"text": text, "model_id": "eleven_multilingual_v2",
            "voice_settings": {"stability": 0.38, "similarity_boost": 0.8, "style": 0.35,
                               "use_speaker_boost": True, "speed": speed}}
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_192",
        data=json.dumps(body).encode(), headers={"xi-api-key": key, "Content-Type": "application/json"})
    r = json.loads(urllib.request.urlopen(req, timeout=180).read())
    open(os.path.join(work, "voice.mp3"), "wb").write(base64.b64decode(r["audio_base64"]))
    al = r["alignment"]
    words, cur, t0, last = [], "", None, 0
    for c, a, b in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if c.isspace():
            if cur:
                words.append({"t": t0, "d": last - t0, "w": cur})
                cur = ""
            continue
        if not cur:
            t0 = a
        cur += c
        last = b
    if cur:
        words.append({"t": t0, "d": last - t0, "w": cur})
    return words


def main():
    if "--list" in sys.argv:
        for v, d in GOOD_VOICES:
            print(f"{v:34s} {d}")
        return
    spec = json.load(open(sys.argv[1], encoding="utf-8"))
    ch = channel().get("voice", {})
    sv = spec.get("voice") if isinstance(spec.get("voice"), dict) else {}
    cfg = {**ch, **sv}
    work = os.path.join(R.WS, "work", spec["id"])
    os.makedirs(work, exist_ok=True)
    text = re.sub(r"\s+", " ", spec["narration"]).strip()

    use_eleven = cfg.get("engine") == "elevenlabs" and cfg.get("voice_id") and os.environ.get("ELEVENLABS_API_KEY")
    words = None
    if use_eleven and "--voice" not in sys.argv:
        try:
            words = eleven(text, cfg["voice_id"], float(cfg.get("speed", 1.1)), work)
            used = f"ElevenLabs {cfg['voice_id']}"
        except Exception as e:  # quota / key problems -> free voice
            print(f"[warn] ElevenLabs failed ({e}); using the free Edge voice instead")
    if words is None:
        voice = sys.argv[sys.argv.index("--voice") + 1] if "--voice" in sys.argv else \
            spec.get("edge_voice") or cfg.get("voice") or DEFAULT_VOICE
        rate = sys.argv[sys.argv.index("--rate") + 1] if "--rate" in sys.argv else \
            spec.get("edge_rate") or cfg.get("rate") or DEFAULT_RATE
        words = asyncio.run(edge(text, voice, rate, work))
        used = f"Edge {voice} rate {rate}"
    words = split_tokens(words)
    json.dump(words, open(os.path.join(work, "words.json"), "w", encoding="utf-8"), indent=0)
    end = words[-1]["t"] + words[-1]["d"]
    print(f"{len(words)} words, speech end {end:.2f}s  ({used})")
    if end > 41:
        print(f"[TOO LONG] speech ends at {end:.1f}s - cut words until it is <= 41 s (video must stay under 45 s)")
    print(" ".join(f"{w['w']}@{w['t']:.1f}" for w in words))


if __name__ == "__main__":
    main()
