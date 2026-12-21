/* ════════════════════════════════════════════════════════════════════════
   PHISTORY STUDIO — data
   Skill definitions, the angle library and the topic bank used by the Ideas Lab.
   ════════════════════════════════════════════════════════════════════════ */

const DEFAULT_TOPIC = 'Why does Russia own a tiny piece of land between Poland and Lithuania?';
const DEFAULT_IDEAS = 'Weird borders, forgotten countries, and geography facts that sound fake but are true.';

const IDEA_EXAMPLES = [
  'Weird borders, forgotten countries, and geography facts that sound fake but are true.',
  'Cold War secrets, lost empires, and the treaties that still shape the map.',
  'Space storms, deep-sea creatures, and science that sounds like science fiction.',
  'Street food rivalries, forbidden dishes, and the spices that started wars.',
  'Forgotten currencies, island tax havens, and the cities that print their own money.',
];

const RANDOM_TOPICS = [
  'Why does Russia own a tiny piece of land between Poland and Lithuania?',
  'Which country has the most time zones?',
  'What if the Moon disappeared tomorrow?',
  'The true size of Africa compared with the world',
  'The island that is worth more than a country',
  'Why is Alaska part of the United States?',
  'The border that splits a town in half',
  'Which country prints another country\'s money?',
  'The war that ended in 40 minutes',
  'What if every border followed rivers?',
  'Why do these two countries share one island?',
  'The country that vanished from every map',
];

const STYLE_OPTIONS = [
  { id: 'art-deco', name: 'Art Deco', poster: 'assets/img/styles/art-deco-poster.webp' },
  { id: 'neon-tubes', name: 'Neon Tubes', poster: 'assets/img/styles/neon-tubes-poster.webp' },
  { id: 'watercolor', name: 'Watercolor Brush', poster: 'assets/img/styles/watercolor-poster.webp' },
  { id: 'swiss-motion', name: 'Swiss Motion Graphics', poster: 'assets/img/styles/swiss-motion-poster.webp' },
  { id: 'blueprint', name: 'Engineering Blueprint', poster: 'assets/img/styles/blueprint-poster.webp' },
  { id: 'satellite-briefing', name: 'Satellite Briefing', poster: 'assets/img/styles/satellite-briefing-poster.webp' },
];

