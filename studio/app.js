/* ════════════════════════════════════════════════════════════════════════
   PHISTORY STUDIO — app
   State, preview engine, Ideas Lab, shelf and modal wiring.
   Runs as a static page. Rendering is simulated in the browser; the finished
   map-shorts clip on the shelf is the real output from this workspace.
   ════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const STORAGE_KEY = 'phistory-studio-draft-v1';
  const RING_CIRCUMFERENCE = 2 * Math.PI * 42;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VOICE_VALUES = ['Christopher · Confident', 'Andrew · Natural', 'Brian · Upbeat', 'Ava · Warm'];
  const ANGLE_VALUES = ['auto', 'origin', 'myth', 'whatif', 'countdown', 'versus'];
  const SAMPLE_TOPIC = 'Where did the Philippines\' claim on Sabah come from?';
  const SAMPLE_TITLE = 'Where Did The Philippines\' Claim On Sabah Come From?';
  const SAMPLE_RUNTIME = 42;

  const ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.3 4.3L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.2 2.2c.5 3.4-1.2 5.1-2.8 6.7-1.6 1.6-3.2 3.1-3.2 6 0 3.7 2.8 6.5 6.4 6.5 3.8 0 6.6-2.7 6.6-6.6 0-2.5-1.2-4.7-2.8-6.4-.3 1.5-1 2.5-2 3.1.4-3.2-.4-6.6-2.2-9.3Z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="6.5" width="12" height="11" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="m15.5 10.5 4.2-2.3v7.6l-4.2-2.3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 8.5V7a2.5 2.5 0 0 0-2.5-2.5H7A2.5 2.5 0 0 0 4.5 7v6A2.5 2.5 0 0 0 7 15.5h1.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19.5h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 8v5m0 3.2v.1M10.3 4.8 3.5 17a2 2 0 0 0 1.8 3h13.4a2 2 0 0 0 1.8-3L13.7 4.8a2 2 0 0 0-3.4 0Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  const el = {
    topbar: $('#topbar'),
    studio: $('#studio'),
    ideas: $('#ideas'),
    shelf: $('#shelf'),
    navLinks: $$('.nav-link'),
    topicPanel: $('#topic-panel'),
    topicField: $('#topic-field'),
    topicInput: $('#topic-input'),
    topicCount: $('#topic-count'),
    topicHint: $('#topic-hint'),
    randomTopic: $('#random-topic'),
    topicChips: $$('.topic-chip'),
    fineDetails: $('#fine-details'),
    settingsSummary: $('#settings-summary'),
    voiceSelect: $('#voice-select'),
    styleRow: $('#style-row'),
    styleSelect: $('#style-select'),
    lengthPills: $$('#length-pills .pill-btn'),
    captionsToggle: $('#captions-toggle'),
    musicToggle: $('#music-toggle'),
    createSummary: $('#create-summary'),
    createBtn: $('#create-btn'),
    createBtnLabel: $('#create-btn-label'),
    skillCards: $$('.skill-card'),
    skillLinks: $$('.skill-link'),
    previewPanel: $('#preview-panel'),
    previewState: $('#preview-state'),
    previewTime: $('#preview-time'),
    stage: $('#stage'),
    stageCaption: $('#stage-caption'),
    screenIdle: $('#screen-idle'),
    screenGenerating: $('#screen-generating'),
    screenReady: $('#screen-ready'),
    idleImg: $('#idle-img'),
    idleKicker: $('#idle-kicker'),
    idleTitle: $('#idle-title'),
    idleHint: $('#idle-hint'),
    idleRatio: $('#idle-ratio'),
    blurStack: $('#blur-stack'),
    genStepCount: $('#gen-step-count'),
    genRingFill: $('#gen-ring-fill'),
    genPercent: $('#gen-percent'),
    genStage: $('#gen-stage'),
    genSub: $('#gen-sub'),
    genProgress: $('#gen-progress'),
    genFill: $('#gen-fill'),
    genEta: $('#gen-eta'),
    genBarStep: $('#gen-bar-step'),
    genCaptionChip: $('#gen-caption-chip'),
    resultVideo: $('#result-video'),
    readyStill: $('#ready-still'),
    readyStillImg: $('#ready-still-img'),
    readyKicker: $('#ready-kicker'),
    readyTitle: $('#ready-title'),
    readyBadge: $('#ready-badge'),
    soundBtn: $('#sound-btn'),
    playToggle: $('#play-toggle'),
    playbackBar: $('#playback-bar'),
    playbackFill: $('#playback-fill'),
    playbackTime: $('#playback-time'),
    resultBar: $('#result-bar'),
    resultTitle: $('#result-title'),
    resultMeta: $('#result-meta'),
    resultActions: $('#result-actions'),
    pipelineSummary: $('#pipeline-summary'),
    pipelineList: $('#pipeline-list'),
    previewNote: $('#preview-note'),
    previewReset: $('#preview-reset'),
    ideasInput: $('#ideas-input'),
    ideasCount: $('#ideas-count'),
    ideasExample: $('#ideas-example'),
    anglePills: $$('#angle-pills .pill-btn'),
    countPills: $$('#count-pills .pill-btn'),
    generateBtn: $('#generate-topics-btn'),
    generateLabel: $('#generate-label'),
    topicsMeta: $('#topics-meta'),
    topicList: $('#topic-list'),
    modal: $('#skill-modal'),
    modalClose: $('#modal-close'),
    modalKicker: $('#modal-kicker'),
    modalTitle: $('#modal-title'),
    modalDesc: $('#modal-desc'),
    modalMeta: $('#modal-meta'),
    modalBody: $('#modal-body'),
    modalCommand: $('#modal-command'),
    modalUse: $('#modal-use'),
    toastRegion: $('#toast-region'),
  };

  const DEFAULT_TOPIC_HINT = el.topicHint.textContent;
  const DEFAULT_TOPIC_PLACEHOLDER = el.topicInput.getAttribute('placeholder');

  function loadDraft() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      return {};
    }
  }

  const saved = loadDraft();

  const state = {
    skill: SKILLS[saved.skill] ? saved.skill : 'map-shorts',
    topic: typeof saved.topic === 'string' ? saved.topic : DEFAULT_TOPIC,
    voice: VOICE_VALUES.includes(saved.voice) ? saved.voice : VOICE_VALUES[0],
    length: ['auto', '30', '45'].includes(String(saved.length)) ? String(saved.length) : 'auto',
    captions: saved.captions !== false,
    music: saved.music !== false,
    style: STYLE_OPTIONS.some((style) => style.id === saved.style) ? saved.style : STYLE_OPTIONS[0].id,
    ideas: typeof saved.ideas === 'string' ? saved.ideas : DEFAULT_IDEAS,
    angle: ANGLE_VALUES.includes(saved.angle) ? saved.angle : 'auto',
    count: Number(saved.count) === 3 ? 3 : 5,
    topics: [],
    exampleIndex: Math.max(0, IDEA_EXAMPLES.indexOf(typeof saved.ideas === 'string' ? saved.ideas : DEFAULT_IDEAS)),
    phase: 'idle',
    progress: 0,
    stageIndex: 0,
    runTopic: '',
    result: null,
    genStart: 0,
    raf: null,
    lastPercent: -1,
    lastImage: -1,
    ideasLoading: false,
    ideasTimer: null,
    lastFocused: null,
    modalSkill: null,
  };

  function saveDraft() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        skill: state.skill,
        topic: state.topic,
        voice: state.voice,
        length: state.length,
        captions: state.captions,
        music: state.music,
        style: state.style,
        ideas: state.ideas,
        angle: state.angle,
        count: state.count,
      }));
    } catch (error) {
      /* Storage can be blocked in private mode — the studio still works. */
    }
  }

  function currentSkill() { return SKILLS[state.skill] || SKILLS['map-shorts']; }
  function voiceName() { return String(state.voice).split(' · ')[0]; }
  function styleOption() { return STYLE_OPTIONS.find((style) => style.id === state.style) || STYLE_OPTIONS[0]; }
  function runtimeFor(skillId) {
    const skill = SKILLS[skillId] || SKILLS['map-shorts'];
    return skill.runtimeByLength[state.length] || skill.baseRuntime;
  }
  function fillTemplate(text) { return String(text).replace(/\{voice\}/g, voiceName()); }
  function lengthLabel() {
    if (state.length === '30') return '30 sec';
    if (state.length === '45') return '45 sec';
    return 'Auto length';
  }
  function stageTotal(skillId) {
    return (SKILLS[skillId] || SKILLS['map-shorts']).stages.reduce((sum, stage) => sum + stage.secs, 0);
  }
  function getLookupImages(skillId) {
    const skill = SKILLS[skillId] || SKILLS['map-shorts'];
    if (skill.id === 'lemo-opuscar') {
      const chosen = styleOption().poster;
      return [chosen].concat(STYLE_OPTIONS.map((style) => style.poster).filter((poster) => poster !== chosen));
    }
    return skill.lookup.slice();
  }

  /* ── Toasts + clipboard ─────────────────────────────────────────────── */
  function toast(message, type = 'info') {
    const node = document.createElement('div');
    node.className = 'toast' + (type === 'success' ? ' is-success' : type === 'warn' ? ' is-warn' : '');
    node.setAttribute('role', 'status');
    const icon = type === 'success' ? ICONS.check : type === 'warn' ? ICONS.alert : ICONS.arrow;
    node.innerHTML = '<span class="toast-icon" aria-hidden="true">' + icon + '</span><span>' + escapeHtml(message) + '</span>';
    el.toastRegion.appendChild(node);
    while (el.toastRegion.children.length > 3) el.toastRegion.removeChild(el.toastRegion.firstElementChild);
    window.setTimeout(() => {
      node.classList.add('is-leaving');
      window.setTimeout(() => node.remove(), 280);
    }, 3400);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) { /* fall through to the legacy path */ }
    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand('copy');
      helper.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  /* ── Small UI sync helpers ──────────────────────────────────────────── */
  function updateTopicCounter() {
    el.topicCount.textContent = String(el.topicInput.value.length);
  }
  function updateIdeasCounter() {
    const length = el.ideasInput.value.length;
    el.ideasCount.textContent = length + ' character' + (length === 1 ? '' : 's');
  }
  function syncPills() {
    el.lengthPills.forEach((pill) => {
      const active = pill.dataset.length === state.length;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', String(active));
    });
    el.anglePills.forEach((pill) => {
      const active = pill.dataset.angle === state.angle;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', String(active));
    });
    el.countPills.forEach((pill) => {
      const active = Number(pill.dataset.count) === state.count;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', String(active));
    });
  }

  function updateSkillsUI() {
    const busy = state.phase === 'generating';
    el.skillCards.forEach((card) => {
      const selected = card.dataset.skill === state.skill;
      card.classList.toggle('is-selected', selected);
      card.classList.toggle('is-locked', busy);
      card.setAttribute('aria-checked', String(selected));
      card.setAttribute('aria-disabled', String(busy));
      card.tabIndex = selected ? 0 : -1;
    });
  }

  function updateAspect() {
    const skill = currentSkill();
    el.stage.dataset.aspect = skill.aspect;
    el.screenReady.classList.toggle('is-lemo', state.skill === 'lemo-opuscar');
    el.styleRow.hidden = state.skill !== 'lemo-opuscar';
    refreshTopicSkillMeta();
  }

  function updateSettingsSummary() {
    const bits = [];
    if (state.skill === 'lemo-opuscar') bits.push(styleOption().name);
    bits.push(voiceName());
    bits.push(lengthLabel());
    bits.push('Captions ' + (state.captions ? 'on' : 'off'));
    el.settingsSummary.textContent = bits.join(' · ');
  }

  function updateCreateSummary() {
    const skill = currentSkill();
    const runtime = runtimeFor(state.skill);
    if (state.skill === 'lemo-opuscar') {
      el.createSummary.textContent = skill.name + ' · ' + styleOption().name + ' · ' + skill.ratioLabel + ' · ~' + runtime + ' sec';
    } else {
      el.createSummary.textContent = skill.name + ' · ' + skill.ratioLabel + ' · ~' + runtime + ' sec · ' + voiceName() + ' voice';
    }
  }

  function renderIdlePreview() {
    const skill = currentSkill();
    const lemo = skill.id === 'lemo-opuscar';
    el.idleImg.src = lemo ? styleOption().poster : skill.poster;
    el.idleKicker.textContent = lemo ? styleOption().name.toUpperCase() + ' · LEMO OPUSCAR' : 'MAP SHORTS STUDIO';
    const clean = el.topicInput.value.trim();
    const title = clean ? titleCase(clean) : 'Your Next Short';
    el.idleTitle.textContent = title;
    el.idleTitle.classList.toggle('is-long', title.length > 52);
    el.idleHint.textContent = clean ? 'Ready when you are — press Create video.' : 'Set a topic, then press Create video.';
    el.idleRatio.textContent = skill.idleRatio;
    el.stageCaption.textContent = skill.stageCaption;
    el.previewNote.textContent = skill.idleNote;
    el.previewTime.textContent = '00:00 / ' + formatTime(runtimeFor(state.skill));
  }

  function setActiveScreen(name) {
    [el.screenIdle, el.screenGenerating, el.screenReady].forEach((screen) => {
      const active = screen.id === 'screen-' + name;
      screen.classList.toggle('is-active', active);
      screen.setAttribute('aria-hidden', String(!active));
    });
  }

  function setPhase(phase) {
    state.phase = phase;
    document.body.dataset.phase = phase;
    el.stage.dataset.mode = phase;
    el.previewState.textContent = phase === 'idle' ? 'STANDBY' : phase === 'generating' ? 'RENDERING' : 'READY';
    const busy = phase === 'generating';
    el.createBtn.disabled = busy;
    el.createBtn.classList.toggle('is-busy', busy);
    el.createBtn.setAttribute('aria-busy', String(busy));
    el.createBtnLabel.textContent = busy ? 'Rendering…' : 'Create video';
    el.previewReset.hidden = phase === 'idle';
    el.previewReset.textContent = busy ? 'Cancel render' : 'New render';
    [el.voiceSelect, el.styleSelect, el.captionsToggle, el.musicToggle].concat(el.lengthPills).forEach((control) => {
      control.disabled = busy;
    });
    if (busy) el.previewNote.textContent = 'Rendering in demo mode — the full run takes about 14 seconds.';
    updateSkillsUI();
  }

  /* ── Pipeline ───────────────────────────────────────────────────────── */
  function stepMarkup(stage, index) {
    return '<li class="pipeline-step" data-step="' + index + '">' +
      '<span class="p-status" aria-hidden="true">' + ICONS.check + '</span>' +
      '<span class="p-copy"><span class="p-name">' + escapeHtml(stage.name) + '</span><span class="p-sub">' + escapeHtml(fillTemplate(stage.sub)) + '</span></span>' +
      '<span class="p-time">—</span></li>';
  }

  function renderPipeline() {
    const skill = currentSkill();
    el.pipelineList.innerHTML = skill.stages.map(stepMarkup).join('');
    el.pipelineSummary.textContent = skill.stages.length + ' stages · ~' + Math.round(stageTotal(state.skill)) + ' sec demo';
  }

  function refreshPipelineCopy() {
    const skill = currentSkill();
    $$('.pipeline-step', el.pipelineList).forEach((item, index) => {
      const stage = skill.stages[index];
      const sub = $('.p-sub', item);
      if (stage && sub) sub.textContent = fillTemplate(stage.sub);
    });
  }

  function updateStepStates(activeIndex, localSecs, completed) {
    const skill = currentSkill();
    $$('.pipeline-step', el.pipelineList).forEach((item, index) => {
      const stage = skill.stages[index];
      const time = $('.p-time', item);
      item.classList.remove('is-active', 'is-done');
      if (completed || index < activeIndex) {
        item.classList.add('is-done');
        if (time) time.textContent = stage.done;
      } else if (index === activeIndex) {
        item.classList.add('is-active');
        if (time) time.textContent = localSecs.toFixed(1) + 's';
      } else if (time) {
        time.textContent = '—';
      }
    });
  }

  function markPipelineComplete() {
    const skill = currentSkill();
    $$('.pipeline-step', el.pipelineList).forEach((item, index) => {
      item.classList.remove('is-active');
      item.classList.add('is-done');
      const time = $('.p-time', item);
      if (time) time.textContent = skill.stages[index].done;
    });
  }

  /* ── Preview: generation engine ─────────────────────────────────────── */
  function buildBlurStack() {
    const images = getLookupImages(state.skill);
    el.blurStack.innerHTML = images.map((src, index) =>
      '<img class="blur-img" src="' + src + '" alt="" data-img="' + index + '">'
    ).join('');
    state.lastImage = -1;
  }

  function activateBlurImage(index) {
    const target = Number(index) || 0;
    if (state.lastImage === target) return;
    state.lastImage = target;
    $$('.blur-img', el.blurStack).forEach((img) => {
      img.classList.toggle('is-active', Number(img.dataset.img) === target);
    });
  }

  function applyStage(index, localSecs) {
    const skill = currentSkill();
    const stages = skill.stages;
    const stage = stages[index];
    if (!stage) return;
    const padded = String(index + 1).padStart(2, '0');
    const totalPadded = String(stages.length).padStart(2, '0');
    el.genStage.textContent = stage.desc;
    el.genSub.textContent = fillTemplate(stage.detail);
    el.genCaptionChip.textContent = stage.caption;
    el.genStepCount.textContent = padded + ' / ' + totalPadded;
    el.genBarStep.textContent = 'Step ' + (index + 1) + ' of ' + stages.length;
    activateBlurImage(stage.img);
    updateStepStates(index, localSecs || 0, false);
  }

  function updateProgressVisuals(progress, elapsed, localSecs, index, total) {
    const clamped = Math.max(0, Math.min(100, progress));
    const percent = clamped >= 100 ? 100 : Math.floor(clamped);
    if (percent !== state.lastPercent) {
      state.lastPercent = percent;
      el.genPercent.textContent = percent + '%';
      el.genFill.style.width = clamped.toFixed(1) + '%';
      el.genRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - clamped / 100));
      el.genProgress.setAttribute('aria-valuenow', String(percent));
    }
    const eta = Math.max(0, Math.ceil(total - elapsed));
    el.genEta.textContent = eta <= 0 ? 'Finishing…' : '~' + eta + 's left';
    const active = $('.pipeline-step.is-active', el.pipelineList);
    if (active) {
      const time = $('.p-time', active);
      if (time) time.textContent = localSecs.toFixed(1) + 's';
    }
    el.previewTime.textContent = '00:' + String(Math.min(59, Math.floor(elapsed))).padStart(2, '0') + ' / ' + formatTime(runtimeFor(state.skill));
  }

  function startGeneration() {
    if (state.phase === 'generating') return;
    const topic = el.topicInput.value.trim();
    if (topic.length < 4) {
      showTopicError('Give the studio a topic first — even a few words will do.');
      return;
    }
    clearTopicError();
    state.topic = topic;
    state.runTopic = topic;
    saveDraft();
    stopGenerationLoop();
    state.lastPercent = -1;
    state.stageIndex = 0;
    state.result = null;
    state.progress = 0;
    el.resultBar.hidden = true;
    el.screenReady.classList.remove('is-playing', 'is-lemo');
    el.resultVideo.pause();
    setActiveScreen('generating');
    setPhase('generating');
    renderPipeline();
    buildBlurStack();
    const first = currentSkill().stages[0];
    applyStage(0, 0);
    el.genPercent.textContent = '0%';
    el.genFill.style.width = '0%';
    el.genRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    el.genProgress.setAttribute('aria-valuenow', '0');
    el.genEta.textContent = '~' + Math.ceil(stageTotal(state.skill)) + 's left';
    el.stageCaption.textContent = 'Live render preview · AI lookup imagery stays blurred until the final cut';
    el.previewTime.textContent = '00:00 / ' + formatTime(runtimeFor(state.skill));
    state.genStart = performance.now();
    state.raf = window.requestAnimationFrame(tickGeneration);
    if (window.innerWidth <= 1020) {
      el.previewPanel.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
    if (first) activateBlurImage(first.img);
  }

  function tickGeneration(now) {
    if (state.phase !== 'generating') return;
    const skill = currentSkill();
    const stages = skill.stages;
    const total = stageTotal(state.skill);
    const elapsed = Math.min(total, (now - state.genStart) / 1000);
    let acc = 0;
    let index = stages.length - 1;
    let local = 0;
    for (let i = 0; i < stages.length; i += 1) {
      const secs = stages[i].secs;
      if (elapsed < acc + secs || i === stages.length - 1) {
        index = i;
        local = Math.max(0, Math.min(secs, elapsed - acc));
        break;
      }
      acc += secs;
    }
    if (index !== state.stageIndex) {
      state.stageIndex = index;
      applyStage(index, local);
    }
    const cumBefore = stages.slice(0, index).reduce((sum, stage) => sum + stage.secs, 0);
    const overall = Math.min(total, cumBefore + local);
    const progress = elapsed >= total ? 100 : Math.min(99.4, (overall / total) * 100);
    state.progress = progress;
    updateProgressVisuals(progress, elapsed, local, index, total);
    if (elapsed >= total) {
      finishGeneration();
      return;
    }
    state.raf = window.requestAnimationFrame(tickGeneration);
  }

  function stopGenerationLoop() {
    if (state.raf != null) {
      window.cancelAnimationFrame(state.raf);
      state.raf = null;
    }
  }

  function finishGeneration() {
    stopGenerationLoop();
    const skill = currentSkill();
    const total = stageTotal(state.skill);
    const last = skill.stages.length - 1;
    state.stageIndex = last;
    state.progress = 100;
    state.lastPercent = 100;
    el.genPercent.textContent = '100%';
    el.genFill.style.width = '100%';
    el.genRingFill.style.strokeDashoffset = '0';
    el.genProgress.setAttribute('aria-valuenow', '100');
    el.genEta.textContent = 'Done';
    el.genStage.textContent = skill.stages[last].desc;
    el.genSub.textContent = 'Final cut ready.';
    el.genCaptionChip.textContent = 'Final cut ready';
    updateStepStates(last, skill.stages[last].secs, true);
    markPipelineComplete();
    const runtime = runtimeFor(state.skill);
    const title = titleCase(state.runTopic || el.topicInput.value.trim() || state.topic);
    state.result = {
      skill: state.skill,
      topic: state.runTopic || state.topic,
      title,
      runtime,
      sample: false,
    };
    setPhase('ready');
    showReady(state.result);
    toast('Render complete — your ' + (state.skill === 'lemo-opuscar' ? 'film preview is' : 'Short is') + ' ready.', 'success');
  }

  /* ── Preview: ready state + playback ────────────────────────────────── */
  function updatePlaybackUI(current, duration, runtime) {
    const total = runtime || (state.result && state.result.runtime) || 42;
    const pct = duration > 0 ? Math.max(0, Math.min(100, (current / duration) * 100)) : 0;
    el.playbackFill.style.width = pct.toFixed(1) + '%';
    el.playbackTime.textContent = formatTime(current) + ' / ' + formatTime(total);
    if (state.phase === 'ready' && state.result && state.result.skill !== 'lemo-opuscar') {
      el.previewTime.textContent = formatTime(current) + ' / ' + formatTime(total);
    }
  }

  function renderResultActions(result) {
    const lemo = result.skill === 'lemo-opuscar';
    if (lemo) {
      el.resultActions.innerHTML =
        '<a class="btn btn-accent" href="https://lemomo-ai.github.io/lemo-opuscar/" target="_blank" rel="noopener">Open style gallery ' + ICONS.external + '</a>' +
        '<button type="button" class="icon-btn" data-copy-result aria-label="Copy title" title="Copy title">' + ICONS.copy + '</button>';
    } else {
      el.resultActions.innerHTML =
        '<a class="btn btn-accent" id="download-result" href="assets/demo-sabah.mp4" download="' + slugify(result.title) + '-demo.mp4">' + ICONS.download + ' Download MP4</a>' +
        '<button type="button" class="icon-btn" data-copy-result aria-label="Copy title" title="Copy title">' + ICONS.copy + '</button>';
    }
    const copyBtn = $('[data-copy-result]', el.resultActions);
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const ok = await copyText(result.title);
        if (!ok) { toast('Clipboard is blocked here — select the title and copy it manually.', 'warn'); return; }
        copyBtn.classList.add('is-copied');
        copyBtn.innerHTML = ICONS.check;
        window.setTimeout(() => { copyBtn.classList.remove('is-copied'); copyBtn.innerHTML = ICONS.copy; }, 1600);
        toast('Title copied to clipboard.', 'success');
      });
    }
  }

  function showReady(result) {
    const skill = SKILLS[result.skill] || currentSkill();
    const lemo = skill.id === 'lemo-opuscar';
    setActiveScreen('ready');
    el.screenReady.classList.remove('is-playing');
    el.screenReady.classList.toggle('is-lemo', lemo);
    el.resultTitle.textContent = result.title;
    if (lemo) {
      el.resultVideo.pause();
      el.readyStill.hidden = false;
      el.readyStillImg.src = styleOption().poster;
      el.readyStillImg.alt = styleOption().name + ' style frame';
      el.readyKicker.textContent = styleOption().name.toUpperCase() + ' · LEMO OPUSCAR';
      el.readyTitle.textContent = result.title;
      el.readyBadge.textContent = '✦ STYLE FILM PREVIEW';
      el.playbackFill.style.width = '0%';
      el.playbackTime.textContent = 'STILL';
      el.previewTime.textContent = 'STILL';
      el.resultMeta.textContent = 'Lemo Opuscar · ' + styleOption().name + ' · 16:9 · ~' + result.runtime + ' sec';
      el.stageCaption.textContent = 'Style film preview · demo still from the Lemo-Opuscar library';
    } else {
      el.readyStill.hidden = true;
      el.readyBadge.textContent = '✓ RENDER COMPLETE';
      el.resultVideo.poster = 'assets/img/demo-poster.jpg';
      try { el.resultVideo.currentTime = 0; } catch (error) { /* metadata not loaded yet */ }
      el.resultVideo.muted = true;
      el.soundBtn.textContent = 'Sound on';
      el.soundBtn.setAttribute('aria-pressed', 'false');
      updatePlaybackUI(0, 0, result.runtime);
      const playPromise = el.resultVideo.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => el.screenReady.classList.add('is-playing')).catch(() => el.screenReady.classList.remove('is-playing'));
      }
      el.resultMeta.textContent = 'Map Shorts · 9:16 · ' + skill.resolution + ' · ' + formatTime(result.runtime);
      el.stageCaption.textContent = 'Final cut · demo clip from the Phistory render shelf';
    }
    el.previewNote.textContent = skill.demoNote;
    renderResultActions(result);
    el.resultBar.hidden = false;
  }

  function resetPreview(options = {}) {
    const wasGenerating = state.phase === 'generating';
    stopGenerationLoop();
    if (state.result) updatePlaybackUI(0, 0, state.result.runtime);
    el.resultVideo.pause();
    el.resultVideo.muted = true;
    try { el.resultVideo.currentTime = 0; } catch (error) { /* ignore */ }
    el.screenReady.classList.remove('is-playing', 'is-lemo');
    state.result = null;
    state.progress = 0;
    state.stageIndex = 0;
    state.lastPercent = -1;
    state.lastImage = -1;
    el.resultBar.hidden = true;
    setActiveScreen('idle');
    setPhase('idle');
    renderPipeline();
    renderIdlePreview();
    if (!options.silent) {
      toast(wasGenerating ? 'Render cancelled — no files were written.' : 'Preview cleared. Ready for the next cut.', wasGenerating ? 'warn' : 'info');
    }
  }

  /* ── Settings + topic controls ──────────────────────────────────────── */
  let saveTimer = null;
  function scheduleSave() {
    if (saveTimer) window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveDraft, 220);
  }

  function autoGrowTopic() {
    el.topicInput.style.height = 'auto';
    const next = Math.max(54, Math.min(132, el.topicInput.scrollHeight));
    el.topicInput.style.height = next + 'px';
  }

  function showTopicError(message) {
    el.topicField.classList.remove('has-error');
    // Force the shake animation to restart if the error fires twice.
    void el.topicField.offsetWidth;
    el.topicField.classList.add('has-error');
    el.topicHint.textContent = message;
    el.topicInput.focus();
  }

  function clearTopicError() {
    el.topicField.classList.remove('has-error');
    el.topicHint.textContent = DEFAULT_TOPIC_HINT;
  }

  function pulseTopicPanel() {
    el.topicPanel.classList.remove('is-pulsing');
    void el.topicPanel.offsetWidth;
    el.topicPanel.classList.add('is-pulsing');
    window.setTimeout(() => el.topicPanel.classList.remove('is-pulsing'), 1600);
  }

  function refreshLemoReady() {
    if (state.phase !== 'ready' || !state.result || state.result.skill !== 'lemo-opuscar') return;
    const style = styleOption();
    el.readyStillImg.src = style.poster;
    el.readyStillImg.alt = style.name + ' style frame';
    el.readyKicker.textContent = style.name.toUpperCase() + ' · LEMO OPUSCAR';
    el.resultMeta.textContent = 'Lemo Opuscar · ' + style.name + ' · 16:9 · ~' + state.result.runtime + ' sec';
  }

  function refreshSettings({ rerender = true } = {}) {
    syncPills();
    updateSettingsSummary();
    updateCreateSummary();
    if (state.phase === 'idle' && rerender) renderIdlePreview();
    refreshLemoReady();
    scheduleSave();
  }

  function selectSkill(skillId, options = {}) {
    if (!SKILLS[skillId]) return;
    if (state.phase === 'generating') {
      toast('A render is running — cancel it before switching skills.', 'warn');
      return;
    }
    if (state.skill === skillId) return;
    state.skill = skillId;
    saveDraft();
    updateAspect();
    updateSkillsUI();
    resetPreview({ silent: true });
    updateSettingsSummary();
    updateCreateSummary();
    syncPills();
    if (!options.silent) {
      toast(skillId === 'lemo-opuscar'
        ? 'Lemo Opuscar selected — preview is now 16:9 with style stills.'
        : 'Map Shorts Studio selected — back to vertical 9:16.', 'info');
    }
  }

  function setTopic(value, options = {}) {
    const next = String(value == null ? '' : value).slice(0, 160);
    el.topicInput.value = next;
    state.topic = next;
    clearTopicError();
    updateTopicCounter();
    autoGrowTopic();
    if (state.phase === 'idle') renderIdlePreview();
    scheduleSave();
    if (options.focus) el.topicInput.focus({ preventScroll: true });
  }

  function updateFineControls() {
    el.voiceSelect.value = state.voice;
    el.styleSelect.value = state.style;
    el.captionsToggle.checked = state.captions;
    el.musicToggle.checked = state.music;
    updateSettingsSummary();
    updateCreateSummary();
    syncPills();
  }

  /* ── Preview: ready state playback wiring ───────────────────────────── */
  function syncVideoPlaybackState() {
    if (state.phase !== 'ready' || !state.result || state.result.skill === 'lemo-opuscar') return;
    const playing = !el.resultVideo.paused && !el.resultVideo.ended;
    el.screenReady.classList.toggle('is-playing', playing);
    el.playToggle.setAttribute('aria-label', playing ? 'Pause preview video' : 'Play preview video');
  }

  function toggleVideoPlayback() {
    if (state.phase !== 'ready' || !state.result || state.result.skill === 'lemo-opuscar') return;
    if (el.resultVideo.paused) {
      const promise = el.resultVideo.play();
      if (promise && typeof promise.then === 'function') {
        promise.catch(() => toast('The browser blocked playback — press play again.', 'warn'));
      }
    } else {
      el.resultVideo.pause();
    }
  }

  function toggleSound() {
    const nextMuted = !el.resultVideo.muted;
    el.resultVideo.muted = nextMuted;
    el.soundBtn.textContent = nextMuted ? 'Sound on' : 'Sound off';
    el.soundBtn.setAttribute('aria-pressed', String(!nextMuted));
    if (!nextMuted && el.resultVideo.paused) {
      const promise = el.resultVideo.play();
      if (promise && typeof promise.then === 'function') promise.catch(() => {});
    }
  }

  function loadSampleIntoPreview() {
    if (state.phase === 'generating') {
      toast('A render is running — cancel it before loading the shelf clip.', 'warn');
      return;
    }
    if (state.skill !== 'map-shorts') {
      state.skill = 'map-shorts';
      saveDraft();
      updateAspect();
      updateSkillsUI();
      updateSettingsSummary();
      updateCreateSummary();
      syncPills();
    }
    state.topic = SAMPLE_TOPIC;
    el.topicInput.value = SAMPLE_TOPIC;
    updateTopicCounter();
    autoGrowTopic();
    clearTopicError();
    saveDraft();
    renderPipeline();
    markPipelineComplete();
    const result = {
      skill: 'map-shorts',
      topic: SAMPLE_TOPIC,
      title: SAMPLE_TITLE,
      runtime: SAMPLE_RUNTIME,
      sample: true,
    };
    state.result = result;
    state.runTopic = SAMPLE_TOPIC;
    state.progress = 100;
    setPhase('ready');
    showReady(result);
    el.previewPanel.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    toast('Loaded the finished Sabah Short into the preview.', 'success');
  }

  function useSampleTopic() {
    if (state.phase === 'generating') {
      toast('A render is running — cancel it before changing the topic.', 'warn');
      return;
    }
    if (state.skill !== 'map-shorts') {
      state.skill = 'map-shorts';
      updateAspect();
      updateSkillsUI();
      updateSettingsSummary();
      updateCreateSummary();
      syncPills();
    }
    if (state.phase === 'ready') resetPreview({ silent: true });
    setTopic(SAMPLE_TOPIC);
    el.studio.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    pulseTopicPanel();
    window.setTimeout(() => el.topicInput.focus({ preventScroll: true }), reducedMotion ? 0 : 380);
    toast('Topic loaded into the studio — press Create video when ready.', 'success');
  }

  /* ── Ideas Lab ──────────────────────────────────────────────────────── */
  function setIdeasLoading(loading) {
    state.ideasLoading = loading;
    el.generateBtn.classList.toggle('is-loading', loading);
    el.generateBtn.disabled = loading;
    el.generateBtn.setAttribute('aria-busy', String(loading));
    el.generateLabel.textContent = loading ? 'Finding angles…' : 'Generate topics';
  }

  function skeletonCardMarkup() {
    return '<div class="topic-card is-skeleton" aria-hidden="true">' +
      '<div class="sk sk-top"></div>' +
      '<div class="sk sk-title"></div>' +
      '<div class="sk sk-title short"></div>' +
      '<div class="sk sk-line"></div>' +
      '<div class="sk sk-line short"></div>' +
      '<div class="sk sk-foot"></div>' +
      '</div>';
  }

  function renderTopicSkeletons(count) {
    el.topicList.innerHTML = new Array(count).fill(skeletonCardMarkup()).join('');
    el.topicsMeta.textContent = 'Mixing angles…';
  }

  function topicCardMarkup(topic, index) {
    const angle = ANGLE_LABELS[topic.angle] ? topic.angle : 'origin';
    const runtime = estimateRuntime(topic.score, state.skill);
    const meta = state.skill === 'lemo-opuscar'
      ? 'Lemo Opuscar · 16:9 · ~' + runtime + ' sec'
      : 'Map Shorts · 9:16 · ~' + runtime + ' sec';
    return '<article class="topic-card" data-topic-index="' + index + '" style="animation-delay:' + (index * 55) + 'ms">' +
      '<div class="topic-top">' +
        '<span class="topic-index" aria-hidden="true">' + String(index + 1).padStart(2, '0') + '</span>' +
        '<span class="angle-badge" data-angle="' + angle + '">' + escapeHtml(ANGLE_LABELS[angle]) + '</span>' +
        '<span class="topic-score" title="Curiosity score">' + ICONS.flame + escapeHtml(topic.score) + '</span>' +
      '</div>' +
      '<h3 class="topic-title">' + escapeHtml(topic.title) + '</h3>' +
      '<p class="topic-hook">' + escapeHtml(topic.hook) + '</p>' +
      '<div class="topic-visual">' + ICONS.camera + '<span>' + escapeHtml(topic.visual) + '</span></div>' +
      '<div class="topic-foot">' +
        '<span class="topic-meta">' + escapeHtml(meta) + '</span>' +
        '<div class="topic-actions">' +
          '<button type="button" class="btn-use" data-use-topic="' + index + '" aria-label="Use this topic in the studio: ' + escapeHtml(topic.title) + '">Use topic ' + ICONS.arrow + '</button>' +
          '<button type="button" class="icon-btn" data-copy-topic="' + index + '" aria-label="Copy topic and hook" title="Copy topic + hook">' + ICONS.copy + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderTopics(topics) {
    state.topics = Array.isArray(topics) ? topics : [];
    el.topicList.innerHTML = state.topics.map(topicCardMarkup).join('');
    const angleText = state.angle === 'auto' ? 'from your ideas' : ANGLE_LABELS[state.angle].toLowerCase() + ' angle';
    el.topicsMeta.textContent = state.topics.length + ' topic' + (state.topics.length === 1 ? '' : 's') + ' · ' + angleText;
  }

  function refreshTopicSkillMeta() {
    $$('.topic-card[data-topic-index]', el.topicList).forEach((card) => {
      const topic = state.topics[Number(card.dataset.topicIndex)];
      const meta = $('.topic-meta', card);
      if (!topic || !meta) return;
      const runtime = estimateRuntime(topic.score, state.skill);
      meta.textContent = state.skill === 'lemo-opuscar'
        ? 'Lemo Opuscar · 16:9 · ~' + runtime + ' sec'
        : 'Map Shorts · 9:16 · ~' + runtime + ' sec';
    });
  }

  function finishIdeaGeneration({ announce = false } = {}) {
    state.ideasTimer = null;
    const topics = generateTopics(state.ideas, state.angle, state.count);
    renderTopics(topics);
    setIdeasLoading(false);
    if (announce) {
      toast(topics.length + ' fresh topics ready — send one to the studio.', 'success');
    }
  }

  function runIdeaGeneration({ withSkeleton = true, announce = false } = {}) {
    if (state.ideasLoading) return;
    const text = el.ideasInput.value.trim();
    if (text.length < 3) {
      el.ideasInput.classList.remove('has-error');
      void el.ideasInput.offsetWidth;
      el.ideasInput.classList.add('has-error');
      el.ideasInput.focus();
      window.setTimeout(() => el.ideasInput.classList.remove('has-error'), 500);
      toast('Jot down a few words first — a theme, a place or a question.', 'warn');
      return;
    }
    state.ideas = text;
    scheduleSave();
    if (withSkeleton) {
      setIdeasLoading(true);
      renderTopicSkeletons(state.count);
      state.ideasTimer = window.setTimeout(() => finishIdeaGeneration({ announce }), reducedMotion ? 120 : 680);
    } else {
      finishIdeaGeneration({ announce });
    }
  }

  function useTopicFromLab(topic) {
    if (!topic) return;
    if (state.phase === 'generating') {
      toast('A render is running — cancel it before changing the topic.', 'warn');
      return;
    }
    if (state.phase === 'ready') {
      resetPreview({ silent: true });
    }
    setTopic(topic.title);
    renderIdlePreview();
    el.studio.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    pulseTopicPanel();
    window.setTimeout(() => el.topicInput.focus({ preventScroll: true }), reducedMotion ? 0 : 380);
    toast('Topic sent to the studio — tweak it or press Create video.', 'success');
  }

  /* ── Skill brief modal ──────────────────────────────────────────────── */
  function briefMarkup(skillId) {
    const brief = BRIEFS[skillId];
    if (!brief) return '';
    const steps = brief.steps.map((step, index) =>
      '<li><span class="num">' + (index + 1) + '</span><div><b>' + escapeHtml(step.name) + '</b><small>' + escapeHtml(step.desc) + '</small></div></li>'
    ).join('');
    const outputs = brief.outputs.map((item) => '<li>' + escapeHtml(item) + '</li>').join('');
    const topics = brief.topics.map((item) => '<span>' + escapeHtml(item) + '</span>').join('');
    let styleStrip = '';
    if (brief.styleStrip) {
      const figures = STYLE_OPTIONS.map((style) =>
        '<figure><img src="' + style.poster + '" alt="' + escapeHtml(style.name) + ' style frame" loading="lazy"></figure>'
      ).join('');
      styleStrip = '<div class="brief-block"><h3>Style library · 6 of 99</h3><div class="brief-style-strip">' + figures + '</div></div>';
    }
    return '<div class="brief-grid">' +
        '<div class="brief-block"><h3>How it works</h3><ol class="brief-steps">' + steps + '</ol></div>' +
        '<div class="brief-col">' +
          '<div class="brief-block"><h3>What you get</h3><ul class="brief-list">' + outputs + '</ul></div>' +
          '<div class="brief-block"><h3>Good topics</h3><div class="brief-chips">' + topics + '</div></div>' +
          styleStrip +
        '</div>' +
      '</div>';
  }

  function openModal(skillId) {
    const brief = BRIEFS[skillId];
    if (!brief) return;
    state.lastFocused = document.activeElement;
    state.modalSkill = skillId;
    el.modalKicker.textContent = brief.kicker;
    el.modalTitle.textContent = brief.title;
    el.modalDesc.textContent = brief.desc;
    el.modalMeta.innerHTML = brief.meta.map((item) => '<span>' + escapeHtml(item) + '</span>').join('');
    el.modalBody.innerHTML = briefMarkup(skillId);
    el.modalCommand.textContent = brief.command;
    el.modalUse.innerHTML = escapeHtml(brief.useLabel) + ' <span aria-hidden="true">→</span>';
    el.modalUse.dataset.skill = skillId;
    el.modal.classList.add('is-open');
    el.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => el.modalClose.focus(), 30);
  }

  function closeModal() {
    if (!el.modal.classList.contains('is-open')) return;
    el.modal.classList.remove('is-open');
    el.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    const target = state.lastFocused;
    state.modalSkill = null;
    state.lastFocused = null;
    if (target && typeof target.focus === 'function' && target.isConnected) {
      target.focus({ preventScroll: true });
    }
  }

  function trapModalFocus(event) {
    if (event.key !== 'Tab') return;
    const card = $('.modal-card', el.modal);
    if (!card) return;
    const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', card)
      .filter((node) => node.offsetParent !== null || node === document.activeElement);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ── Nav highlight ──────────────────────────────────────────────────── */
  let navTick = false;
  function updateActiveNav() {
    navTick = false;
    const probe = window.scrollY + 150;
    const sections = [
      ['studio', el.studio.offsetTop],
      ['ideas', el.ideas.offsetTop],
      ['shelf', el.shelf.offsetTop],
    ];
    let active = 'studio';
    for (const [id, top] of sections) {
      if (probe >= top) active = id;
    }
    el.navLinks.forEach((link) => {
      const on = link.dataset.nav === active;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  function onScroll() {
    if (navTick) return;
    navTick = true;
    window.requestAnimationFrame(updateActiveNav);
  }

  /* ── Skill card selection ───────────────────────────────────────────── */
  function handleSkillCardKey(event, card) {
    if (event.target !== card) return;
    const order = ['map-shorts', 'lemo-opuscar'];
    const current = order.indexOf(card.dataset.skill);
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = order[(current + 1) % order.length];
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = order[(current - 1 + order.length) % order.length];
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectSkill(card.dataset.skill);
      return;
    }
    if (next) {
      event.preventDefault();
      selectSkill(next);
      const nextCard = $('.skill-card[data-skill="' + next + '"]');
      if (nextCard) nextCard.focus();
    }
  }

  /* ── Bind events ────────────────────────────────────────────────────── */
  function bindEvents() {
    // Skills
    el.skillCards.forEach((card) => {
      card.addEventListener('click', (event) => {
        if (event.target.closest('.skill-link')) return;
        selectSkill(card.dataset.skill);
      });
      card.addEventListener('keydown', (event) => handleSkillCardKey(event, card));
    });
    el.skillLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.stopPropagation();
        openModal(link.dataset.brief);
      });
    });

    // Topic
    el.topicInput.addEventListener('input', () => {
      state.topic = el.topicInput.value;
      clearTopicError();
      updateTopicCounter();
      autoGrowTopic();
      if (state.phase === 'idle') renderIdlePreview();
      scheduleSave();
    });
    el.topicInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        startGeneration();
      }
    });
    el.randomTopic.addEventListener('click', () => {
      if (state.phase === 'generating') {
        toast('A render is running — cancel it before changing the topic.', 'warn');
        return;
      }
      const pool = RANDOM_TOPICS.filter((topic) => topic !== el.topicInput.value.trim());
      const pick = pool[Math.floor(Math.random() * pool.length)] || RANDOM_TOPICS[0];
      setTopic(pick, { focus: true });
      if (state.phase === 'ready') resetPreview({ silent: true });
      pulseTopicPanel();
    });
    el.topicChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        if (state.phase === 'generating') {
          toast('A render is running — cancel it before changing the topic.', 'warn');
          return;
        }
        if (state.phase === 'ready') resetPreview({ silent: true });
        setTopic(chip.dataset.topic, { focus: true });
        pulseTopicPanel();
      });
    });

    // Fine-tune settings
    el.voiceSelect.addEventListener('change', () => {
      if (state.phase === 'generating') { updateFineControls(); toast('Settings are locked while a render is running.', 'warn'); return; }
      state.voice = el.voiceSelect.value;
      refreshSettings();
    });
    el.styleSelect.addEventListener('change', () => {
      if (state.phase === 'generating') { updateFineControls(); toast('Settings are locked while a render is running.', 'warn'); return; }
      state.style = el.styleSelect.value;
      refreshSettings();
    });
    el.lengthPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        if (state.phase === 'generating') { toast('Settings are locked while a render is running.', 'warn'); return; }
        state.length = pill.dataset.length;
        refreshSettings();
      });
    });
    el.captionsToggle.addEventListener('change', () => {
      if (state.phase === 'generating') { updateFineControls(); toast('Settings are locked while a render is running.', 'warn'); return; }
      state.captions = el.captionsToggle.checked;
      refreshSettings();
    });
    el.musicToggle.addEventListener('change', () => {
      if (state.phase === 'generating') { updateFineControls(); toast('Settings are locked while a render is running.', 'warn'); return; }
      state.music = el.musicToggle.checked;
      refreshSettings();
    });

    // Create / cancel
    el.createBtn.addEventListener('click', startGeneration);
    el.previewReset.addEventListener('click', () => resetPreview());

    // Ready-state playback
    el.playToggle.addEventListener('click', toggleVideoPlayback);
    el.resultVideo.addEventListener('click', toggleVideoPlayback);
    el.soundBtn.addEventListener('click', toggleSound);
    el.resultVideo.addEventListener('play', () => {
      if (state.phase === 'ready' && state.result && state.result.skill !== 'lemo-opuscar') {
        el.screenReady.classList.add('is-playing');
        el.playToggle.setAttribute('aria-label', 'Pause preview video');
      }
    });
    el.resultVideo.addEventListener('pause', () => {
      el.screenReady.classList.remove('is-playing');
      el.playToggle.setAttribute('aria-label', 'Play preview video');
    });
    el.resultVideo.addEventListener('loadedmetadata', () => {
      if (state.phase === 'ready' && state.result && state.result.skill !== 'lemo-opuscar') {
        updatePlaybackUI(el.resultVideo.currentTime || 0, el.resultVideo.duration, el.resultVideo.duration);
      }
    });
    el.resultVideo.addEventListener('timeupdate', () => {
      if (state.phase !== 'ready' || !state.result || state.result.skill === 'lemo-opuscar') return;
      updatePlaybackUI(el.resultVideo.currentTime, el.resultVideo.duration, el.resultVideo.duration);
    });
    el.resultVideo.addEventListener('ended', () => {
      el.screenReady.classList.remove('is-playing');
      el.playToggle.setAttribute('aria-label', 'Play preview video');
    });
    const playbackTrack = $('.playback-track', el.playbackBar);
    if (playbackTrack) {
      playbackTrack.addEventListener('click', (event) => {
        if (state.phase !== 'ready' || !state.result || state.result.skill === 'lemo-opuscar') return;
        const duration = el.resultVideo.duration;
        if (!duration || !Number.isFinite(duration)) return;
        const rect = playbackTrack.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        try { el.resultVideo.currentTime = ratio * duration; } catch (error) { /* ignore */ }
      });
    }

    // Ideas Lab
    el.ideasInput.addEventListener('input', () => {
      state.ideas = el.ideasInput.value;
      el.ideasInput.classList.remove('has-error');
      updateIdeasCounter();
      if (state.topics.length) el.topicsMeta.textContent = 'Ideas edited · generate to refresh';
      scheduleSave();
    });
    el.ideasExample.addEventListener('click', () => {
      state.exampleIndex = (state.exampleIndex + 1) % IDEA_EXAMPLES.length;
      state.ideas = IDEA_EXAMPLES[state.exampleIndex];
      el.ideasInput.value = state.ideas;
      updateIdeasCounter();
      scheduleSave();
      runIdeaGeneration({ withSkeleton: true, announce: false });
    });
    el.anglePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        if (state.ideasLoading) return;
        state.angle = pill.dataset.angle;
        syncPills();
        scheduleSave();
        runIdeaGeneration({ withSkeleton: true, announce: false });
      });
    });
    el.countPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        if (state.ideasLoading) return;
        state.count = Number(pill.dataset.count) === 3 ? 3 : 5;
        syncPills();
        scheduleSave();
        runIdeaGeneration({ withSkeleton: true, announce: false });
      });
    });
    el.generateBtn.addEventListener('click', () => runIdeaGeneration({ withSkeleton: true, announce: true }));
    el.topicList.addEventListener('click', async (event) => {
      const useBtn = event.target.closest('[data-use-topic]');
      if (useBtn) {
        useTopicFromLab(state.topics[Number(useBtn.dataset.useTopic)]);
        return;
      }
      const copyBtn = event.target.closest('[data-copy-topic]');
      if (copyBtn) {
        const topic = state.topics[Number(copyBtn.dataset.copyTopic)];
        if (!topic) return;
        const ok = await copyText(topic.title + '\n' + topic.hook);
        if (!ok) { toast('Clipboard is blocked here — select the text and copy it manually.', 'warn'); return; }
        copyBtn.classList.add('is-copied');
        copyBtn.innerHTML = ICONS.check;
        window.setTimeout(() => { copyBtn.classList.remove('is-copied'); copyBtn.innerHTML = ICONS.copy; }, 1600);
        toast('Topic and hook copied to clipboard.', 'success');
      }
    });

    // Shelf
    $$('[data-load-sample]').forEach((button) => button.addEventListener('click', loadSampleIntoPreview));
    $$('[data-use-sample]').forEach((button) => button.addEventListener('click', useSampleTopic));

    // Modal
    el.modalClose.addEventListener('click', closeModal);
    $$('[data-close-modal]', el.modal).forEach((node) => node.addEventListener('click', closeModal));
    el.modalUse.addEventListener('click', () => {
      const skillId = el.modalUse.dataset.skill || state.modalSkill;
      closeModal();
      if (!skillId) return;
      if (state.phase === 'generating' && state.skill !== skillId) {
        toast('A render is running — cancel it before switching skills.', 'warn');
        return;
      }
      selectSkill(skillId);
      el.studio.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
    document.addEventListener('keydown', (event) => {
      if (!el.modal.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
      } else {
        trapModalFocus(event);
      }
    });

    // Nav highlight
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  /* ── Init ───────────────────────────────────────────────────────────── */
  function init() {
    el.topicInput.value = state.topic;
    el.ideasInput.value = state.ideas;
    el.voiceSelect.value = state.voice;
    el.styleSelect.value = state.style;
    el.captionsToggle.checked = state.captions;
    el.musicToggle.checked = state.music;

    updateTopicCounter();
    updateIdeasCounter();
    autoGrowTopic();
    updateAspect();
    updateSkillsUI();
    syncPills();
    updateSettingsSummary();
    updateCreateSummary();
    renderPipeline();
    renderIdlePreview();
    setActiveScreen('idle');
    setPhase('idle');
    bindEvents();
    renderTopics(generateTopics(state.ideas, state.angle, state.count));
    updateActiveNav();

    // Re-apply the saved settings summary after initial render.
    updateSettingsSummary();
    updateCreateSummary();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
