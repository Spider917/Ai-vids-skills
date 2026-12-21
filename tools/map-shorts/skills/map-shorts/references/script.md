# Script formula (map-fact Shorts that hold viewers)

## 3 golden rules (never break)
1. **Hook in the first 2 seconds.** First sentence <= 8 words: a bold claim or a shocking question
   ("This map has been lying to you." / "Dig straight down. Where do you end up?").
   The very first frame is a BRIGHT colourful map with a `stamp` + flashing countries on word 1 (`intro: 0`).
   A dark globe opening lost ~48% of viewers in the first seconds in testing.
2. **Under 45 seconds.** 90-105 words. After `voice.py`, speech must end by 41 s (video = speech + ~1.8 s).
   Too long -> cut words and record again. Never push the voice faster than +25%.
3. **One video every day** (consistency beats perfection; 1-3 a day).

## Shapes that work
- **Countdown 5 -> 1** (or 4 -> 1): hook + "and number one will surprise you" tease, each item =
  place name + ONE hard number + one context line, end on a funny punchline.
- **Myth-buster**: "X is NOT the biggest / longest ..." -> reveal step by step -> twist.
- **What if / dig-through / true size**: one strong visual idea (drag a state onto Europe, dig through
  the Earth, overlay islands on countries) carried to a punchline.
- **Why ___?** (60-80 s formats from bigger channels): only if it fits under 45 s; else split into Part 1/2.

## Writing rules
- Short spoken sentences, US English, no filler, a new fact every sentence.
- Every item needs a number you can SHOW (km, x times bigger, people, years).
- Name places exactly as you will show them (the event `at` words must be spoken words).
- End with a punchline or twist, NOT "subscribe" / "like" (CTAs drop retention). A question in the
  pinned comment instead ("Which country should be next?").
- Original words only. Never copy a competitor's script; the topic is fair game, the sentences are not.
- Facts: every number from a real source (Wikipedia, CIA World Factbook, national statistics) or measured
  with `geofacts.py`; write them in `research/<id>/FACTS.md` with the URL. Use "about" for rounded numbers.

## Example (93 words, 34.6 s with the default voice)
"Dig straight down. Where do you end up? Almost nobody guesses right. Start in America, and dig straight
through the planet. You come out in the middle of the Indian Ocean. You would drown. Now try China. Dig
down, and you surface right next to Argentina. In Hawaii? You pop out in Botswana, deep in Africa. And the
wildest one. Dig down in Spain, and you arrive in New Zealand, the only place where big land faces big
land. The truth? Dig almost anywhere, and you just hit water. Earth is mostly ocean."