const SKILLS = {
  'map-shorts': {
    id: 'map-shorts',
    name: 'Map Shorts Studio',
    shortName: 'Map Shorts',
    badge: 'READY',
    aspect: 'portrait',
    ratioLabel: '9:16',
    resolution: '1080 × 1920',
    baseRuntime: 42,
    runtimeByLength: { auto: 42, '30': 30, '45': 44 },
    lookup: [
      'assets/img/lookup-1.jpg',
      'assets/img/lookup-2.jpg',
      'assets/img/lookup-3.jpg',
      'assets/img/lookup-4.jpg',
    ],
    poster: 'assets/img/lookup-2.jpg',
    idleRatio: '9:16',
    stageCaption: 'Preview · sample imagery from the shelf',
    demoNote: 'Demo renderer — plays the finished Sabah clip as the final output.',
    idleNote: 'Preview image comes from the latest render on the shelf.',
    stages: [
      {
        name: 'Research & facts', sub: 'Sources + numbers checked', desc: 'Researching facts & sources',
        detail: 'Cross-checking every number against the record.', secs: 2.2, img: 1,
        caption: 'Looking up maps, borders and sources…', done: '2.2s',
      },
      {
        name: 'Hook-first script', sub: 'One number per beat', desc: 'Writing a hook-first script',
        detail: 'Opening with a hook under 8 words. No filler.', secs: 1.9, img: 2,
        caption: 'Drafting the hook, beat by beat…', done: '1.9s',
      },
      {
        name: 'Neural voiceover', sub: '{voice} · +18%', desc: 'Recording the voiceover',
        detail: 'Neural voice · {voice} · +18% pace.', secs: 2.3, img: 3,
        caption: 'Giving the script a voice…', done: '2.3s',
      },
      {
        name: 'Animate scenes', sub: 'Map, flags, captions', desc: 'Animating the map scenes',
        detail: 'Camera fly-ins, flags, labels and karaoke captions.', secs: 3.4, img: 0,
        caption: 'Animating borders, flags and labels…', done: '3.4s',
      },
      {
        name: 'Score & mix', sub: 'Music + sound effects', desc: 'Scoring & mixing the cut',
        detail: 'Ducking the score under every word of narration.', secs: 1.8, img: 2,
        caption: 'Adding score, whooshes and hits…', done: '1.8s',
      },
      {
        name: 'Render & QA', sub: '1080×1920 MP4', desc: 'Rendering & checking frames',
        detail: 'Encoding the MP4 and checking every event frame.', secs: 2.4, img: 3,
        caption: 'Encoding MP4 and checking frames…', done: '2.4s',
      },
    ],
  },

  'lemo-opuscar': {
    id: 'lemo-opuscar',
    name: 'Lemo Opuscar',
    shortName: 'Lemo Opuscar',
    badge: 'BETA',
    aspect: 'landscape',
    ratioLabel: '16:9',
    resolution: '1920 × 1080',
    baseRuntime: 48,
    runtimeByLength: { auto: 48, '30': 30, '45': 45 },
    lookup: STYLE_OPTIONS.map((style) => style.poster),
    poster: 'assets/img/styles/art-deco-poster.webp',
    idleRatio: '16:9',
    stageCaption: 'Preview · style stills from the Lemo-Opuscar library',
    demoNote: 'Demo preview — style still from the Lemo-Opuscar library.',
    idleNote: 'Style frames come from the Lemo-Opuscar gallery.',
    stages: [
      {
        name: 'Read the style brief', sub: 'Look, pace, palette', desc: 'Reading the style brief',
        detail: 'Locking the look, palette and camera grammar.', secs: 1.8, img: 0,
        caption: 'Mixing the palette and textures…', done: '1.8s',
      },
      {
        name: 'Write treatment', sub: 'Story in three acts', desc: 'Writing the treatment',
        detail: 'Finding the story only this style could tell.', secs: 2.2, img: 1,
        caption: 'Sketching the story in three acts…', done: '2.2s',
      },
      {
        name: 'Render style frames', sub: 'Real drawing code', desc: 'Rendering style frames',
        detail: 'Drawing key frames with the real style code.', secs: 3.0, img: 2,
        caption: 'Drawing frames in the chosen style…', done: '3.0s',
      },
      {
        name: 'Narrate & score', sub: 'Voice + original music', desc: 'Recording narration & score',
        detail: 'Laying the voiceover under an original score.', secs: 2.4, img: 3,
        caption: 'Recording voice and original score…', done: '2.4s',
      },
      {
        name: 'Animate film', sub: '24 fps · frame by frame', desc: 'Animating the film',
        detail: 'Rendering every frame at 24 fps, entirely in code.', secs: 2.6, img: 4,
        caption: 'Rendering frames at 24 fps…', done: '2.6s',
      },
      {
        name: 'Mix & final QA', sub: '1920×1080 film', desc: 'Mixing & checking the film',
        detail: 'Balancing the mix and checking every scene.', secs: 2.0, img: 5,
        caption: 'Mixing sound and checking scenes…', done: '2.0s',
      },
    ],
  },
};

