/* ════════════════════════════════════════════════════════════════════════
   PHISTORY STUDIO — topic engine + small text helpers
   Pure functions: no DOM, no network. The Ideas Lab calls generateTopics().
   ════════════════════════════════════════════════════════════════════════ */

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hashString(value) {
  let hash = 2166136261;
  const text = String(value);
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

const SMALL_WORDS = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'on', 'at', 'to', 'from', 'by', 'of', 'in', 'with', 'as', 'vs', 'via', 'per']);

function titleCase(value) {
  const words = String(value || '').trim().replace(/\s+/g, ' ').split(' ');
  return words.map((word, index) => {
    if (!word) return word;
    const bare = word.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (index > 0 && SMALL_WORDS.has(bare)) return word.toLowerCase();
    return word
      .toLowerCase()
      .replace(/(^|[\s([{"'\-])([a-z])/g, (match, prefix, letter) => prefix + letter.toUpperCase())
      .replace(/'([a-z])/g, (match, letter) => '\'' + letter.toUpperCase());
  }).join(' ');
}

function slugify(value) {
  return String(value || 'phistory-video')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'phistory-video';
}

function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}

function estimateRuntime(score, skillId) {
  const safe = Number(score) || 90;
  if (skillId === 'lemo-opuscar') return 38 + ((safe * 5) % 15);
  return 36 + ((safe * 3) % 8);
}

function formatRuntimeMeta(topic, skillId) {
  const runtime = estimateRuntime(topic.score, skillId);
  if (skillId === 'lemo-opuscar') return 'Lemo Opuscar · 16:9 · ~' + runtime + ' sec';
  return 'Map Shorts · 9:16 · ~' + runtime + ' sec';
}

/* ── Category detection ─────────────────────────────────────────────── */
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function detectCategories(text) {
  const lower = ' ' + String(text || '').toLowerCase() + ' ';
  const scored = CATEGORY_ORDER.map((category, order) => {
    let score = 0;
    for (const keyword of CATEGORY_KEYWORDS[category] || []) {
      const pattern = new RegExp('(^|[^a-z0-9])' + escapeRegExp(keyword) + '([^a-z0-9]|$)', 'g');
      const matches = lower.match(pattern);
      if (matches) score += matches.length * (keyword.includes(' ') ? 2 : 1);
    }
    return { category, score, order };
  }).filter((entry) => entry.score > 0);
  scored.sort((a, b) => b.score - a.score || a.order - b.order);
  return scored;
}

/* ── Dynamic phrase fallback ─────────────────────────────────────────── */
const PHRASE_SPLIT = /[\n,;.&+/]+|\band\b/gi;
const LEAD_FILLER = /^(?:the|a|an|some|my|our|your|weird|strange|cool|interesting|random|epic|wild)\s+/i;

function extractPhrases(text) {
  const parts = String(text || '')
    .split(PHRASE_SPLIT)
    .map((part) => part.trim())
    .filter(Boolean);
  const phrases = [];
  const seen = new Set();
  for (const part of parts) {
    let phrase = part
      .replace(/\s+/g, ' ')
      .replace(/\b(?:that|which|who)\b.*$/i, '')
      .replace(/[?!:;,'"()]+/g, '')
      .trim();
    phrase = phrase.replace(LEAD_FILLER, '').trim();
    if (!phrase) continue;
    const words = phrase.split(' ').slice(0, 5).join(' ');
    const key = words.toLowerCase();
    if (key.length < 3 || seen.has(key)) continue;
    if (words.split(' ').length === 1 && SMALL_WORDS.has(key)) continue;
    seen.add(key);
    phrases.push(words);
  }
  return phrases.slice(0, 8);
}

const DYNAMIC_VISUALS = {
  origin: 'Trace the origin on a map, beat by beat.',
  myth: 'Put the popular claim beside the real map.',
  whatif: 'Morph the real map into the alternate timeline.',
  countdown: 'Five quick reveals with giant number badges.',
  versus: 'Split the screen and compare both side by side.',
};

function makeDynamicTopic(seeds, angle, index, salt) {
  const templates = (DYNAMIC_TEMPLATES[angle] || DYNAMIC_TEMPLATES.origin).filter((template) => {
    return !(seeds.length < 2 && template.includes('{a}') && template.includes('{b}'));
  });
  const template = templates[index % templates.length];
  const seed = seeds[index % seeds.length] || 'this story';
  const other = seeds[(index + 1) % seeds.length] || seed;
  const title = template
    .replace(/\{p\}/g, titleCase(seed))
    .replace(/\{a\}/g, titleCase(seed))
    .replace(/\{b\}/g, titleCase(other));
  const hooks = DYNAMIC_HOOKS[angle] || DYNAMIC_HOOKS.origin;
  const hook = hooks[(index + (salt || 0)) % hooks.length];
  return {
    category: 'custom',
    angle,
    title,
    hook,
    visual: DYNAMIC_VISUALS[angle] || DYNAMIC_VISUALS.origin,
    score: 86 + (hashString(title + '|' + seed + '|' + (salt || 0)) % 11),
  };
}

/* ── Main generator ──────────────────────────────────────────────────── */
function generateTopics(ideas, angle, count) {
  const wanted = Math.max(1, Math.min(7, Number(count) || 5));
  const text = String(ideas || '').trim();
  const matched = detectCategories(text);
  const categories = matched.length ? matched.map((entry) => entry.category) : CATEGORY_ORDER.slice();
  const seeds = extractPhrases(text);
  const picked = [];
  const seen = new Set();

  const add = (topic, category) => {
    if (!topic || picked.length >= wanted) return false;
    const key = topic.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    picked.push({
      category: category || topic.category || 'custom',
      angle: topic.angle,
      title: topic.title,
      hook: topic.hook,
      visual: topic.visual,
      score: topic.score,
    });
    return true;
  };

  // 1) Curated bank, round-robin across the categories your ideas touched.
  let pool = [];
  if (angle === 'auto') {
    const buckets = categories.map((category) => TOPIC_BANK.filter((topic) => topic.category === category));
    let row = 0;
    let addedAny = true;
    while (addedAny) {
      addedAny = false;
      for (const bucket of buckets) {
        if (bucket[row]) {
          pool.push(bucket[row]);
          addedAny = true;
        }
      }
      row += 1;
    }
  } else {
    const inCategory = TOPIC_BANK.filter((topic) => categories.includes(topic.category) && topic.angle === angle);
    const rest = TOPIC_BANK.filter((topic) => !categories.includes(topic.category) && topic.angle === angle);
    // Interleave the rest by category so a forced angle still feels varied.
    const restByCategory = CATEGORY_ORDER.map((category) => rest.filter((topic) => topic.category === category)).filter((list) => list.length);
    const interleavedRest = [];
    let row = 0;
    let more = true;
    while (more) {
      more = false;
      for (const bucket of restByCategory) {
        if (bucket[row]) {
          interleavedRest.push(bucket[row]);
          more = true;
        }
      }
      row += 1;
    }
    pool = inCategory.concat(interleavedRest);
  }

  for (const topic of pool) {
    if (picked.length >= wanted) break;
    add(topic);
  }

  // 2) Dynamic titles from the user's own phrases, using the chosen angle.
  if (picked.length < wanted && seeds.length) {
    const autoAngles = ['origin', 'myth', 'whatif', 'countdown', 'versus'];
    let attempts = 0;
    while (picked.length < wanted && attempts < 28) {
      const chosenAngle = angle === 'auto' ? autoAngles[attempts % autoAngles.length] : angle;
      const dynamic = makeDynamicTopic(seeds, chosenAngle, attempts, picked.length);
      add(dynamic);
      attempts += 1;
    }
  }

  // 3) Last resort: keep the grid full with strong evergreen topics.
  if (picked.length < wanted) {
    const fallback = angle === 'auto' ? TOPIC_BANK : TOPIC_BANK.filter((topic) => topic.angle === angle).concat(TOPIC_BANK);
    for (const topic of fallback) {
      if (picked.length >= wanted) break;
      add(topic);
    }
  }

  return picked.slice(0, wanted);
}
