# Voice

## FREE (default, no key, no account): Microsoft Edge neural voices via `edge-tts`
Best for map Shorts (fast, punchy, clear):

| voice | sound | tip |
|---|---|---|
| **en-US-ChristopherNeural** | deep, confident US male | **default and best all-round**, rate `+18%` |
| en-US-AndrewMultilingualNeural | warm, most human US male | rate `+12%` to `+15%` |
| en-US-BrianMultilingualNeural | young, upbeat US male | funny / what-if scripts, `+15%` |
| en-US-GuyNeural | classic news-style male | `+15%` |
| en-US-AvaMultilingualNeural | bright natural US female | `+12%` |
| en-US-EmmaMultilingualNeural | friendly clear US female | `+12%` |
| en-GB-RyanNeural | British documentary male | `+10%` |

- Set it once in `channel.json`: `"voice": {"engine": "edge", "voice": "en-US-ChristopherNeural", "rate": "+18%"}`
- Try a voice: `python "<ENGINE>/voice.py" specs/<id>.json --voice en-US-AndrewMultilingualNeural --rate +15%`
- List: `python "<ENGINE>/voice.py" --list`
- Needs internet. Word timings come back with the audio, so captions and events stay in sync.
- If a number is read wrongly, write it out in the narration ("one point three" / "twelve hundred").

## PAID (optional): ElevenLabs, only with the user's OWN key
`channel.json`: `"voice": {"engine": "elevenlabs", "voice_id": "<their voice id>", "speed": 1.1}` and the
key in the environment variable `ELEVENLABS_API_KEY` (never write keys into specs, chat or logs).
If the key is missing or out of credits, `voice.py` falls back to the free voice automatically.
