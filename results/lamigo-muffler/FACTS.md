# FACTS — The Lamigo Muffler: why a jeepney pops

**Format:** Machine Skill engineering explainer (16:9 film + 9:16 Shorts cut + interactive 3D page). Every factual claim in the narration, on-screen text and upload pack is sourced below. Where a number is estimated, simplified or representative, it is labelled in the film/page and repeated here. Sources are also repeated in `upload/description.txt` and `upload/pinned_comment.txt`.

**Disclaimer:** Independent educational explainer. Not affiliated with or endorsed by Lamigo Muffler Shop or Isuzu. The 3D jeepney, engine and muffler are a representative model, not a certified acoustic simulation, CFD or FEA study.

## 1. The engine — Isuzu 4BC2

- **Configuration:** 3.3 L (3,268 cc) inline 4-cylinder, four-stroke, water-cooled, naturally aspirated diesel; OHV, 2 valves per cylinder (8 total).
- **Bore × stroke:** 102 mm × 100 mm. Displacement check: `π/4 × 10.2² × 10.0 × 4 = 3,267.8 cm³ ≈ 3.268 L`.
- **Power / torque:** rated **88–90 PS (65–66 kW) at 3,500 rpm**; **200 Nm at 2,000 rpm**.
- **Compression ratio:** **17.0:1–17.5:1** depending on source/version (the film's solver uses 17.5:1).
- **Firing order:** **1-3-4-2**.
- **Idle:** **750–850 rpm** (the film's slider and starting point use **750 rpm**).
- **Fuel system:** mechanical inline injection pump, direct injection into the piston bowl; **no spark plugs** — compression ignition.
- **Caveat:** some web spec pages copy different displacement/rating figures for the 4BC2 (e.g. 3,318 cc or 86 hp at 3,200 rpm). The geometry above (102 × 100 mm × 4 cylinders) and the Isuzu B-engine references agree on **3,268 cc** and **~88–90 PS / 200 Nm**. The film uses the commonly cited figures and shows the calculation.

**Sources**
- Isuzu 4BC2 technical data (3,268 cc, 102 × 100 mm, 88.7 hp @ 3,500 rpm, 200 Nm @ 2,000 rpm, firing order 1-3-4-2, idle 750–850 rpm, CR 17.0–17.5:1): https://tractorgearbox.com/isuzu_4bc2_engine_specs.html
- Wikipedia, *List of Isuzu engines* (Isuzu B engine; 4BC2 3.3 L, direct injection, 90 PS @ 3,500 rpm, 200 Nm @ 2,000 rpm): https://en.wikipedia.org/wiki/List_of_Isuzu_engines
- National Truck Wreckers, Isuzu 4BC2 torque specification (KT26/TLD57/NKR57/NPR57, 3,268 cc, 102 × 100 mm, firing order 1-3-4-2): https://www.nationaltruckspares.com.au/store/torque-specification/isuzu-torque-specification/torque-specification-isuzu-4bc2-tq/
- Isuzu 4BC2 parts reference (3,268 cm³, 102 × 100 mm, naturally aspirated): https://isuzu-czesci.pl/en/isuzu-4bc2-engine-parts/

## 2. Jeepney context and dimensions

- The **Isuzu 4BC2** is one of the surplus/reconditioned Japanese diesel engines commonly fitted to larger conventional Philippine jeepneys from the 1990s onward. Blacksmith Institute & Clean Air Asia list it (3.3 L, 74 kW in their table) alongside the 4BA1/4BE1; UP NCTS notes most jeepney makers used surplus or overhauled 4BC2 engines, especially in larger units.
- **Model dimensions:** the 3D jeepney is a stylised representative vehicle, about **5.6 m long × 1.8 m wide × 2.1 m high** with a ~3.2 m wheelbase. Conventional jeepney dimensions vary by builder: UP NCTS recommended **6.75–7.1 m length × 1.85 m width × 2.1 m height** for 22–26 seaters; the Foton F-Jeep (modern PUV) is **5.65 m × 1.828 m × 2.615 m**. The film's ~5.6 m model sits at the compact end of the conventional range and is not a measurement of a specific unit.

**Sources**
- Blacksmith Institute & Clean Air Asia Center (2016), *Alternative Technologies for the Philippine Utility Jeepney: A Cost-Benefit Study* (Isuzu 4BC2 common in larger jeepneys; Table 2 lists Isuzu 4BC-2 3.3 L, 74 kW; text notes larger units mostly powered by 4BC2): https://cleanairasia.org/sites/default/files/2021-05/10.%20Alternative%20Technologies%20for%20the%20Philippines%20Utility%20Jeepney%20-%20A%20Cost-Benefit%20Study.pdf
- Bacero & Vergel, *Assessment of Jeepney's Components, Systems and Separate Technical Units for the Development of Standards* (UP NCTS; 4BC2 surplus/reconditioned engines; jeepney dimensions): https://ncts.upd.edu.ph/tssp/wp-content/uploads/2018/08/Bacero09.pdf
- Power Wheels Magazine, Foton F-Jeep dimensions (5,650 × 1,828 × 2,615 mm): https://powerwheelsmagazine.com.ph/para-sa-pinas-foton-introduces-all-new-jeepney-for-puv-modernization-program/

## 3. How the muffler works — reactive chambers and the lamigo lagapak

- **Reactive (reflective) mufflers** reduce exhaust noise by forcing pressure pulses through area changes, expansion chambers, baffles and offset ports. Reflected waves interfere destructively with incoming waves; the gas expands, turns and loses energy at each wall. Reactive designs work well at low frequencies; they trade some backpressure for noise control.
- **Absorptive (dissipative) mufflers** use fibrous packing (e.g. fibreglass) to convert sound energy to heat, mainly at higher frequencies. A reactive chambered muffler **without fibreglass packing** keeps the sharp, crackling higher-frequency transient — the "crack" that survives in the film's model.
- **Film's representative Lamigo 4-divider:** a 0.76 m × 0.24 m cylindrical can containing **four steel baffle plates / five chambers** with alternating top and bottom offset ports and **no packing**. This is a representative geometry built to illustrate the principle; the brand's exact internal dimensions and baffle spacing are not published and vary by shop build.
- **Lamigo product context:** Lamigo Muffler Shop is a Philippine aftermarket jeepney muffler shop/brand (public listing at 271 Bucal, Sampaloc 2, Dasmariñas, Cavite). Public shop posts advertise **3-, 4-, 5- and 7-divider** versions and market a "lagapak" sound; the film models the **4-divider**. "Lagapak" is a Filipino sound-word for a loud crack/pop.
- **Legal/tuning caveat:** modifying a vehicle's exhaust can affect backpressure, emissions and noise compliance. The film is an explanation of the principle, not advice to modify a vehicle.

**Sources**
- Acoustical Society of America, *How does a muffler work?* (reactive vs dissipative mufflers, baffles, chambers, fibrous packing, backpressure): https://acoustics.org/pressroom/httpdocs/161st/Rong.html
- Potente, *General Design Principles for an Automotive Muffler* (AAS2005; expansion chambers, offset tubes, reactive vs absorptive, no packing = no high-frequency absorption): https://acoustics.asn.au/conference_proceedings/AAS2005/papers/34.pdf
- Walker Exhaust, *Inside A Muffler, Helmholtz Resonators & Sound Baffles*: https://www.walkerexhaust.com/support/tech-tips/containing-sound.html
- Burns Stainless, *Muffler Technology Part 2* (reactive vs absorptive, chambered mufflers): https://burnsstainless.com/blogs/articles-1/muffler-technology-part-2
- Lamigo Muffler Shop public listing (Dasmariñas, Cavite; 3/4/5/7-divider sales posts and "lagapak" wording): https://www.autos1000.com/PH/Dasmari%C3%B1as/280685882869968/Lamigo-muffler-shop
- Lamigo Muffler Carmona Branch listing (5-divider and other sales posts): https://www.autos1000.com/PH/Carmona/180933155105176/Lamigo-Muffler-Carmona-Branch

## 4. Solver numbers (live in the interactive page)

These are engineering-style estimates computed in the page at each tick; the film renders the same values.

- **Displacement:** `Vd = π/4 × 0.102² × 0.100 × 4 = 3.268 L`.
- **Firing frequency (4-stroke, 4 cylinders):** `f = rpm / 120 × 4 = rpm / 30`.
  - 750 rpm → **25 Hz**; 2,200 rpm → **73.3 Hz**; 3,500 rpm → **116.7 Hz**.
- **Exhaust volume flow:** `Q_amb = Vd × rpm/120 × η_v`, with assumed volumetric efficiency `η_v = 0.80`.
- **Mass flow:** `ṁ = ρ_air × Q_amb`, `ρ_air = 1.204 kg/m³`.
- **Exhaust temperature model:** `T = 573 + 200 × (rpm − 750) / 2750 K` → 573 K (~300 °C) at idle, 773 K (~500 °C) at 3,500 rpm. This is an illustrative linear model, not a measured exhaust-temperature map.
- **Hot-gas density and pipe velocity:** `ρ_hot = P / (R T)` with `P = 101,325 Pa`, `R = 287 J/kg·K`; `Q_hot = ṁ / ρ_hot`; 2-inch pipe `A = π/4 × 0.0508² m²`; `v = Q_hot / A`.
- **Operating points quoted in the README/film:** idle 25 Hz, 15.8 m/s, 32 L/s hot gas, 573 K; at 2,200 rpm 73.3 Hz, 54.7 m/s, 111 L/s, 678 K (~405 °C).
- **Afterfire energy model:** `E = m_fuel × 0.25 × 42.6 MJ/kg × f × 0.09 s`, with `m_fuel` scaling linearly from 7.4 mg/injection at 750 rpm to 26 mg/injection at 3,500 rpm; 25% of fuel assumed unburnt; diesel lower heating value 42.6 MJ/kg; 0.09 s burst duration. At idle this gives ~0.18 kJ (177 J); at redline ~2.9 kJ.
- **Caveats:** the 0.80 volumetric efficiency, linear temperature and fuel-per-injection curves, 25% unburnt fraction and 0.09 s burst are modelling assumptions, not measurements from a specific 4BC2. Piston/crank motion is slowed ×0.075 for readability, while Hz, flow, gas speed and temperatures shown are the computed values. The model does not predict a sound-pressure level in dB and is not CFD/FEA or a certified acoustic simulation.

## 5. Afterfire

- An **afterfire** is combustion of unburnt fuel in the exhaust system, rather than inside the cylinder. It occurs when excess/unburnt fuel reaches a hot exhaust (or meets oxygen there) and ignites, producing a sharp pop or bang and sometimes a flame from the tailpipe. A true **backfire** is combustion back through the intake; the two are often confused in casual usage.
- The film's "Lift off" control triggers a modelled afterfire burst on a mechanical, direct-injection diesel. In real engines, over-fuelling, sudden lift-off, injection timing or a faulty injector/air system can leave unburnt fuel in a hot exhaust; the exact behaviour depends on the engine's tune and condition. The model is illustrative and is not a prediction of a specific 4BC2's tune.

**Sources**
- Wikipedia, *Back-fire* (afterfire/backfire definitions, unburnt fuel in hot exhaust, visible flame, running rich): https://en.wikipedia.org/wiki/Back-fire
- Cars Simplified, *Backfire & Afterfire* (afterfire = hot unburned fuel igniting in the exhaust; true backfire occurs in the intake): https://carssimplified.com/backfire-afterfire.php
- RevZilla, *Decel pop and backfiring: What it means for your motorcycle*: https://www.revzilla.com/common-tread/decel-pop-vs-backfires-whats-the-difference-and-does-it-matter
- CarThrottle, *What Causes Flames In A Car's Exhaust?*: https://www.carthrottle.com/news/what-causes-flames-cars-exhaust

## 6. Philippine LTO 99 dB exhaust-noise threshold

- Philippine LTO guidance and coverage cite **99 dB** as the maximum allowable exhaust/muffler noise level, measured with a sound-level meter **0.5 m behind the exhaust outlet, at 45° to the outlet centreline and parallel to the ground, at 2,000–2,500 rpm** (LTO Memorandum Circular No. 2020-2240; restated in 2026 LTO memoranda on aftermarket mufflers). The 2026 memos (e.g. MVL-2026-188 / MVL-2026-5050) were widely reported in the context of **motorcycle** aftermarket mufflers; the 99 dB ceiling and measurement method are the same threshold cited for the LTO/PMVIC exhaust-noise test.
- **Compliance is broader than a single dB reading:** LTO also requires DTI Philippine Standard (PS) mark or Import Commodity Clearance (ICC) for aftermarket parts, no open-pipe exhaust, and compliance with modification rules and local ordinances. A passing dB test does not by itself certify an aftermarket muffler as legal.
- The film's end card states the **99 dB threshold** as context; it is **not** a measured sound reading of the modelled jeepney and does not claim that a real Lamigo-equipped jeepney passes or fails the test. The film encourages understanding the acoustic trade-off, not illegal modification.

**Sources**
- Zigwheels Philippines, *Here's how to determine if a muffler is legal or not* (LTO: noise must not exceed 99 dB, measured at 2,000–2,500 rpm, 0.5 m behind outlet at 45°; PS/ICC): https://www.zigwheels.ph/car-news/heres-how-to-determine-if-a-muffler-is-legal-or-not
- Philstar / The Freeman, *LTO clarifies rules on use of modified mufflers* (LTO MC 2020-2240; 99 dB limit; PMVIC sound testing): https://www.philstar.com/the-freeman/cebu-news/2026/03/06/2512447/lto-clarifies-rules-use-modified-mufflers
- MotoPinas, *LTO: Aftermarket mufflers completely legal up to 99 dB* (LTO Memorandum MVL-2026-188; motorcycle context; 99 dB and no open pipe): https://www.motopinas.com/motorcycle-news/lto-aftermarket-mufflers-completely-legal-up-to-99-db.html
- Cebu Daily News / Inquirer, *LTO says passing decibel tests do not legalize modified mufflers*: https://cebudailynews.inquirer.net/702804/lto-says-passing-decibel-tests-do-not-legalize-modified-mufflers
- Republic Act No. 4136, Land Transportation and Traffic Code (Section 34, unnecessary/excessive noise; muffler requirements): https://lawphil.net/statutes/repacts/ra1964/ra_4136_1964.html
- LTO Memorandum Circular No. 2020-2240, Inspection Standards & IRR (resource page with copy of the memorandum): https://petcoa.org/resources/lto-mc-no-2020-2240-inspection-standards-irr/

## 7. Media credits

- **Voice:** edge-tts `en-PH-JamesNeural` (per-line narration in `audio_lines/`; mixed into `audio/mix.wav`).
- **Music:** "Bit Bit Loop" by Kevin MacLeod, released on FreePD (public domain / CC0).
- **SFX:** diesel engine bed and afterfire pops synthesized in code in `scripts/audio_build.py` (NumPy; no third-party samples).
- **3D/code/design:** Machine Skill by AirsupHQ (MIT) — page runtime, cutaway/flow/editorial system, film format and lab kit. The jeepney, Isuzu 4BC2 and representative Lamigo 4-divider are modelled in `lamigo-muffler.html`.
- **Fonts:** Instrument Serif, Inter, JetBrains Mono via Google Fonts (SIL Open Font License 1.1).
- **Rendering:** Playwright headless Chromium and FFmpeg; Node.js; Python/NumPy.