const BRIEFS = {
  'map-shorts': {
    kicker: 'SKILL BRIEF · READY TO RENDER',
    title: 'Map Shorts Studio',
    desc: 'A complete faceless geography channel in one skill. It studies what is working, picks a fresh angle, checks every number against real sources, writes a hook-first script, records a free neural voice, animates the satellite map, adds code-made music and sound, then checks the frames and writes the upload pack.',
    meta: ['9:16 · 1080×1920', 'Under 45 seconds', 'No API key', 'Python 3.10+'],
    steps: [
      { name: 'Research & facts', desc: 'Every number gets a source link or a measurement from the bundled Natural Earth data.' },
      { name: 'Hook-first script', desc: '90–105 words, hook in 8 words or fewer, one number per beat, punchline ending, no CTA.' },
      { name: 'Neural voiceover', desc: 'Free Edge neural voice (default Christopher at +18%), or bring your own ElevenLabs key.' },
      { name: 'Animate the map', desc: 'Satellite fly-ins, waving flags, true-size drags, distance lines, stamps and karaoke captions.' },
      { name: 'Score & sound', desc: 'Code-made music bed plus whooshes, pops, booms and hits, mixed under the narration.' },
      { name: 'Render, check, package', desc: '1080×1920 MP4 checked frame by frame, plus title, description, tags and pinned comment.' },
    ],
    outputs: [
      'Final MP4: under 45 seconds, ready to post',
      'FACTS.md with a source link for every claim',
      'Upload pack: title, description, tags and pinned comment',
      'Editable spec so you can re-render any scene',
      'Topic logged in topics_done.json so it is never repeated',
    ],
    topics: ['Border disputes', 'True-size comparisons', 'Almost-landlocked countries', 'Distance facts', 'What-if geography', 'Forgotten nations'],
    command: '/map-shorts:make "your topic"',
    useLabel: 'Use Map Shorts Studio',
    styleStrip: false,
  },
  'lemo-opuscar': {
    kicker: 'SKILL BRIEF · BETA',
    title: 'Lemo Opuscar',
    desc: 'A library of 99 film styles for your coding agent. Pick a look, bring a story, and the agent directs, draws, scores and mixes the whole film in code — no stock footage and no video-generation model. Every style ships with a demo film, a STYLE.md and real drawing code to learn from.',
    meta: ['16:9 · 1920×1080', '24 fps', '99 styles', 'Code-drawn', 'Node 20+ · ffmpeg 7+'],
    steps: [
      { name: 'Read the style brief', desc: 'Lock the invariants: palette, type, texture, motion and camera grammar.' },
      { name: 'Write the treatment', desc: 'Three candidate structures, pick one, then commit before opening the demo.' },
      { name: 'Look test', desc: 'Render style frames with the real drawing code and check them against STYLE.md.' },
      { name: 'Voice & score', desc: 'Generate narration and an original score from free sample libraries.' },
      { name: 'Animate frame by frame', desc: 'Canvas, WebGL and procedural drawing rendered to 24 fps.' },
      { name: 'Mix, check, deliver', desc: 'Balance the mix, check every scene and hand over the finished film.' },
    ],
    outputs: [
      'Finished widescreen film at 1920×1080 / 24 fps',
      'Treatment and source code for every scene',
      'Original score, sound effects and mixed narration',
      'Editable style prompt you can reuse or make your own',
    ],
    topics: ['Brand stories', 'Explainers', 'Launches', 'History', 'Science', 'Music videos', 'Data stories'],
    command: 'Make a 45-second film in the Watercolor Brush style about …',
    useLabel: 'Use Lemo Opuscar',
    styleStrip: true,
  },
};

const ANGLE_LABELS = {
  auto: 'Auto',
  origin: 'Hidden origin',
  myth: 'Myth-buster',
  whatif: 'What if',
  countdown: 'Countdown',
  versus: 'Versus',
};

const CATEGORY_ORDER = ['borders', 'countries', 'geography', 'history', 'money', 'science', 'food', 'tech', 'animals', 'sport'];

