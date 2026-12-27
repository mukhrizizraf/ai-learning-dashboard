// AI Skill Shelf: the shelf page. Renders window.SKILL_DATA (skills.js).
(() => {
  'use strict';
  const D = window.SKILL_DATA;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  if (!D) { $('#groups').innerHTML = '<p class="empty"><strong>The skills did not load.</strong>Keep skills.js in the same folder as this page.</p>'; return; }

  const COMBINATIONS = [
    { title: 'Build a dashboard without generic AI styling', when: 'You have data or a dashboard idea and want an original, useful interface.',
      steps: [['ui-ux-pro-max', 'Choose a visual direction, layout, type and colours that suit the audience.'], ['frontend-design', 'Build the dashboard around the real data, decisions and user tasks.'], ['unslop', 'Review and polish generic layouts, copy, spacing and visual details.'], ['playwright-mcp', 'Check the dashboard and interactions at desktop and phone sizes.']],
      why: 'Design guidance, implementation, visual review and browser testing each cover a different part of the job.',
      prompt: 'Build a dashboard for [project and audience] using [data or files]. Its main purpose is [decisions users need to make]. Use ui-ux-pro-max to propose a visual direction, frontend-design to build it, unslop to review and improve generic-looking design, and Playwright Browser to test the result on desktop and phone. Use real data, label any sample data, and report what you tested. If a skill or browser tool is unavailable, tell me and suggest the closest available alternative.' },
    { title: 'Make a one-minute project video montage', when: 'You have project photos, footage or screen recordings and want a short edited video.',
      steps: [['hyperframes', 'Plan the 60-second timeline, arrange the supplied visuals and build an editable video.'], ['video-shotcraft', 'Improve shot order, pacing and sound using its video-production guidance.'], ['hyperframes', 'Preview and render the finished video, then check the result.']],
      why: 'HyperFrames provides the editable composition and render tools; Video Shotcraft adds practical pacing and shot guidance.',
      prompt: 'Create a 60-second montage for [project and audience] using my supplied files in [folder]. The message is [main message]; use [landscape or portrait] format. Use hyperframes to plan and build an editable timeline, and video-shotcraft to improve pacing, shot order and sound. Add concise captions, use only media I provide or have permission to use, render an MP4, and check the timing and readability. Ask for missing assets before inventing project facts. Tell me if either skill or a required tool is unavailable.' },
    { title: 'Polish and check a website', when: 'You have a site or app that needs a clearer design and a final browser check.',
      steps: [['modern-web-guidance', 'Check current browser, accessibility and platform guidance before editing.'], ['ui-ux-pro-max', 'Choose a fitting style, colours and type for the interface.'], ['unslop', 'Review the screen and make focused visual improvements.'], ['playwright-mcp', 'Open the result in a browser and check the main interactions.']],
      why: 'The stack moves from current constraints to design choices, then polish and a real browser check.',
      prompt: 'Improve this website in stages. First use modern-web-guidance to check current browser and accessibility guidance. Then use ui-ux-pro-max to choose a clear visual direction, use unslop to audit and polish the interface, and use Playwright Browser to check the finished page at desktop and phone widths. Show me the proposed direction before broad changes, and report what you checked.' },
    { title: 'Understand and fix an unfamiliar app', when: 'A program behaves strangely and you need to trace the cause before changing code.',
      steps: [['reverse-engineer-anything', 'Inspect the running app and record what it actually does.'], ['graphify', 'Map the code and trace the likely functions and dependencies.'], ['ponytail', 'Make the smallest complete fix that addresses the evidence.']],
      why: 'One skill gathers runtime evidence, one follows the code paths, and one keeps the repair focused.',
      prompt: 'Investigate this unfamiliar app before editing. Use reverse-engineer-anything to reproduce and record the behaviour, graphify to trace the relevant code paths, then Ponytail to propose the smallest complete fix. Show me the evidence and proposed change before making edits.' },
    { title: 'Take a panel study from method to paper', when: 'You have a panel-data research question and want a reproducible analysis and a paper draft.',
      steps: [['auto-empirical-research-skills', 'Find a suitable empirical workflow and method-specific skill.'], ['econ-agent-skills', 'Use the panel-data and academic-writing skills in this pack for the analysis and paper.']],
      why: 'The first step routes the research task; the next handles the analysis; the last ties the writing back to real results.',
      prompt: 'Help me take this panel-data study from method choice to a paper. Start with auto-empirical-research-skills to identify a suitable workflow. Use python-panel-data to plan the analysis and ask me to confirm the research question, data structure and design before estimation. Then use academic-paper-writer to draft from the actual code and results only; flag anything not yet established.' },
    { title: 'Turn a video reference into an explainer', when: 'You have a lecture or demo video and want to create a new short visual explanation from its key ideas.',
      steps: [['watch', 'Review available captions and timestamped frames to identify the key ideas.'], ['hyperframes', 'Build an original short video with titles, captions or charts from the approved outline.']],
      why: 'One skill helps understand the reference; the other turns the agreed outline into a rendered video.',
      prompt: 'Use watch to review this video and list its key ideas with timestamps. Propose an original 20-second explainer outline based on those ideas, show it to me, and after I approve use hyperframes to build and render it. Do not invent facts that are absent from the source.' }
  ];

  const BS = '\\';
  const cats = Object.fromEntries(D.categories.map(c => [c.id, c]));
  const collections = D.collections || [];
  const isNew = s => s.added && (Date.now() - new Date(s.added + 'T00:00:00').getTime()) < 30 * 864e5;
  // '3 Dec' (the year only when it is not this year); '' when a skill has no recorded date.
  const dateLabel = iso => { const d = new Date(iso + 'T00:00:00'); const o = { day: 'numeric', month: 'short' }; if (d.getFullYear() !== new Date().getFullYear()) o.year = 'numeric'; return d.toLocaleDateString('en-GB', o); };
  const dateText = s => s.added ? dateLabel(s.added) : '';
  const skills = [...D.skills];
  const dropLog = window.SKILL_DROP_LOG || [];
  const sourceBooks = new Map();
  for (const drop of dropLog) {
    for (const entry of drop.items) {
      const id = 'drop-' + entry.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      entry.bookId = id;
      if (!sourceBooks.has(id)) {
        sourceBooks.set(id, {
          id, title: entry.name, cat: entry.cat || drop.cat, icon: '📚', level: 'medium',
          what: entry.guidance, say: entry.prompt, useFor: [entry.guidance],
          added: drop.date, sourceEntry: entry, sourceDrop: drop,
          sourceExisting: Boolean(entry.skill && skills.some(skill => skill.id === entry.skill))
        });
      }
    }
  }
  const items = [...collections, ...skills, ...sourceBooks.values()];
  const searchAliases = {
    pptx: 'make slides, create a presentation, slide decks',
    docx: 'write a Word report, make a handout',
    xlsx: 'clean a spreadsheet, make a budget tracker',
    pdf: 'combine PDF files, join PDFs, extract PDF pages',
    notebooklm: 'turn notes into audio, create a podcast',
    contentskills: 'blotato sabrina ramonov video editor',
    watch: 'summarize a video, summarise a video, video transcript',
    hyperframes: 'make an explainer video, create a short video',
    unslop: 'polish a website, improve a web page',
    'webapp-testing': 'test a website, check a web form',
    'econ-agent-skills': 'analyse panel data, analyze panel data, write an economics paper',
  };
  function words(text) {
    return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/['’]/g, '').match(/[\p{L}\p{N}]+/gu) || [];
  }
  const fillerWords = new Set('a an the i im me my you can could would please want need how do to for of with in on into from and it this that these'.split(' '));
  const searchIndex = new Map(items.map(s => {
    const lessons = (s.lessons || []).flatMap(l => [l.title, l.summary]);
    const text = [s.title, s.id, s.what, s.say, searchAliases[s.id], cats[s.cat]?.label,
      ...(s.useFor || []), ...(s.members || []).flat(), ...lessons].join(' ');
    return [s, [...new Set(words(text))]];
  }));
  let searchTerms = [];
  let searchTimer;
  function setSearch(value) {
    state.q = value.trim();
    const queryWords = words(state.q);
    const taskWords = queryWords.filter(word => !fillerWords.has(word));
    searchTerms = taskWords.length ? taskWords : queryWords;
  }
  let storageAvailable = true;
  function readPreference(key, fallback) {
    try { return JSON.parse(localStorage.getItem('skill-shelf:' + key)) ?? fallback; }
    catch { return fallback; }
  }
  function savePreference(key, value) {
    try { localStorage.setItem('skill-shelf:' + key, JSON.stringify(value)); }
    catch { storageAvailable = false; $('#storage-note').textContent = 'Saving is available for this session only.'; }
  }
  const storedSaved = readPreference('saved', []);
  const saved = new Set(Array.isArray(storedSaved) ? storedSaved.filter(id => items.some(s => s.id === id)) : []);
  const preferredCat = readPreference('category', 'all');
  // lib: 'shelves' (by category) or 'drops' (by the day a skill was added, then by topic).
  const state = { lib: 'shelves', date: '', topic: 'all', cat: cats[preferredCat] ? preferredCat : 'all', q: '', easy: false, savedOnly: false, sort: readPreference('sort', 'name') === 'date' ? 'date' : 'name', view: readPreference('view', 'cards') === 'list' ? 'list' : 'cards' };
  const byName = (a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base', numeric: true });
  function compareSkills(a, b) {
    if (state.sort === 'date') {
      const aDate = /^\d{4}-\d{2}-\d{2}$/.test(a.added || '') ? a.added : '';
      const bDate = /^\d{4}-\d{2}-\d{2}$/.test(b.added || '') ? b.added : '';
      if (aDate !== bDate) return aDate < bDate ? 1 : -1;
    }
    return byName(a, b);
  }
  $('#sort-order').value = state.sort;
  $('#sort-note').hidden = state.sort !== 'date';
  $('#sort-order').addEventListener('change', event => {
    state.sort = event.target.value === 'date' ? 'date' : 'name';
    savePreference('sort', state.sort);
    $('#sort-note').hidden = state.sort !== 'date';
    renderShelf();
  });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Small line icons, only for the phone tab bar where labels are short.
  const P = { all: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z', design: 'M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A1.6 1.6 0 0 1 12 22Z',
    motion: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z', writing: 'M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z',
    docs: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z M14 2v6h6', coding: 'M16 18l6-6-6-6 M8 6l-6 6 6 6',
    workflow: 'M6 6h12v12H6z M9 9h6v6H9z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4' };
  const svg = (d, w = 16) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

  $('#combination-list').innerHTML = COMBINATIONS.map(combo => `<details class="combo"><summary><span><strong>${esc(combo.title)}</strong><small>${esc(combo.when)}</small></span><span class="combo-count">${new Set(combo.steps.map(step => step[0])).size} skills</span></summary><ol class="combo-steps">${combo.steps.map(([id, detail], i) => {
    const skill = items.find(item => item.id === id);
    return `<li class="combo-step"><span class="combo-n" aria-hidden="true">${i + 1}</span><div><button class="combo-skill" type="button" data-combo-skill="${esc(id)}">${esc(skill?.title || id)}</button><p>${esc(detail)}</p></div></li>`;
    }).join('')}</ol><p class="combo-why"><strong>Why these skills:</strong> ${esc(combo.why)}</p><div class="combo-prompt"><h4>Example prompt</h4><p>${esc(combo.prompt)}</p><div class="combo-actions"><button class="btn primary" type="button" aria-label="Copy prompt: ${esc(combo.title)}" data-copy="${esc(combo.prompt)}" data-done="Prompt copied. Change the bracketed details before sending.">Copy prompt</button></div></div></details>`).join('');

  // ---------- small helpers ----------
  function toast(msg) { const t = $('#toast'); t.hidePopover?.(); t.showPopover?.(); void t.offsetWidth; t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400); }
  async function copy(text, done) {
    try { await navigator.clipboard.writeText(text); }
    catch { const a = document.createElement('textarea'); a.value = text; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); if (!ok) { toast('Copy unavailable. Select the text and copy it manually.'); return; } }
    toast(done);
  }
  const pageUrl = () => location.href.split('#')[0];
  const levelLabel = s => s.lessons ? `${s.lessons.length} ideas` : s.members ? `${s.members.length} skills` : D.levels[s.level].label;
  function matches(s, anyCat = state.lib === 'drops') {
    if (state.savedOnly && !saved.has(s.id)) return false;
    if (!anyCat && state.cat !== 'all' && s.cat !== state.cat) return false;
    if (state.easy && s.level !== 'easy') return false;
    return searchTerms.every(term => searchIndex.get(s).some(word => word.startsWith(term)));
  }

  // ---------- category tabs (toolbar) and phone tab bar ----------
  // Tabs are built once; switching only moves the pill, so it can spring from the old tab to the new one.
  // Every skill has its own symbol (tabs and headings use the category symbol), so rows never look alike.
  // Skill symbols and colours live in toys.js, so the homepage cards use the same ones.
  const G = ShelfToys.G, SKILL_GLYPH = ShelfToys.SKILL_GLYPH;
  const glyphFor = s => G[SKILL_GLYPH[s.id]] || G.cube;
  const appIc = (cat, path) => `<span class="app-ic" data-cat="${cat}" aria-hidden="true">${svg(path || P[cat] || P.all, 19)}</span>`;
  // Category headings: a small 3D cube that turns non-stop.
  const headCube = cat => window.ShelfToys ? ShelfToys.toy(cat, 'head-toy') : '';
  let tabsBuilt = false;
  function renderTabs() {
    const list = [{ id: 'all', label: 'All categories', short: 'All' }, ...D.categories];
    if (!tabsBuilt) {
      const shelfItems = items.filter(item => !item.sourceExisting);
      $('#tabs').innerHTML = list.map(c => `<button class="tab" type="button" data-cat="${c.id}" aria-label="${esc(c.label)}" aria-current="false">${window.ShelfToys ? ShelfToys.toy(c.id, 'dock-toy') : appIc(c.id)}<span class="tab-label">${esc(c.short || c.label)}</span><span class="tab-count">${c.id === 'all' ? shelfItems.length : shelfItems.filter(s => s.cat === c.id).length}</span></button>`).join('');
      tabsBuilt = true;
    }
    const drops = state.lib === 'drops';
    document.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-current', String(!drops && b.dataset.cat === state.cat)));
    document.querySelectorAll('[data-lib]').forEach(b => {
      const on = b.dataset.lib === state.lib;
      if (b.closest('.lib-switch')) b.setAttribute('aria-pressed', String(on)); else if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    $('#shelf').dataset.lib = state.lib;
    document.querySelectorAll('[data-section]').forEach(b => {
      if (b.dataset.section === (state.savedOnly ? 'saved' : drops ? '' : 'library')) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-saved-count]').forEach(el => { el.textContent = saved.size; });
    $('#library-count').textContent = items.filter(item => !item.sourceExisting).length;
    $('#library-title').textContent = drops ? 'Drops' : state.savedOnly ? 'Saved skills' : state.cat === 'all' ? 'All skills' : cats[state.cat].label;
    $('#shelf').dataset.category = drops ? 'all' : state.cat;
    $('#location-label').textContent = state.savedOnly ? 'Saved' : 'Library';
    $('#library-description').textContent = '';
    if (!$('#detail').open) document.title = $('#library-title').textContent + ' · AI Skill Shelf';
  }
  addEventListener('resize', () => { if (tabsBuilt) renderTabs(); });
  document.fonts?.ready?.then(() => { if (tabsBuilt) renderTabs(); });

  // ---------- the shelf: grouped rows ----------
  // Every skill is a book: a cartoon cover with the skill symbol on a white badge and its name on a white label.
  // Covers take ten clearly different colours in grid order, so neighbouring books never look alike.
  const COVERS = ['#ff3b30', '#2f6bff', '#ffd60a', '#a259ff', '#ff8a00', '#4cc9ff', '#ff5fa2', '#1d1d1f', '#fff1c9', '#3a2fd6'];
  const DARK = new Set(['#2f6bff', '#a259ff', '#1d1d1f', '#3a2fd6']);
  const coverOf = new Map();
  let coverN = 0, prevC = '', prevC2 = '', groupC = [], cols = 4;
  const fixedC = s => (s && window.ShelfToys && ShelfToys.HOME_COVERS && ShelfToys.HOME_COVERS[s.id]) || '';
  function sourceImage(entry) {
    const example = entry?.example;
    const slug = example && (example.src || 'source-drop-' + example.image);
    return slug && /^[a-z0-9-]+$/.test(slug) ? `<img src="./assets/previews/${esc(slug)}.webp" alt="" loading="lazy" decoding="async">` : '';
  }
  // Columns the grid will have (same rule as .rows in shelf.css), so colours can also differ from the books above and below.
  function gridCols() {
    const ul = $('#groups .rows');
    if (ul) return getComputedStyle(ul).gridTemplateColumns.split(' ').length;
    const w = innerWidth;
    if (w <= 760) return w >= 520 ? 3 : 2;
    const gw = $('#groups').clientWidth || w;
    return Math.max(1, Math.floor((gw + 20) / (158 + 20)));
  }
  // Source screenshots belong in the detailed examples, not on book covers.
  // Reuse relevant illustrated artwork for source-only entries until each has its own icon.
  const sourceCoverArt = {
    'drop-affectui': 'frontend-design', 'drop-horizonx': 'gsap',
    'drop-libraries-dev': 'threejs', 'drop-bencho': 'animation-styles',
    'drop-boardui': 'prototype', 'drop-beui': 'ui-ux-pro-max',
    'drop-transitions-dev': 'animate', 'drop-uiarc-arc-ui': 'canvas-design',
    'drop-kobra': 'motion-design', 'drop-evilcharts': 'xlsx',
    'drop-read': 'docx', 'drop-five-design-checks': 'impeccable',
    'drop-animation-principles': 'animation-vocabulary', 'drop-antidraw': 'figma',
    'drop-app-deployment-workflow': 'vercel-plugin',
    'drop-motion': 'motion-design', 'drop-kokonut-ui': 'prototype',
    'drop-bklit-ui': 'xlsx', 'drop-manus': 'agent-browser'
  };
  const categoryCoverArt = {
    design: ['frontend-design', 'prototype', 'canvas-design', 'design-dna'],
    motion: ['animate', 'animation-styles', 'motion-design', 'gsap'],
    writing: ['docx', 'humanizer', 'doc-coauthoring', 'deep-research'],
    docs: ['docx', 'pptx', 'xlsx', 'pdf'],
    coding: ['engineering', 'webapp-testing', 'codex-review', 'playwright-mcp'],
    workflow: ['superpowers', 'skill-creator', 'graphify', 'find-skills']
  };
  const categoryArtFor = s => {
    const choices = categoryCoverArt[s.cat] || categoryCoverArt.workflow;
    const index = [...s.id].reduce((sum, c) => sum + c.codePointAt(0), 0) % choices.length;
    return choices[index];
  };
  const coverArt = s => window.SkillImages?.markup(s.id) ||
    window.SkillImages?.markup(s.sourceEntry?.skill) ||
    window.SkillImages?.markup(sourceCoverArt[s.id]) ||
    window.SkillImages?.markup(categoryArtFor(s)) || svg(glyphFor(s), 24);
  // Report only agent-specific setup instructions recorded in this catalog.
  function agentSetup(s) {
    const linked = s.sourceEntry?.skill && skills.find(item => item.id === s.sourceEntry.skill);
    const src = D.sources[(linked || s).src] || {};
    const tabs = src.setup || [];
    const names = tabs.map(tab => `${tab[0]} ${tab[1]}`).join(' ').toLowerCase();
    const claude = /claude/.test(names) || Boolean(src.mcp?.claude) || Boolean(src.plugin) || Boolean(s.builtIn);
    const codex = /codex/.test(names) || Boolean(src.mcp?.codex);
    if (claude && codex) return 'Claude Code & Codex setup';
    if (claude) return 'Claude Code setup listed';
    if (codex) return 'Codex setup listed';
    return 'Agent setup not specified';
  }
  const agentLabelMarkup = s => esc(agentSetup(s)).replace('Claude Code', '<span class="agent-name agent-claude">Claude Code</span>').replace('Codex', '<span class="agent-name agent-codex">Codex</span>');
  const agentSetupHtml = s => `<p class="agent-setup"><strong>${agentLabelMarkup(s)}</strong><span> Based on the setup instructions in this catalog; unlisted agents have not been confirmed.</span></p>`;
  const cardDescription = s => String(s.what || s.useFor?.[0] || '').trim().split(/(?<=[.!?])\s+/)[0];
  function row(s, i, next, list) {
    // Homepage books keep their colour; every other book takes the next colour that differs from its neighbours
    // left, right, above and below.
    let c = fixedC(s);
    const avoid = [prevC, prevC2, fixedC(next), groupC[i - cols], fixedC(list && list[i + cols])];
    if (!c) { let tries = 0; do { c = COVERS[coverN++ % COVERS.length]; } while (avoid.includes(c) && ++tries < 20); }
    prevC2 = prevC; prevC = c; groupC[i] = c; coverOf.set(s.id, c);
    const description = cardDescription(s);
    const agent = agentSetup(s);
    const added = s.added ? `Added ${dateText(s)}` : 'Date not recorded';
    return `<li style="--i:${i};--c:${c}"><button class="row book${DARK.has(c) ? ' dark' : ''}${c === '#1d1d1f' ? ' black' : ''}" type="button" data-skill="${esc(s.id)}" aria-label="${esc(s.title)}. ${esc(description)}. ${esc(agent)}. ${esc(added)}">
      <span class="badge skill-badge" aria-hidden="true">${coverArt(s)}</span>
      <span class="lbl"><span class="row-name">${esc(s.title)}</span><span class="row-description">${esc(description)}</span><span class="row-agent">${agentLabelMarkup(s)}</span><span class="row-date">${esc(added)}</span></span></button></li>`;
  }
  const miniBook = s => `<span class="mini-book" style="--c:${coverOf.get(s.id) || COVERS[0]}" aria-hidden="true"><span>${window.SkillImages?.markup(s.id, false) || svg(glyphFor(s), 19)}</span></span>`;
  function renderShelf() {
    clearTimeout(searchTimer);
    coverN = 0; prevC = ''; prevC2 = ''; cols = gridCols();
    const drops = state.lib === 'drops';
    const found = items.filter(s => matches(s) && (!s.sourceExisting || (state.savedOnly && saved.has(s.id))) && (!drops || (s.added && !s.sourceEntry)));
    $('#surprise').disabled = !found.some(s => !s.lessons);
    $('#surprise').title = $('#surprise').disabled ? 'No matching skills. Change your filters to try again.' : 'Choose a skill from your current results';
    const sourceDrops = drops && !state.easy ? matchingSourceDrops() : [];
    const logCount = sourceDrops.reduce((total, drop) => total + drop.items.length, 0);
    const result = logCount ? dropCount(found.length + logCount, 'recommendation')
      : `${dropCount(found.length, 'skill')}${state.q ? ' found' : ''}`;
    if ($('#result').textContent !== result) $('#result').textContent = result;
    const hasFilters = state.easy || (!drops && state.cat !== 'all');
    $('#reset-filters').hidden = found.length ? !state.q && !hasFilters : !state.q || !hasFilters;
    if (!found.length && !logCount) {
      const noSaved = state.savedOnly && !saved.size;
      const hint = noSaved ? 'Tap the bookmark on any skill to save it.' : state.q
        ? 'Try fewer words, a skill name, or a task like “make slides”.' : 'Try another category or clear your filters.';
      const action = noSaved ? 'Browse skills' : state.q ? 'Clear search' : 'Clear filters';
      const buttonId = state.q && !noSaved ? 'clear-search' : 'clear';
      $('#groups').innerHTML = `<div class="empty">${svg(noSaved ? 'M6 3h12v18l-6-4-6 4Z' : G.search)}<strong>${noSaved ? 'Keep your favourites here' : 'No matching skills'}</strong>${hint}<br><button class="btn" type="button" id="${buttonId}">${action}</button></div>`;
      return;
    }
    if (drops) { $('#groups').innerHTML = dropsHtml(found, sourceDrops); watchRows(); return; }
    $('#groups').innerHTML = D.categories.map(c => {
      const list = found.filter(s => s.cat === c.id).sort(compareSkills);
      if (!list.length) return '';
      return `<section class="group" data-cat="${c.id}" aria-labelledby="g-${c.id}"><div class="group-head">${headCube(c.id)}<h2 id="g-${c.id}">${esc(c.label)}</h2><span>${list.length}</span></div><ul class="rows">${(groupC = [], list.map((s, i) => row(s, i, list[i + 1], list))).join('')}</ul></section>`;
    }).join('');
    watchRows();
  }
  // One skill in the Drops list: what it is, the prompt to copy, and a button for the install steps.
  function dropCard(s, i) {
    coverOf.set(s.id, COVERS[i % COVERS.length]);
    const preview = window.SKILL_PREVIEW_DATA?.[s.id];
    const image = preview?.images?.[0];
    const imageSafe = image && /^assets\/previews\/[a-z0-9][a-z0-9-]*\.webp$/.test(image.src);
    const pairing = window.SkillPreviews?.pairing(s) || '';
    return `<li class="drop-card"><button class="drop-top" type="button" data-skill="${esc(s.id)}" aria-label="Open ${esc(s.title)}">${miniBook(s)}<span><b>${esc(s.title)}</b><small>${esc(levelLabel(s))} · ${esc(cats[s.cat].label)}</small></span></button>
      <p class="drop-what">${esc(s.what)}</p>
      ${imageSafe ? `<figure class="drop-example"><img src="./${esc(image.src)}" alt="${esc(image.alt)}" loading="lazy" decoding="async"><figcaption>${esc(preview.label)} · ${esc(preview.caption)}${preview.credit && /^https:\/\//.test(preview.credit.url || '') ? ` · <a href="${esc(preview.credit.url)}" target="_blank" rel="noopener noreferrer">${esc(preview.credit.name)}</a>` : ''}</figcaption></figure>` : ''}
      ${pairing ? `<details class="drop-pairing"><summary>Suggested skill combination</summary>${pairing}</details>` : ''}
      ${s.say ? `<div class="drop-say"><strong>Prompt</strong><p>“${esc(s.say)}”</p><button class="btn small primary" type="button" data-copy="${esc(s.say)}" data-done="Prompt copied! Change the details, then paste it into Claude.">Copy prompt</button></div>` : ''}
      <button class="btn small" type="button" data-skill="${esc(s.id)}">${s.lessons ? 'See the ideas' : 'How to install'}</button></li>`;
  }
  // Drops: one day at a time (newest first). Under the date: the video(s) its skills came from, topic chips, then the books.
  const dropCount = (n, label) => `${n} ${label}${n === 1 ? '' : 's'}`;
  const dropLink = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  function matchingSourceDrops() {
    return dropLog.map(drop => {
      const matches = entry => {
        const tokens = words([drop.title, drop.by, entry.name, entry.mode, entry.guidance].join(' '));
        return searchTerms.every(term => tokens.some(token => token.startsWith(term)));
      };
      return { ...drop, items: drop.items.filter(matches) };
    }).filter(drop => drop.items.length);
  }
  function dropPractice(example) {
    if (!example) return '';
    const slug = example.src || `source-drop-${example.image}`;
    if (!/^[a-z0-9-]+$/.test(slug)) return '';
    const src = `./assets/previews/${slug}.webp`;
    return `<section class="drop-practice">
      <h3>See an example</h3>
      <figure>
        <a href="${src}" target="_blank" rel="noopener noreferrer" aria-label="Open example image larger"><img src="${src}" alt="${esc(example.alt)}" loading="lazy" decoding="async"></a>
        <figcaption>${esc(example.label)}${example.credit ? ` · ${dropLink(example.credit, 'Source')}` : ''}</figcaption>
      </figure>
      <p><strong>Use with</strong> ${esc(example.withSkill)}</p>
      <p>${esc(example.prompt)}</p>
      <button class="btn small" type="button" data-copy="${esc(example.prompt)}" data-done="Combination prompt copied.">Copy combination prompt</button>
    </section>`;
  }
  function sourceEntryContent(entry) {
    return `<div class="source-entry">
      <h3>What it does</h3>
      <p>${esc(entry.guidance)}</p>
      ${dropPractice(entry.example)}
      <details class="drop-install">
        <summary>How to install and use</summary>
        ${entry.access ? `<p>${esc(entry.access)}</p>` : ''}
        ${entry.command && entry.installHint ? `<p>${esc(entry.installHint)}</p><pre><code>${esc(entry.command)}</code></pre><button class="btn small" type="button" data-copy="${esc(entry.command)}" data-done="Install command copied.">Copy install command</button>` : entry.command ? `<ol>
          <li>Install <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">Node.js</a> if needed. Open PowerShell on Windows or Terminal on a Mac.</li>
          <li>${entry.projectInstall ? 'Open your project folder in the terminal and run this command.' : 'Run this command, then choose your coding agent when asked. The -g option installs for your user account.'}
            <pre><code>${esc(entry.command)}</code></pre>
            <button class="btn small" type="button" data-copy="${esc(entry.command)}" data-done="Install command copied. Paste it into your terminal.">Copy install command</button>
          </li>
          <li>Start a new agent session, open your project and use the prompt below. Follow any project setup requirements in the source.</li>
        </ol>` : `<p>Follow the linked provider instructions to access this product.</p>`}
        <p><strong>Try this prompt</strong></p>
        <p>${esc(entry.prompt)}</p>
        <button class="btn small" type="button" data-copy="${esc(entry.prompt)}" data-done="Prompt copied. Replace the bracketed details.">Copy prompt</button>
      </details>
      <p>${dropLink(entry.url, 'Open original source')}</p>
      ${entry.skill && items.some(s => s.id === entry.skill) ? `<button class="btn small" type="button" data-skill="${esc(entry.skill)}">Open existing shelf guide</button>` : ''}
    </div>`;
  }
  function sourceDropHtml(drop) {
    const label = drop.source === 'TikTok' ? 'Watch original TikTok' : 'Open GitHub repository';
    const content = `<ul class="source-books">${drop.items.map(entry => {
      const image = coverArt({ id: entry.bookId, cat: entry.cat || drop.cat, sourceEntry: entry });
      return `<li><button class="source-book" type="button" data-skill="${esc(entry.bookId)}" aria-label="Open ${esc(entry.name)}">
        <span class="source-book-art">${image || '<span aria-hidden="true">✦</span>'}</span>
        <span class="source-book-title">${esc(entry.name)}</span>
        <span class="source-book-type">${esc(entry.mode)}</span>
        <span class="source-book-action">Explore <span aria-hidden="true">↗</span></span>
      </button></li>`;
    }).join('')}</ul>`;
    return `<article class="drop-log">
      <p class="drop-log-source">${esc([drop.source, drop.by].filter(Boolean).join(' · '))}</p>
      <h3>${esc(drop.title)}</h3>
      ${drop.url ? `<p class="drop-video">${dropLink(drop.url, label)}</p>` : ''}
      ${drop.note ? `<p>${esc(drop.note)}</p>` : ''}
      ${drop.relationship ? `<div class="drop-relationship"><strong>${esc(drop.relationship.label)}</strong><p>${esc(drop.relationship.detail)}</p></div>` : ''}
      ${drop.title === 'Eight agent-building patterns' ? '<p><a class="agent-inline-link" href="./agents.html">Build your first agent &rarr;</a></p>' : ''}
      ${drop.compact ? `<details${state.q ? ' open' : ''}><summary>${dropCount(drop.items.length, 'recommendation')}</summary>${content}</details>` : content}
    </article>`;
  }

  function dropsHtml(found, sourceDrops) {
    const dates = [...new Set([...found.map(s => s.added), ...sourceDrops.map(drop => drop.date)])].sort().reverse();
    if (!dates.includes(state.date)) state.date = dates[0];
    const day = found.filter(s => s.added === state.date);
    const logged = sourceDrops.filter(drop => drop.date === state.date);
    const topics = D.categories.filter(c => day.some(s => s.cat === c.id) || logged.some(drop => drop.items.some(entry => (entry.cat || drop.cat) === c.id)));
    if (state.topic !== 'all' && !topics.some(c => c.id === state.topic)) state.topic = 'all';
    const list = day.filter(s => state.topic === 'all' || s.cat === state.topic).sort(compareSkills);
    const countOn = (date, cat = 'all') => {
      const inTopic = entry => cat === 'all' || entry.cat === cat;
      const shelfCount = found.filter(s => s.added === date && inTopic(s)).length;
      const loggedCount = sourceDrops.filter(drop => drop.date === date)
        .reduce((total, drop) => total + drop.items.filter(entry => cat === 'all' || (entry.cat || drop.cat) === cat).length, 0);
      return shelfCount + loggedCount;
    };
    const countLabel = date => dropCount(countOn(date), sourceDrops.some(drop => drop.date === date) ? 'recommendation' : 'skill');
    const groupedSkills = [...new Set(list.map(skill => skill.drop || ''))].map(id => {
      const group = list.filter(skill => (skill.drop || '') === id);
      const video = (D.drops || {})[id];
      const link = video?.url?.startsWith('https://') ? dropLink(video.url, 'Watch original TikTok') : '';
      return `<article class="drop-log">
        <p class="drop-log-source">${esc(video ? 'TikTok · ' + video.by : 'From the shelf')}</p>
        <h3>${esc(video?.title || 'More skills added on this date')}</h3>
        ${link ? `<p class="drop-video">${link}</p>` : ''}
        <ul class="drop-list">${group.map(dropCard).join('')}</ul>
      </article>`;
    }).join('');
    const chip = (n, label, on, attr, val) => `<button class="drop-chip" type="button" data-${attr}="${esc(val)}" aria-pressed="${on}">${esc(label)} · ${n}</button>`;
    groupC = [];
    return `<section class="drops" aria-label="Skills by the day they were added">
      <div class="drop-dates" role="group" aria-label="Day added">${dates.map(d => `<button class="drop-date" type="button" data-drop-date="${d}" aria-pressed="${d === state.date}"><b>${esc(dateLabel(d))}</b><span>${countLabel(d)}</span></button>`).join('')}</div>
      <div class="drop-head" style="--dh:${['#ff3b30', '#2f6bff', '#ffd60a', '#a259ff', '#ff8a00', '#ff5fa2'][dates.indexOf(state.date) % 6]}"><h2 aria-label="${esc(dateLabel(state.date))}"><span class="dh-num" aria-hidden="true">${+state.date.slice(8, 10)}</span><span class="dh-mon" aria-hidden="true">${new Date(state.date + 'T00:00:00').toLocaleDateString('en-GB', { month: 'short' })}${new Date(state.date + 'T00:00:00').getFullYear() !== new Date().getFullYear() ? ' ' + state.date.slice(0, 4) : ''}</span></h2><span>${countLabel(state.date)}</span></div>
      <div class="drop-topics" role="group" aria-label="Topic">${chip(countOn(state.date), 'All', state.topic === 'all', 'drop-topic', 'all')}${topics.map(c => chip(countOn(state.date, c.id), c.label, state.topic === c.id, 'drop-topic', c.id)).join('')}</div>
      ${logged.map(drop => ({ ...drop, items: drop.items.filter(entry => state.topic === 'all' || (entry.cat || drop.cat) === state.topic) })).filter(drop => drop.items.length).map(sourceDropHtml).join('')}
      ${groupedSkills}</section>`;
  }
  // Shelf boards: mark the first and last book of every visual row so the board gets its end caps.
  // If the column count changed (window resized), colours are dealt again so no two books above each other match.
  function watchRows() {
    const uls = document.querySelectorAll('#groups .rows');
    if (!uls.length) return;
    const n = getComputedStyle(uls[0]).gridTemplateColumns.split(' ').length;
    if (n !== cols) { cols = n; renderShelf(); return; }
    uls.forEach(ul => { const lis = [...ul.children]; lis.forEach((li, i) => { li.classList.toggle('edge-l', i % n === 0); li.classList.toggle('edge-r', i % n === n - 1 || i === lis.length - 1); }); });
  }
  let rowsTimer = 0;
  addEventListener('resize', () => { clearTimeout(rowsTimer); rowsTimer = setTimeout(watchRows, 120); });

  // Arriving from a homepage category card: that card morphs into this category's heading.
  window.addEventListener('pagereveal', e => {
    const cat = new URLSearchParams(location.search).get('cat');
    if (!e.viewTransition || !cat) return;
    const head = document.querySelector(`.group[data-cat="${cat}"] .group-head`);
    if (!head) return;
    head.style.viewTransitionName = 'cat-card';
    e.viewTransition.finished.catch(() => {}).finally(() => { head.style.viewTransitionName = ''; });
  });

  // ---------- install steps, written out so nobody has to open GitHub ----------
  function install(s) {
    const src = D.sources[s.src] || {};
    if (src.setup) return { setup: src.setup, url: src.url };
    if (src.mcp) return { mcp: src.mcp, url: src.url };
    if (src.plugin) return { plugin: src.plugin, url: src.url };
    if (!src.repo) return { none: s.src };
    const folders = s.members ? s.members.map(m => m[0]) : [s.id];
    const slug = src.repo.replace('/', '-');
    const base = src.dir ? src.dir + '/' : '';
    const winBase = src.dir ? src.dir + BS : '';
    const git = `https://github.com/${src.repo}.git`;
    const zip = `https://github.com/${src.repo}/archive/refs/heads/${src.branch}.zip`;
    const folderUrl = src.root ? src.url : `https://github.com/${src.repo}/tree/${src.branch}/${base}${s.members ? '' : s.id}`.replace(/\/$/, '');
    let ask, mac, win, unzipped;
    if (src.root) {
      ask = `Install the ${s.id} skill: clone ${src.url} into ~/.claude/skills/${s.id}. Then tell me how to use it.`;
      mac = `git clone --depth 1 ${git} ~/.claude/skills/${s.id}`;
      win = `git clone --depth 1 ${git} "$HOME${BS}.claude${BS}skills${BS}${s.id}"`;
      unzipped = `${src.repo.split('/')[1]}-${src.branch}`;
    } else {
      ask = s.members
        ? `Install these skills from ${src.url}: copy the folders ${folders.join(', ')} from ${src.dir ? `its ${src.dir} folder` : 'the top of the repo'} into ~/.claude/skills. Then tell me how to use them.`
        : `Install the ${s.id} skill from ${folderUrl} into ~/.claude/skills/${s.id}. Then tell me how to use it.`;
      const macCopy = folders.length > 1
        ? `for s in ${folders.join(' ')}; do cp -R /tmp/${slug}/${base}$s ~/.claude/skills/; done`
        : `cp -R /tmp/${slug}/${base}${folders[0]} ~/.claude/skills/`;
      mac = [`rm -rf /tmp/${slug}`, `git clone --depth 1 ${git} /tmp/${slug}`, 'mkdir -p ~/.claude/skills', macCopy].join('\n');
      const tmp = `"$env:TEMP${BS}${slug}`;
      const winCopy = folders.length > 1
        ? `foreach ($s in ${folders.map(f => `'${f}'`).join(',')}) { Copy-Item -Recurse -Force ${tmp}${BS}${winBase}$s" "$HOME${BS}.claude${BS}skills${BS}" }`
        : `Copy-Item -Recurse -Force ${tmp}${BS}${winBase}${folders[0]}" "$HOME${BS}.claude${BS}skills${BS}"`;
      win = [`Remove-Item -Recurse -Force ${tmp}" -ErrorAction SilentlyContinue`, `git clone --depth 1 ${git} ${tmp}"`,
        `New-Item -ItemType Directory -Force "$HOME${BS}.claude${BS}skills" | Out-Null`, winCopy].join('\n');
      unzipped = `${src.repo.split('/')[1]}-${src.branch}/${base}${s.members ? '…' : s.id}`;
    }
    return { ask, mac, win, zip, unzipped, folderUrl, url: src.url, repo: src.repo };
  }

  function installHtml(s) {
    const i = install(s);
    if (i.none) {
      const text = i.none === 'claudeapp' ? 'This one already comes with the Claude app. Nothing to install.'
        : i.none === 'plugin' ? 'This one comes in a Claude Code plugin. In Claude Code, type <code>/plugin</code>, find it in the list, install from there.'
        : 'No public download is listed for this skill.';
      return `<h3>How to install</h3><p class="note" style="margin-top:0">${text}</p>`;
    }
    const block = (code, label) => `<pre class="code">${esc(code)}</pre><div class="code-row"><button class="btn small" type="button" data-copy="${esc(code)}" data-done="${esc(label)}">Copy</button></div>`;
    const ways = i.setup
      ? i.setup.map(([id, label, note, code, done]) => [id, label, `<p>${esc(note)}</p>${block(code, done || 'Copied! Now paste it into a terminal.')}`])
      : i.mcp
      ? [['claude', 'Claude Code', `<p>Needs Node.js and Chrome. Run this in a terminal, then reopen Claude Code. This connects a browser tool.</p>${block(i.mcp.claude, 'Copied! Now paste it into a terminal.')}`],
         ['codex', 'Codex', `<p>Needs Node.js and Chrome. Run this in a terminal, then reopen Codex. Ask it to use the Playwright browser tools.</p>${block(i.mcp.codex, 'Copied! Now paste it into a terminal.')}`]]
      : i.plugin
      ? [['ask', 'In Claude Code', `<p>Type these two lines into Claude Code, one at a time.</p>${block(i.plugin.join('\n'), 'Copied! Now paste it into Claude Code.')}`],
         ['term', 'Terminal', `<p>Or run this in a terminal. It'll ask you a few questions.</p>${block('npx claude-mem install', 'Copied! Now paste it into a terminal.')}`]]
      : [['ask', 'Ask Claude Code', `<p>The easiest way. Paste it into Claude Code and it copies the files for you. Done.</p>${block(i.ask, 'Copied! Now paste it into Claude Code.')}`],
         ['win', 'Windows', `<p>Paste into PowerShell. You'll need Git. No Git? Use Ask Claude Code instead.</p>${block(i.win, 'Copied! Now paste it into PowerShell.')}`],
         ['mac', 'Mac or Linux', `<p>Paste into Terminal. You'll need Git.</p>${block(i.mac, 'Copied! Now paste it into Terminal.')}`],
         ['app', 'Claude app', s.builtIn ? '<p>Already in the Claude app. Nothing to install.</p>'
           : `<p>Download the ZIP, unzip it, and open <code>${esc(i.unzipped)}</code>. Zip ${s.members ? 'each skill folder you want' : 'that one folder'}, then upload it in the Claude app under Settings, Capabilities, Skills.</p><a class="btn" href="${esc(i.zip)}" download>Download the ZIP</a>`]];
    return `<h3>How to install</h3>
      <div class="ways" role="tablist" aria-label="Ways to install">${ways.map(([id, label], n) => `<button class="way" type="button" role="tab" data-way="${id}" aria-selected="${n === 0}">${label}</button>`).join('')}</div>
      ${ways.map(([id, , body], n) => `<div class="way-panel" role="tabpanel" data-panel="${id}" ${n ? 'hidden' : ''}>${body}</div>`).join('')}
      ${i.folderUrl || i.url ? `<p class="repo">GitHub: <code>${esc(i.folderUrl || i.url)}</code><button class="btn small" type="button" data-copy="${esc(i.folderUrl || i.url)}" data-done="GitHub link copied!">Copy link</button></p>` : ''}`;
  }

  // ---------- detail sheets: a 3D pop-up ----------
  const cube = cat => `<div class="cube-wrap" data-cat="${cat}" aria-hidden="true"><div class="cube">${Array.from({ length: 6 }, () => `<i>${svg(P[cat] || P.all, 26)}</i>`).join('')}</div></div>`;
  let lastClick = null;                      // where the visitor clicked, so the window flies out from there
  function openSheet(id, push) {
    const d = $('#detail');
    d.dataset.skill = id;
    const r = lastClick?.getBoundingClientRect?.();
    if (r) {
      d.style.setProperty('--fx', `${Math.round(r.left + r.width / 2 - innerWidth / 2)}px`);
      d.style.setProperty('--fy', `${Math.round(r.top + r.height / 2 - innerHeight / 2)}px`);
      d.style.setProperty('--fr', `${r.left + r.width / 2 < innerWidth / 2 ? 14 : -14}deg`);
    }
    d.classList.remove('closing');
    const item = items.find(x => x.id === id);
    if (item) document.title = item.title + ' · AI Skill Shelf';
    const inside = d.open;   // moving between books replaces the entry, so close goes back to the shelf
    if (!inside) d.showModal();
    d.scrollTop = 0;
    if (push && location.hash !== '#skill=' + id) history[inside ? 'replaceState' : 'pushState'](inside ? history.state : { skillShelfSheet: true }, '', '#skill=' + id);
  }
  function closeSheet(d) {
    if (!d.open) return;
    if (reduced) { d.close(); return; }
    d.classList.add('closing');
    setTimeout(() => { d.classList.remove('closing'); d.close(); }, 240);
  }
  // A clip loads only when someone presses play, straight from its creator's site. If the network
  // or an antivirus blocks that server, the card says so and the prompt below still works.
  const clipIllustrations = {'Shape morphing through UI states':'morph', 'Landing page 3D scroll':'scroll', 'Real-time 3D template':'gallery', 'Motion design showreel template':'showreel', 'HTML app demo skill':'demo', 'TasteSkill dashboard showcase':'dashboard', 'Cinetic skill launch film':'launch', 'Product film with Remotion':'product'};
  function clip(l) {
    if (!l.video) return '';
    const fallback = clipIllustrations[l.title] ? `./assets/previews/prompt-motion-${clipIllustrations[l.title]}-illustration.webp` : '';
    return `<div class="clip"><video preload="none" controls playsinline loop muted ${l.poster ? `poster="${esc(l.poster)}"` : ''} ${fallback ? `data-fallback-poster="${fallback}"` : ''} src="${esc(l.video)}" aria-label="${esc(l.title)} clip"></video>
      <p class="clip-blocked" hidden>The creator's preview is unavailable. The image shown is an AI-generated illustration; the original clip may also be unavailable. The prompt below is still available.</p></div>`;
  }
  function openCollection(c, push) {
    $('#detail').dataset.cat = c.cat;
    const li = list => list.map(x => `<li>${esc(x)}</li>`).join('');
    const credit = l => {
      const who = String(l.source || '').replace(/^Prompt Motion\s*·\s*/, '');
      const name = l.creatorUrl ? `<a href="${esc(l.creatorUrl)}" target="_blank" rel="noopener noreferrer">${esc(who)}</a>` : esc(who);
      return `By ${name}, via Prompt Motion. The video and prompt are theirs, all credit to them.`;
    };
    $('#detail-body').innerHTML = `<div class="sheet">
      <div class="sheet-top">${miniBook(c)}<div><h2 id="d-title">${esc(c.title.charAt(0) + c.title.slice(1).toLowerCase())}</h2><p class="sheet-sub">${c.lessons.length} ideas, each with its clip and the exact prompt or install command</p></div><button class="close" type="button" data-close aria-label="Close">×</button></div>
      <p class="lead">${esc(c.what)}</p>
      ${window.SkillPreviews?.markup(c.id) || ''}
      <div class="ideas">${c.lessons.map((l, i) => `<article class="idea">
        <div class="idea-head"><span class="idea-n">${i + 1}</span><div><h3>${esc(l.title)}</h3><p class="idea-credit">${credit(l)}</p></div></div>
        ${clip(l)}
        <p class="idea-sum">${esc(l.summary)}</p>
        ${l.prompt ? `<div class="prompt-box"><div class="prompt-top"><strong>The prompt</strong><button class="btn small primary" type="button" data-copy="${esc(l.prompt)}" data-done="Prompt copied! Now paste it into Claude.">Copy prompt</button></div><pre class="prompt-text">${esc(l.prompt)}</pre></div>` : ''}
        ${l.install ? `<div class="prompt-box"><div class="prompt-top"><strong>Install this skill</strong><button class="btn small primary" type="button" data-copy="${esc(l.install)}" data-done="Copied. Paste it into ${l.install.startsWith('/') ? 'Claude Code' : 'a terminal'}.">Copy</button></div><pre class="code">${esc(l.install)}</pre><p class="note">${l.install.startsWith('/') ? 'Type these into Claude Code, one line at a time.' : 'Paste into a terminal. It needs Node.js.'}</p></div>` : ''}
        <details class="lesson"><summary><strong>What to learn and try</strong></summary><h4>What to learn</h4><ul>${li(l.takeaways)}</ul><h4>Try it</h4><ol>${li(l.actions)}</ol></details>
      </article>`).join('')}</div>
      <div class="sheet-foot"><button class="btn" type="button" data-share="${esc(c.id)}">Copy the link, share with friends</button></div></div>`;
    openSheet(c.id, push);
    window.SkillPreviews?.mount($('#detail-body'));
    // Show the "blocked" note if a clip fails to load.
    $('#detail-body').querySelectorAll('.clip video').forEach(v => {
      const blocked = () => { if (v.dataset.fallbackPoster) v.poster = v.dataset.fallbackPoster; v.parentElement.querySelector('.clip-blocked').hidden = false; v.parentElement.classList.add('is-blocked'); };
      v.addEventListener('error', blocked, { once: true });
      // If even the preview image cannot load, say so straight away instead of showing a black box.
      const poster = v.getAttribute('poster');
      if (poster) { const probe = new Image(); probe.onerror = blocked; probe.src = poster; }
    });
  }
  function openSkill(id, push = true) {
    const s = items.find(x => x.id === id);
    if (!s) return;
    if (s.sourceEntry) {
      $('#detail').dataset.cat = s.cat;
      const c = ShelfToys.color(s.id);
      $('#detail').style.setProperty('--a', c.a);
      $('#detail').style.setProperty('--b', c.b);
      $('#detail-body').innerHTML = `<div class="sheet">
        <div class="sheet-top">${miniBook(s)}<div><h2 id="d-title">${esc(s.title)}</h2><p class="sheet-sub">${esc(s.sourceEntry.mode)}</p></div><button class="close" type="button" data-close aria-label="Close">×</button></div>
        ${s.sourceDrop.url ? `<p class="note">${dropLink(s.sourceDrop.url, s.sourceDrop.source === 'TikTok' ? 'Watch original TikTok' : 'Open source collection')}</p>` : ''}
        ${agentSetupHtml(s)}
        ${sourceEntryContent(s.sourceEntry)}
        <div class="sheet-foot"><button class="btn" type="button" data-save="${esc(s.id)}" aria-pressed="${saved.has(s.id)}">${saved.has(s.id) ? 'Saved' : 'Save skill'}</button><button class="btn" type="button" data-share="${esc(s.id)}">Share skill</button></div>
      </div>`;
      openSheet(s.id, push);
      return;
    }
    if (s.lessons) { openCollection(s, push); return; }
    const src = D.sources[s.src] || { name: 'Unknown' };
    $('#detail').dataset.cat = s.cat;
    { const c = ShelfToys.color(s.id); $('#detail').style.setProperty('--a', c.a); $('#detail').style.setProperty('--b', c.b); }
    $('#detail-body').innerHTML = `<div class="sheet">
      <div class="sheet-top">${miniBook(s)}<div><h2 id="d-title">${esc(s.title)}</h2><p class="sheet-sub">${esc(cats[s.cat].label)}, ${esc(D.levels[s.level].label.toLowerCase())}, from ${esc(src.name)}${isNew(s) ? ', new this month' : ''}${s.added ? `, added ${esc(dateText(s))}` : ''}</p></div><button class="close" type="button" data-close aria-label="Close">×</button></div>
      <p class="lead">${esc(s.what)}</p>
      ${agentSetupHtml(s)}
      ${s.drop && D.drops?.[s.drop]?.url?.startsWith('https://') ? `<p class="note">Source video: <a href="${esc(D.drops[s.drop].url)}" target="_blank" rel="noopener noreferrer">Watch original TikTok ↗</a></p>` : ''}
      ${window.SkillPreviews?.markup(s.id) || ''}
      ${window.SkillPreviews?.guide(s) || ''}
      <h3>Best for</h3><ul class="uses">${s.useFor.map(u => `<li>${esc(u)}</li>`).join('')}</ul>
      ${s.steps ? `<h3>How to use, step by step</h3><p class="note" style="margin-top:0">From ${esc(s.stepsFrom)}.</p><ol class="uses">${s.steps.map(([t, d, line]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}${line ? `<pre class="code">${esc(line)}</pre><div class="code-row"><button class="btn small" type="button" data-copy="${esc(line)}" data-done="Copied! Now paste it into your agent.">Copy</button></div>` : ''}</li>`).join('')}</ol>` : ''}
      <h3>Example prompt to try</h3><p class="note">Copy this example and change the details to match your own project.</p><div class="say"><p>“${esc(s.say)}”</p><button class="btn primary" type="button" data-copy="${esc(s.say)}">Copy</button></div>
      <p class="note">${esc(D.levels[s.level].hint)} ${src.usageNote ? esc(src.usageNote) : src.mcp ? 'After connecting, ask Claude Code or Codex to use the Playwright browser tools.' : `In Claude Code you can also type <code>/${esc(s.members ? s.members[0][0] : s.id)}</code> to start it right away.`}</p>
      ${installHtml(s)}
      ${s.members ? `<h3>What's inside this pack</h3><ul class="members">${s.members.map(([n, t]) => `<li><code>/${esc(n)}</code><br>${esc(t)}</li>`).join('')}</ul>` : ''}
      <div class="sheet-foot"><button class="btn" type="button" data-save="${esc(s.id)}" aria-pressed="${saved.has(s.id)}">${saved.has(s.id) ? 'Saved' : 'Save skill'}</button><button class="btn" type="button" data-share="${esc(s.id)}">Share skill</button></div></div>`;
    openSheet(s.id, push);
    window.SkillPreviews?.mount($('#detail-body'));
  }
  $('#detail').addEventListener('close', () => {
    $('#detail').querySelectorAll('video').forEach(v => v.pause());
    document.title = $('#library-title').textContent + ' · AI Skill Shelf';
    const opener = [...document.querySelectorAll('.row')].find(b => b.dataset.skill === $('#detail').dataset.skill);
    (opener || $('#shelf')).focus({ preventScroll: true });
    if (location.hash.startsWith('#skill=')) {
      if (history.state?.skillShelfSheet) history.back();
      else history.replaceState(null, '', location.pathname + location.search);
    }
  });
  document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) closeSheet(d); }));

  // ---------- events ----------
  let lastSurprise = null;
  function render() { renderTabs(); renderShelf(); }
  function clearSearch() {
    $('#q').value = '';
    setSearch('');
  }
  function clearFilters() {
    state.cat = 'all'; state.easy = false;
    clearSearch(); $('#easy').checked = false;
    savePreference('category', 'all'); updateCategoryUrl(); render();
  }
  function updateCategoryUrl() {
    const url = new URL(location.href);
    if (state.cat === 'all') url.searchParams.delete('cat');
    else url.searchParams.set('cat', state.cat);
    history.replaceState(history.state, '', url);
  }

  // A swipe on the books selects the adjacent tab. The strip itself scrolls normally.
  const shelf = $('#shelf');
  const phoneWidth = matchMedia('(max-width: 760px)');
  let swipeStart;
  let swiped = false;
  shelf.addEventListener('pointerdown', e => {
    swiped = false;
    swipeStart = undefined;
    if (phoneWidth.matches && !state.savedOnly && state.lib === 'shelves' && e.pointerType === 'touch' && e.isPrimary) {
      swipeStart = { id: e.pointerId, x: e.clientX, y: e.clientY };
    }
  });
  shelf.addEventListener('pointercancel', () => { swipeStart = undefined; });
  shelf.addEventListener('pointerup', e => {
    if (swipeStart?.id !== e.pointerId) return;
    const dx = e.clientX - swipeStart.x;
    const dy = e.clientY - swipeStart.y;
    swipeStart = undefined;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.8) return;

    // Some browsers dispatch a click after a touch sequence on a button.
    swiped = true;
    const current = $('#tabs [aria-current="true"]');
    const next = dx < 0 ? current.nextElementSibling : current.previousElementSibling;
    if (!next) return;
    next.click();
    next.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  });
  shelf.addEventListener('click', e => {
    if (!swiped || e.detail === 0) return;
    swiped = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  document.addEventListener('click', e => {
    const t = e.target.closest('button, a'); if (!t) return;
    if (t.id === 'open-combinations') $('#combinations').showModal();
    else if (t.id === 'open-motion-lab') $('#motion-lab').showModal();
    else if (t.dataset.motionSkill) {
      $('#motion-lab').close();
      lastClick = $('#open-motion-lab');
      openSkill(t.dataset.motionSkill);
    }
    else if (t.hasAttribute('data-motion-replay')) {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        t.animate(
          [{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)', offset: 0.55 }, { transform: 'translateY(0)' }],
          { duration: 350, easing: 'cubic-bezier(.22,1,.36,1)' }
        );
      }
    }
    else if (t.dataset.comboSkill) { $('#combinations').close(); lastClick = t; openSkill(t.dataset.comboSkill); }
    else if (t.dataset.lib) { state.lib = t.dataset.lib; state.savedOnly = false; render(); window.scrollTo({ top: 0, behavior: 'instant' }); }
    else if (t.dataset.dropDate || t.dataset.dropTopic) {
      if (t.dataset.dropDate) { state.date = t.dataset.dropDate; state.topic = 'all'; } else state.topic = t.dataset.dropTopic;
      renderShelf();
      // The strip was redrawn: keep keyboard focus on the same chip and keep it in view.
      const again = document.querySelector(t.dataset.dropDate ? `[data-drop-date="${state.date}"]` : `[data-drop-topic="${state.topic}"]`);
      again?.focus({ preventScroll: true }); again?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' });
    }
    else if (t.dataset.view) {
      state.view = t.dataset.view; $('#shelf').dataset.view = state.view;
      savePreference('view', state.view);
      document.querySelectorAll('[data-view][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
      watchRows();
    }
    else if (t.dataset.save) {
      const id = t.dataset.save;
      if (saved.has(id)) saved.delete(id); else saved.add(id);
      savePreference('saved', [...saved]);
      const inSheet = !!t.closest('dialog');
      render();
      if (inSheet) { t.textContent = saved.has(id) ? 'Saved' : 'Save skill'; t.setAttribute('aria-pressed', String(saved.has(id))); }
      else {
        const replacement = [...document.querySelectorAll('.save-skill')].find(b => b.dataset.save === id);
        if (replacement) replacement.focus({ preventScroll: true });
        else $('#shelf').focus({ preventScroll: true });
      }
      toast(storageAvailable ? (saved.has(id) ? 'Skill saved' : 'Skill removed from saved') : 'Saved for this session. Device storage is unavailable.');
    }
    else if (t.dataset.section) {
      state.savedOnly = t.dataset.section === 'saved'; state.lib = 'shelves'; clearFilters();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    else if (t.id === 'surprise') {
      const options = items.filter(s => !s.lessons && matches(s));
      const fresh = options.filter(s => s.id !== lastSurprise);
      const pool = fresh.length ? fresh : options;
      if (!pool.length) return;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      lastSurprise = chosen.id; lastClick = t; openSkill(chosen.id);
    }
    else if (t.dataset.skill) { lastClick = t; openSkill(t.dataset.skill); }
    else if (t.dataset.cat) { state.lib = 'shelves'; state.cat = t.dataset.cat; savePreference('category', state.cat); updateCategoryUrl(); render(); window.scrollTo({ top: 0, behavior: 'instant' }); }
    else if (t.dataset.copy !== undefined) copy(t.dataset.copy, t.dataset.done || 'Copied! Now paste it into Claude.');
    else if (t.dataset.share) copy(pageUrl() + '#skill=' + t.dataset.share, 'Link copied! Send it to a friend.');
    else if (t.dataset.way) {
      const sheet = t.closest('.sheet');
      sheet.querySelectorAll('.way').forEach(b => b.setAttribute('aria-selected', String(b === t)));
      sheet.querySelectorAll('.way-panel').forEach(p => { p.hidden = p.dataset.panel !== t.dataset.way; });
    }
    else if (t.hasAttribute('data-close')) closeSheet(t.closest('dialog'));
    else if (t.id === 'clear-search') { clearSearch(); renderShelf(); $('#q').focus(); }
    else if (t.id === 'clear' || t.id === 'reset-filters') { if (state.savedOnly && !saved.size) state.savedOnly = false; clearFilters(); $('#q').focus(); }
    else if (t.id === 'open-guide' || t.hasAttribute('data-guide')) $('#guide').showModal();
    else if (t.id === 'share-page') copy(pageUrl(), 'Link copied!');
  });
  $('#q').addEventListener('input', e => {
    setSearch(e.target.value);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderShelf, 180);
  });
  $('#easy').addEventListener('change', e => { state.easy = e.target.checked; renderShelf(); });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest('input, textarea, [contenteditable="true"]') && !document.querySelector('dialog[open]')) { e.preventDefault(); $('#q').focus(); }
    if (e.key === 'Escape' && e.target === $('#q') && state.q) { e.preventDefault(); clearSearch(); renderShelf(); }
    if (e.target.matches('.way') && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      e.preventDefault(); const ways = [...e.target.parentElement.querySelectorAll('.way')];
      const n = e.key === 'Home' ? 0 : e.key === 'End' ? ways.length - 1 : (ways.indexOf(e.target) + (e.key === 'ArrowRight' ? 1 : -1) + ways.length) % ways.length;
      ways[n].focus(); ways[n].click();
    }
  });
  window.addEventListener('hashchange', () => { const m = /^#skill=([\w-]+)/.exec(location.hash); if (m) openSkill(m[1], false); else if ($('#detail').open) $('#detail').close(); });

  // ---------- start ----------
  const askedCat = new URLSearchParams(location.search).get('cat');   // from the homepage category cards
  if (cats[askedCat]) state.cat = askedCat;
  $('#shelf').dataset.view = state.view;
  document.querySelectorAll('[data-view][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
  savePreference('view', state.view);
  if (location.hash === '#saved') state.savedOnly = true;
  { const m = /^#drops(?:=(\d{4}-\d\d-\d\d))?$/.exec(location.hash); if (m) { state.lib = 'drops'; if (m[1]) state.date = m[1]; } }
  render();
  const start = /^#skill=([\w-]+)/.exec(location.hash);
  if (start) openSkill(start[1], false);
  else if (location.hash === '#guide') $('#guide').showModal();
})();
