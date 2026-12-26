// Result examples: creator screenshots and explicitly labelled illustrative samples.
(() => {
  'use strict';
  const data = window.SKILL_PREVIEW_DATA || {};
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const localImage = value => /^assets\/previews\/[a-z0-9][a-z0-9-]*\.webp$/.test(value || '');
  const sourceLink = value => /^https:\/\//.test(value || '') ? value : '';
  const arrow = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const preparation = {
    design: 'Share the page or design, its audience and a reference you like.',
    motion: 'Share the project or reference, the intended effect and where it will be shown.',
    writing: 'Share the topic, audience and any source material or draft.',
    docs: 'Share the files or material, the audience and the format you need.',
    coding: 'Share the project, the problem and any relevant error or expected behaviour.',
    workflow: 'Describe your goal, the material available and any constraints.'
  };
  const review = {
    design: 'Review the design against your brief and check it on the intended screen sizes.',
    motion: 'Preview the result and check timing, readability and the intended device.',
    writing: 'Check the output against your sources, and correct any unsupported claims.',
    docs: 'Open the finished file and check its content, formatting and calculations.',
    coding: 'Run or inspect the result and test the behaviour you asked for.',
    workflow: 'Review the result and check its assumptions before acting on it.'
  };
  // Curated workflows for the newest additions. Each pairing serves a specific task.
  const recentGuides = {
    'hyperframes': { steps: ['Share the script, video format, assets and delivery duration.', 'Build a short scene first. Confirm caption timing and layout before building the full video.', 'Preview the composition and check timing, audio and contrast before the final render.'], partner: 'motionmaxxing', why: 'Use Motionmaxxing to refine the pacing and transitions before HyperFrames renders the composition.', prompt: 'Use Motionmaxxing to storyboard a 20-second vertical demo of [feature]. Use HyperFrames to build the scenes and captions. Show a timed rough cut and flag any dense captions before rendering.' },
    'motionsites-web-builder': { steps: ['Share the landing-page brief, target action and one relevant design reference.', 'Plan a single motion focal point and the pages or sections that can remain static.', 'Open the page on desktop and mobile and test keyboard navigation and reduced motion.'], partner: 'playwright-mcp', why: 'Check which interactions and scroll effects actually work at both screen sizes.', prompt: 'Use MotionSites Web Builder to plan a landing page for [product]. Give it one animated hero focal point and a reduced-motion version. Use Playwright to test the primary action, scrolling and layout at phone and desktop widths.' },
    'prototype': { steps: ['State one design decision and the task someone must complete.', 'Build two clickable interpretations with realistic inputs, including an empty or error state.', 'Compare the options against the same user task and capture the trade-offs.'], partner: 'playwright-mcp', why: 'Compare real task completion, focus and layout instead of judging the screenshots alone.', prompt: 'Use Prototype to build two lightweight versions of [workflow] with the same data. Use Playwright to complete [user task] in both versions on a phone and desktop. Report the steps, friction and unresolved decision.' },
    'gemini-frontend-design': { steps: ['Share the current page or a short brief, audience, content and any visual references.', 'Ask for a visual direction and a working page; identify the screens and devices to cover.', 'Review the rendered page on desktop and phone, then request focused changes.'], partner: 'playwright-mcp', why: 'Check the finished page and its interactions in a browser.', prompt: 'Use Gemini Frontend Design to build [page] for [audience], then use Playwright to check the main interactions on desktop and phone. Show me the visual direction first.' },
    'motionmaxxing': { steps: ['Provide the product, audience, duration, format and available brand assets.', 'Ask for a concept and timed storyboard before producing the film.', 'Review a rendered draft for timing, legibility and sound; request revisions.'], partner: 'video-shotcraft', why: 'Review the shot sequence, pacing and sound of the draft.', prompt: 'Use Motionmaxxing to storyboard and make a [duration] launch film for [product]. Then use Video Shotcraft to review pacing and sound. Show the storyboard first.' },
    'contentskills': { steps: [], partner: 'video-shotcraft', why: 'Improve the hook, pacing and sound after reviewing the storyboard.', prompt: 'Use ContentSkills to storyboard a [duration] vertical video about [topic]. Use Video Shotcraft to review the hook and pacing. Show me the storyboard before rendering.' },
    'antialgorithm': { steps: ['Describe the product, audience, desired personality and ideas to avoid.', 'Ask for several distinct directions and reasons for each.', 'Shortlist the strongest options and check names and claims independently.'], partner: 'rubric', why: 'Compare the ideas against criteria you choose.', prompt: 'Use Antialgorithm to propose five distinct names for [product] for [audience]. Then use Rubric to compare them for clarity, memorability and fit; explain the tradeoffs.' },
    'ai-studio': { steps: ['Describe the story, page sections, audience and existing content or assets.', 'Ask for a sequence of scroll scenes before building the page.', 'Check the actual page at several scroll positions on phone and desktop, including reduced motion.'], partner: 'playwright-mcp', why: 'Check the scroll experience and page controls at different screen sizes.', prompt: 'Use AI Studio to build a scrolling page about [topic]. Plan the scenes first, then use Playwright to check scroll positions, controls and reduced motion on phone and desktop.' },
    'visualize': { steps: ['State the concept, learner level and the part that is difficult to understand.', 'Ask for a step-through visual, an explanation and a prediction or practice question.', 'Check the model and explanation against reliable subject sources before sharing.'], partner: 'factcheck', why: 'Check factual claims and identify assertions that need a source.', prompt: 'Use Visualize to create a step-through lesson on [concept] for [audience], with a prediction question. Use Factcheck to verify the explanation against reliable sources.' },
    'claude-shorts': { steps: ['Provide a short story, target length, aspect ratio and any character or audio assets.', 'Review the script and scene plan before rendering.', 'Watch the output and check captions, audio timing and vertical framing.'], partner: 'video-shotcraft', why: 'Refine story pacing and shot choices for the short.', prompt: 'Use Claude Shorts to plan a [duration] vertical cartoon about [story]. Use Video Shotcraft to review the shots and pacing before rendering, then check the captions.' },
    'sprite-stacking': { steps: ['Describe the object, pixel size, palette and intended game view.', 'Supply or request matching top, front, side and back pixel views.', 'Inspect the rotation for alignment, silhouette and consistent colours.'], partner: 'animation-styles', why: 'Choose and communicate a consistent pixel-art direction before creating the views.', prompt: 'Use Animation Styles to define a pixel-art direction for [object], then use Sprite Stacking to create matching views and a rotating preview. Check alignment and colours.' },
    'openmotion': { steps: ['Provide a reference or template, your own brand assets, format and desired duration.', 'Ask for a shot list and editable timeline; review the planned adaptation.', 'Preview and render the draft, then check transitions, timing and asset permissions.'], partner: 'video-shotcraft', why: 'Review the adapted shot sequence and pacing.', prompt: 'Use OpenMotion to adapt [reference] for [brand] with our own assets. Use Video Shotcraft to review the shot list and pacing before rendering; show me the plan first.' },
    'cinecode': { steps: ['Give the central idea, audience, length, aspect ratio and any approved assets.', 'Review the script and first scenes before building the full film.', 'Watch the render and check visual continuity, narration, sound and timing.'], partner: 'video-shotcraft', why: 'Improve the sequence and pacing of the film before the final render.', prompt: 'Use Cinecode to plan a [duration] film about [idea]. Use Video Shotcraft to critique the script and shot sequence, and show me the first scenes before the full render.' }
  };
  // The follow-up is chosen by task, so every catalog skill has a practical pairing.
  const pairingGroups = [
    { partner: 'playwright-mcp', action: 'check the resulting website on desktop and phone, including its main interactions', ids: 'break-ui ask-sonner web-animation-effects modern-web-guidance awwwards frontend-design emil-design-eng apple-design mobile-native web-artifacts-builder figma animate find-animation-opportunities review-animations improve-animations animation-performance gsap threejs webapp-testing animate-expo pick-ui-library prototype motionsites-web-builder agent-browser vercel-plugin website-from-inspiration matter-js anime-js mo-js flubber lottie-web rive-runtime animxyz ai-studio design-taste-frontend' },
    { partner: 'ui-ux-pro-max', action: 'choose a suitable visual direction and interface guidelines before building', ids: 'unslop jury design-dna design-inspiration theme-factory genjutsu impeccable taste gemini-frontend-design iphone-widget' },
    { partner: 'frontend-design', action: 'turn the chosen direction into a working interface', ids: 'algorithmic-art motion-design animation-vocabulary ui-ux-pro-max' },
    { partner: 'animation-styles', action: 'choose a visual style for the animation before producing it', ids: 'hairline line-art-animation lemo-opuscar slack-gif-creator hyperframes remotion-best-practices motion-canvas manim blender sprite-stacking' },
    { partner: 'video-shotcraft', action: 'review the shot sequence, pacing and sound of the video', ids: 'openchatcut motionmaxxing contentskills claude-shorts cartoon-shorts-kit openmotion cinecode' },
    { partner: 'hyperframes', action: 'use the resulting plan or material to make an editable short video', ids: 'video-shotcraft watch slideshow animation-styles' },
    { partner: 'factcheck', action: 'check factual claims against reliable sources and flag uncertainty', ids: 'weknora epistemic-deconstructor auto-empirical-research-skills econ-agent-skills deep-research llm-council econ-write tiktok-reader doc-coauthoring internal-comms last30days notebooklm marketing-psychology bluf mece visualize' },
    { partner: 'rubric', action: 'assess the result against clear criteria and identify the weakest part', ids: 'founder-pack discernment-nudge humanizer canvas-design pptx docx xlsx marketing-skills marketingskills caveman i-have-adhd teach antialgorithm premortem factcheck' },
    { partner: 'graphify', action: 'map relevant code and dependencies before changing the project', ids: 'ponytail rtk claudex-loop claudex-route codex-build codex-review reverse-engineer-anything gstack ralph-loop' },
    { partner: 'ponytail', action: 'make and verify a focused implementation after reviewing the evidence', ids: 'claude-hud graphify superpowers mcp-builder engineering harness2 context7 spec-kit claude-code-setup' },
    { partner: 'pdf', action: 'inspect the source document and verify the extracted material', ids: 'markitdown' },
    { partner: 'markitdown', action: 'turn the supplied source document into usable text before the main task', ids: 'pdf' },
    { partner: 'docx', action: 'put the checked result into a structured editable document', ids: 'skill-creator claude-mem find-skills chief-of-staff awesome-llm-apps claude-loops' },
    { partner: 'visualize', action: 'turn the concept into a step-by-step visual explanation', ids: 'anatomy diagram-design' },
    { partner: 'brand-guidelines', action: 'apply a consistent brand style to the final design', ids: 'brand-guidelines-placeholder' },
    { partner: 'canvas-design', action: 'apply the brand rules to a concrete visual design', ids: 'brand-guidelines' },
    { partner: 'codex-review', action: 'review the implementation and report actionable defects', ids: 'write-swift playwright-mcp' },
    { partner: 'deep-research', action: 'investigate the evidence before evaluating the claims', ids: 'rubric' }
  ];
  function catalogPairing(skill) {
    const group = pairingGroups.find(item => item.ids.split(' ').includes(skill.id) && item.partner !== skill.id);
    if (!group) return null;
    const partner = (window.SKILL_DATA?.skills || []).find(item => item.id === group.partner);
    if (!partner) return null;
    return { partner: partner.id, why: 'A useful follow-up is to ' + group.action + '.', prompt: skill.say + '\n\nThen use ' + partner.title + ' to ' + group.action + '. Show the result and explain any remaining issues.' };
  }
  function pairing(skill) {
    const curated = recentGuides[skill?.id] || catalogPairing(skill || {});
    const partner = curated && (window.SKILL_DATA?.skills || []).find(item => item.id === curated.partner);
    return partner ? `<div class="skill-pairing"><h3>Use it with ${esc(partner.title)}</h3><p>${esc(curated.why)} <a href="./shelf.html#skill=${encodeURIComponent(partner.id)}">View ${esc(partner.title)}</a></p><p><strong>Try both:</strong> ${esc(curated.prompt)}</p><button type="button" class="btn small" data-copy="${esc(curated.prompt)}">Copy combination prompt</button></div>` : '';
  }
  function guide(skill) {
    if (!skill || !skill.id || !skill.what || !Array.isArray(skill.useFor)) return '';
    const firstUse = skill.useFor[0] || skill.what;
    const curated = recentGuides[skill.id];
    return `<section class="skill-guide" aria-label="How to use ${esc(skill.title)}">
      <h3>How it works</h3>
      <div class="guide-map"><div><span>01 · YOUR GOAL</span><strong>${esc(firstUse)}</strong></div><div><span>02 · THE SKILL</span><strong>${esc(skill.what)}</strong></div><div><span>03 · YOUR CHECK</span><strong>${esc(review[skill.cat] || review.workflow)}</strong></div></div>
      ${skill.steps ? '' : curated ? `<h3>How to use, step by step</h3><ol class="guide-steps">${curated.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>` : `<h3>How to use, step by step</h3><ol class="guide-steps"><li><strong>Prepare for ${esc(firstUse.toLowerCase())}.</strong> ${esc(preparation[skill.cat] || preparation.workflow)} Check the installation instructions below if needed.</li><li><strong>Ask ${esc(skill.title)}.</strong> Copy its example prompt below and replace the details with your own task. The skill is intended to help with: ${esc(skill.what)}</li><li><strong>Check the result.</strong> ${esc(review[skill.cat] || review.workflow)} Ask for a revision if needed.</li></ol>`}
      ${pairing(skill)}
    </section>`;
  }
  function markup(id) {
    const preview = data[id];
    if (!preview || !Array.isArray(preview.images) || !preview.images.length || !preview.images.every(image => localImage(image.src))) return '';
    const image = preview.images[0];
    const credit = preview.credit && sourceLink(preview.credit.url) ? `<p class="example-credit">Example by <a href="${esc(preview.credit.url)}" target="_blank" rel="noopener noreferrer">${esc(preview.credit.name)}</a>${preview.credit.license ? ` · ${esc(preview.credit.license)}` : ''}</p>` : '';
    return `<figure class="skill-example" data-example-id="${esc(id)}" aria-label="Example result for ${esc(preview.title)}">
      <div class="example-bar"><h3>See the result</h3>${preview.images.length > 1 ? `<div class="example-options" role="group" aria-label="Example views">${preview.images.map((item, i) => `<button type="button" data-example-index="${i}" aria-pressed="${i === 0}">${esc(item.label)}</button>`).join('')}</div>` : ''}</div>
      <a class="example-image-link" data-example-link href="./${esc(image.src)}" target="_blank" rel="noopener" aria-label="Open the ${esc(preview.title)} example larger in a new tab"><img data-example-image src="./${esc(image.src)}" alt="${esc(image.alt)}" width="${Number(image.width) || 960}" height="${Number(image.height) || 600}" loading="lazy" decoding="async" fetchpriority="low"><span class="example-unavailable" hidden>Example image unavailable.</span></a>
      <figcaption aria-live="polite"><div><span class="example-kind">${esc(preview.label)}</span><p class="example-caption">${esc(preview.caption)}</p></div><a class="example-open" data-example-link href="./${esc(image.src)}" target="_blank" rel="noopener">Open larger ${arrow}</a></figcaption>
      ${credit}</figure>`;
  }
  function mount(root) {
    root.querySelectorAll('.skill-example').forEach(figure => {
      const preview = data[figure.dataset.exampleId];
      if (!preview) return;
      const image = figure.querySelector('[data-example-image]');
      const links = figure.querySelectorAll('[data-example-link]');
      let usedFallback = false;
      figure.addEventListener('click', event => {
        const button = event.target.closest('[data-example-index]');
        if (!button || !figure.contains(button)) return;
        const selected = preview.images[Number(button.dataset.exampleIndex)];
        if (!selected || !localImage(selected.src)) return;
        usedFallback = false;
        figure.querySelector('.example-kind').textContent = preview.label;
        figure.querySelector('.example-caption').textContent = preview.caption;
        const credit = figure.querySelector('.example-credit');
        if (credit) credit.hidden = false;
        figure.querySelectorAll('[data-example-index]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        image.hidden = false;
        figure.querySelector('.example-unavailable').hidden = true;
        image.alt = selected.alt;
        image.width = selected.width;
        image.height = selected.height;
        image.src = './' + selected.src;
        links.forEach(link => { link.href = './' + selected.src; });
      });
      image.addEventListener('error', () => {
        if (!usedFallback && localImage(preview.sampleSrc) && !image.getAttribute('src').endsWith(preview.sampleSrc)) {
          usedFallback = true;
          image.src = './' + preview.sampleSrc;
          image.alt = 'Illustrative sample output for ' + preview.title;
          image.width = 960;
          image.height = 600;
          links.forEach(link => { link.href = './' + preview.sampleSrc; });
          figure.querySelector('.example-kind').textContent = 'Sample output';
          figure.querySelector('.example-caption').textContent = 'A labelled illustration of the kind of result this skill helps create.';
          const credit = figure.querySelector('.example-credit');
          if (credit) credit.hidden = true;
          return;
        }
        image.hidden = true;
        figure.querySelector('.example-unavailable').hidden = false;
      });
    });
  }
  window.SkillPreviews = Object.freeze({ markup, mount, guide, pairing, ids: Object.freeze(Object.keys(data)) });
})();