const CATEGORY_KEYWORDS = {
  borders: ['border', 'borders', 'boundary', 'boundaries', 'frontier', 'exclave', 'exclaves', 'enclave', 'enclaves', 'split', 'line', 'lines', 'kaliningrad', 'sabah', 'borderline'],
  countries: ['country', 'countries', 'nation', 'nations', 'forgotten', 'vanished', 'disappeared', 'disappear', 'republic', 'kingdom', 'island', 'islands', 'map', 'maps', 'territory', 'state', 'states', 'alaska', 'russia'],
  geography: ['geography', 'geographic', 'river', 'rivers', 'mountain', 'mountains', 'ocean', 'oceans', 'sea', 'coast', 'coastline', 'desert', 'continent', 'continents', 'capital', 'capitals', 'city', 'cities', 'population', 'size', 'landlocked', 'time zone', 'time zones', 'africa', 'latitude', 'equator', 'volcano', 'lake', 'lakes'],
  history: ['history', 'war', 'wars', 'treaty', 'treaties', 'cold war', 'empire', 'empires', 'ancient', 'century', 'revolution', 'independence', 'colonial', 'dynasty', 'king', 'queen', 'battle', 'battles', 'wall', 'berlin', 'soviet', 'union', 'medieval', 'forgotten empires'],
  money: ['money', 'economy', 'economic', 'tax', 'taxes', 'bank', 'banks', 'trade', 'wealth', 'rich', 'richer', 'billion', 'billionaire', 'million', 'market', 'gold', 'oil', 'currency', 'currencies', 'cash', 'gdp', 'haven', 'havens', 'price', 'expensive', 'cost'],
  science: ['science', 'space', 'planet', 'planets', 'moon', 'star', 'stars', 'physics', 'chemistry', 'biology', 'brain', 'climate', 'weather', 'energy', 'quantum', 'storm', 'storms', 'galaxy', 'gravity', 'species', 'deep-sea', 'ocean floor', 'experiment'],
  food: ['food', 'foods', 'dish', 'dishes', 'recipe', 'recipes', 'coffee', 'tea', 'bread', 'cheese', 'spice', 'spices', 'cooking', 'cuisine', 'chocolate', 'pizza', 'fruit', 'street food', 'restaurant', 'forbidden', 'rivalry', 'rivalries', 'flavour', 'flavor'],
  tech: ['tech', 'technology', 'internet', 'ai', 'robot', 'robots', 'code', 'software', 'computer', 'phone', 'app', 'website', 'crypto', 'data', 'digital', 'online', 'remote work', 'prediction', 'predictions'],
  animals: ['animal', 'animals', 'creature', 'creatures', 'shark', 'sharks', 'whale', 'whales', 'bird', 'birds', 'insect', 'insects', 'snake', 'snakes', 'cat', 'cats', 'dog', 'dogs', 'octopus', 'bear', 'bears', 'wolf', 'wolves', 'dinosaur', 'dinosaurs', 'wildlife'],
  sport: ['sport', 'sports', 'football', 'soccer', 'olympic', 'olympics', 'world cup', 'basketball', 'tennis', 'cricket', 'race', 'f1', 'stadium', 'stadiums', 'match', 'team', 'teams'],
};

/* Each entry: category, angle, title, hook, visual, score */
const TOPIC_BANK = [
  // BORDERS
  { category: 'borders', angle: 'origin', score: 97, title: 'Why This Border Makes No Sense', hook: 'A line on the map splits a town in half — and nobody agrees on why it was drawn there.', visual: 'Zoom into the split town; draw the border street by street.' },
  { category: 'borders', angle: 'origin', score: 93, title: 'The Border That Moves Every Day', hook: 'Two villages, one river and a border that quietly changes sides with the seasons.', visual: 'Animate the river shifting and the border following it.' },
  { category: 'borders', angle: 'myth', score: 92, title: 'The Straightest Border On Earth Is A Lie', hook: 'It looks like a ruler drew it. Satellite imagery tells a very different story.', visual: 'Overlay the official line on real satellite tiles.' },
  { category: 'borders', angle: 'whatif', score: 95, title: 'What If Every Border Followed Rivers?', hook: 'Redraw the world along its waterways and entire countries start to disappear.', visual: 'Morph a real map into a river-only border map.' },
  { category: 'borders', angle: 'origin', score: 90, title: 'The Island Two Countries Share', hook: 'One tiny island, two governments and a border nobody is allowed to cross.', visual: 'Fly into the island; split the screen between both sides.' },
  { category: 'borders', angle: 'countdown', score: 91, title: '5 Borders That Defy Geography', hook: 'Five lines on the map that look like mistakes — and every one of them is real.', visual: 'Hit five quick map reveals with giant number badges.' },

  // COUNTRIES
  { category: 'countries', angle: 'origin', score: 96, title: 'The Country History Forgot', hook: 'It had a flag, a currency and a seat at the UN — then it vanished from the map.', visual: 'Trace its borders shrinking on a satellite map.' },
  { category: 'countries', angle: 'origin', score: 94, title: 'The Nation That Lives Inside Another Country', hook: 'Three enclaves, one road and a border that loops back on itself.', visual: 'Zoom into the enclave and trace the only road out.' },
  { category: 'countries', angle: 'countdown', score: 93, title: '5 Countries That Disappeared Overnight', hook: 'Each one existed on a map you have seen — until a single signature erased it.', visual: 'Stack five borders fading out one by one.' },
  { category: 'countries', angle: 'myth', score: 90, title: 'The Country With No Rivers', hook: 'It sounds like a riddle. The satellite map makes it look even stranger.', visual: 'Pan across the coastline; highlight every dry valley.' },
  { category: 'countries', angle: 'origin', score: 92, title: 'The Country That Prints Someone Else\'s Money', hook: 'It has its own flag and laws, but the cash in everyone\'s pocket belongs to a neighbor.', visual: 'Show both flags side by side over the shared currency.' },
  { category: 'countries', angle: 'origin', score: 91, title: 'The Exclave That Belongs To Another Country', hook: 'A piece of one nation sits on the far side of Europe, cut off from home.', visual: 'Fly from the capital to the exclave and trace the borders around it.' },

  // GEOGRAPHY
  { category: 'geography', angle: 'myth', score: 96, title: 'The True Size Of Every Country You Know', hook: 'Maps have been lying to your eyes since school — and the distortion is enormous.', visual: 'Drag Africa over Russia, the US and China on a real globe.' },
  { category: 'geography', angle: 'countdown', score: 95, title: '5 Geography Facts That Sound Fake', hook: 'Every one of these is true, and every one breaks your mental map.', visual: 'Hit five quick map reveals with giant number badges.' },
  { category: 'geography', angle: 'origin', score: 92, title: 'The Country With The Most Time Zones', hook: 'It spans so much of the planet that it starts Monday before its neighbor finishes Sunday.', visual: 'Fly east across the map as the dates roll over.' },
  { category: 'geography', angle: 'whatif', score: 90, title: 'What If You Could Drive Every Border?', hook: 'One road, every country on Earth — and a map that keeps getting weirder.', visual: 'Animate a single route threading through every border.' },
  { category: 'geography', angle: 'origin', score: 91, title: 'The Place Closer To Space Than The Sea', hook: 'A mountain so tall that the nearest ocean is farther away than the edge of the atmosphere.', visual: 'Zoom out from the peak until the curvature of the Earth appears.' },
  { category: 'geography', angle: 'myth', score: 89, title: 'The Country Bigger Than Its Own Map', hook: 'The borders say one thing. The ocean floor says something far bigger.', visual: 'Expand the outline into its full maritime territory.' },

  // HISTORY
  { category: 'history', angle: 'origin', score: 95, title: 'The War That Ended In 40 Minutes', hook: 'It lasted less time than a school lesson — and redrew an empire\'s map.', visual: 'Count down 40 minutes over a fast-moving battle map.' },
  { category: 'history', angle: 'whatif', score: 97, title: 'What If The Berlin Wall Never Fell?', hook: 'One press conference, one wrong sentence, and the map of Europe changed overnight.', visual: 'Split-screen two timelines; morph the border live.' },
  { category: 'history', angle: 'origin', score: 94, title: 'The Treaty That Split A Nation In Two', hook: 'Two negotiators drew a line through the desert — and nobody checked what was on it.', visual: 'Draw the line live, then reveal the towns it cut through.' },
  { category: 'history', angle: 'countdown', score: 93, title: '5 Empires That Lost Their Homeland', hook: 'They ruled half the world once. Now their capitals are ordinary towns.', visual: 'Shrink five empire overlays into their modern borders.' },
  { category: 'history', angle: 'origin', score: 92, title: 'The Map That Was Wrong For 500 Years', hook: 'Sailors trusted it, kings funded it, and an entire continent sat in the wrong place.', visual: 'Morph the old chart into a modern satellite map.' },
  { category: 'history', angle: 'origin', score: 91, title: 'The Secret Route That Ended The Cold War', hook: 'A quiet back-channel between two capitals did more than any speech ever could.', visual: 'Draw the back-channel route across a split Europe map.' },

  // MONEY
  { category: 'money', angle: 'origin', score: 95, title: 'The Island Worth More Than A Country', hook: 'A rock in the ocean, a tax loophole and a GDP that makes no sense on a map.', visual: 'Zoom from the island out to the countries it out-earns.' },
  { category: 'money', angle: 'myth', score: 91, title: 'The Country That Doesn\'t Use Cash', hook: 'Tourists arrive with wallets full of notes and leave with pockets full of plastic.', visual: 'Pan across a cashless street; animate card taps as counters.' },
  { category: 'money', angle: 'origin', score: 92, title: 'Why This City Prints Its Own Money', hook: 'It sits inside another economy, yet shoppers queue for a currency you cannot spend next door.', visual: 'Zoom into the city; show both currencies side by side.' },
  { category: 'money', angle: 'whatif', score: 93, title: 'What If Every Country Used One Currency?', hook: 'One wallet, one price tag, zero exchange desks — and a very different world map.', visual: 'Morph national currencies into a single symbol across the map.' },
  { category: 'money', angle: 'countdown', score: 90, title: '5 Currencies Worth Less Than A Coin', hook: 'Five banknotes you could not spend anywhere — and the strange histories behind them.', visual: 'Flip five notes over their countries on the map.' },

  // SCIENCE
  { category: 'science', angle: 'whatif', score: 97, title: 'What If The Moon Disappeared Tomorrow?', hook: 'The tides would stop, the nights would darken, and the planet would start to wobble.', visual: 'Pull the Moon out of orbit; watch the oceans and axis react.' },
  { category: 'science', angle: 'countdown', score: 95, title: '5 Space Facts That Sound Fake', hook: 'A planet that rains glass, a day longer than its year and a storm older than America.', visual: 'Five punchy reveals with giant number badges and orbital maps.' },
  { category: 'science', angle: 'origin', score: 93, title: 'The Planet Where It Rains Glass', hook: 'Winds move faster than sound and the clouds are made of molten rock.', visual: 'Fly toward the terminator line as glass streaks across the sky.' },
  { category: 'science', angle: 'whatif', score: 94, title: 'What If The Earth Stopped Spinning?', hook: 'Oceans would pile up at the poles and half the planet would freeze solid.', visual: 'Animate the oceans sliding poleward on a global map.' },
  { category: 'science', angle: 'origin', score: 91, title: 'The Deep-Sea Creature Older Than Trees', hook: 'It was drifting through the dark long before the first forest grew on land.', visual: 'Dive from the surface to the trench on a bathymetric map.' },

  // FOOD
  { category: 'food', angle: 'origin', score: 94, title: 'The Dish That Started A War', hook: 'A spice, a tax and a kitchen argument that ended with ships on the horizon.', visual: 'Zoom into the port city; trace the spice route across the sea.' },
  { category: 'food', angle: 'countdown', score: 93, title: '5 Foods That Are Illegal Somewhere', hook: 'One is banned for its smell, one for its dye, and one because it looks too much like something else.', visual: 'Reveal each dish beside the country that banned it.' },
  { category: 'food', angle: 'myth', score: 92, title: 'The Most Expensive Spice Is Worth More Than Gold', hook: 'By weight, it costs more than bullion — and each flower only gives up three threads.', visual: 'Zoom into the harvest; stack saffron threads against gold bars.' },
  { category: 'food', angle: 'origin', score: 90, title: 'The Street Food Rivalry That Split A City', hook: 'Two stalls, one recipe and a feud that locals still argue about at midnight.', visual: 'Map both stalls across the city; split the screen between the two plates.' },

  // TECH
  { category: 'tech', angle: 'origin', score: 93, title: 'The Website That Outlived Its Country', hook: 'Its government disappeared, its borders changed, and its domain is still online.', visual: 'Show the old borders fading while the homepage stays live.' },
  { category: 'tech', angle: 'whatif', score: 94, title: 'What If The Internet Went Down For A Year?', hook: 'No maps, no payments, no cloud — the modern world would reboot into something older.', visual: 'Animate a glowing network map going dark region by region.' },
  { category: 'tech', angle: 'countdown', score: 91, title: '5 Predictions That Arrived Too Early', hook: 'The technology worked. The world just was not ready to buy it.', visual: 'Split-screen retro visions against modern map overlays.' },
  { category: 'tech', angle: 'origin', score: 90, title: 'The Country That Banned The Internet', hook: 'For a few weeks, an entire nation went offline — and most of the world barely noticed.', visual: 'Dim the country\'s network map while traffic reroutes around it.' },

  // ANIMALS
  { category: 'animals', angle: 'origin', score: 94, title: 'The Animal That Survived Five Mass Extinctions', hook: 'It was here before the dinosaurs and it is still in your backyard.', visual: 'Zoom from a global fossil map down to a modern garden.' },
  { category: 'animals', angle: 'origin', score: 92, title: 'The Shark Older Than Trees', hook: 'It has been patrolling the same oceans for longer than forests have existed.', visual: 'Drop through the timeline on a moving ocean map.' },
  { category: 'animals', angle: 'countdown', score: 93, title: '5 Animals That Live Where Nothing Should', hook: 'Boiling vents, frozen lakes and caves full of acid — five creatures that ignored the rules.', visual: 'Travel between five extreme locations on a satellite map.' },
  { category: 'animals', angle: 'myth', score: 90, title: 'The Creature That Can Survive In Space', hook: 'It dries out to almost nothing, hitches a ride on a rocket and wakes up years later.', visual: 'Shrink the animal to a speck, then launch it into low orbit.' },

  // SPORT
  { category: 'sport', angle: 'origin', score: 92, title: 'The World Cup That Was Decided By A Map', hook: 'A draw, a border and one group of countries that refused to play each other.', visual: 'Animate the qualifying map and the brackets side by side.' },
  { category: 'sport', angle: 'countdown', score: 91, title: '5 Stadiums Bigger Than Their Cities', hook: 'Match day turns a small town into one of the loudest places on Earth.', visual: 'Zoom out from each stadium until the whole town fits in frame.' },
  { category: 'sport', angle: 'origin', score: 90, title: 'The Olympic Event That Used To Be A War', hook: 'Two cities stopped fighting for a month just to run a race — and the map stayed frozen.', visual: 'Freeze the borders and trace the runners\' route across the map.' },
];

const DYNAMIC_TEMPLATES = {
  origin: [
    'The Hidden Origin Of {p}',
    'Who Really Decided {p}?',
    'Why {p} Exists',
    'The Real Story Behind {p}',
  ],
  myth: [
    'Everything You Know About {p} Is Wrong',
    '{p}: What They Never Told You',
    'The Myth About {p}',
    'The Truth About {p}',
  ],
  whatif: [
    'What If {p} Disappeared Tomorrow?',
    'What If {p} Never Happened?',
    'What If {p} Was Never Drawn?',
    'What If {p} Changed Overnight?',
  ],
  countdown: [
    '5 Things Nobody Tells You About {p}',
    '7 Surprising Truths About {p}',
    '5 Lies You Still Believe About {p}',
    '5 Facts About {p} That Sound Fake',
  ],
  versus: [
    '{a} vs {b}: The Real Difference',
    '{p}: Overrated Or Underrated?',
    '{p} vs The Rest Of The World',
    'The Truth About {p}, Side By Side',
  ],
};

const DYNAMIC_HOOKS = {
  origin: [
    'It looks ordinary on the surface — but the real story behind this changes how you see it.',
    'Most people never ask where it came from. The answer is hiding in plain sight.',
    'One decision, one map and a story that almost nobody remembers correctly.',
  ],
  myth: [
    'Almost everyone repeats the same version. The record says something very different.',
    'It sounds right, it is repeated everywhere — and it falls apart under a map.',
    'The popular version is clean. The real one is far stranger.',
  ],
  whatif: [
    'One small change flips the map, the money and the balance of power.',
    'Change this single detail and the world you know stops making sense.',
    'The answer starts with a map and ends somewhere nobody expects.',
  ],
  countdown: [
    'Each one sounds impossible — until you see the evidence on screen.',
    'Five quick reveals, each one stranger than the last.',
    'Every entry breaks a rule you thought was settled.',
  ],
  versus: [
    'Two ideas everyone mixes up. Put them side by side and the difference is huge.',
    'They look like the same thing from a distance. Up close, they are worlds apart.',
    'One comparison that changes which side you would pick.',
  ],
};
