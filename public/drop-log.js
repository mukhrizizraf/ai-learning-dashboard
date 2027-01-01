(() => {
  const uiCredit = 'https://vt.tiktok.com/ZSGgcWqxQ/';
  const practices = {
    'affectUI': ['affectui', 'Agent workflow showing how run controls and approvals follow task state', 'BoardUI for the dashboard shell', 'Use BoardUI for the dashboard shell and affectUI for a React 19 agent run panel. Wire queued, running, failed and approval-required states to mock data, then show where the real events connect.'],
    'HorizonX': ['horizonx', 'Shader background on a dark canvas', 'Transitions.dev for small state changes', 'Use one HorizonX background behind the hero of [site]. Use Transitions.dev for menu open and close. Keep copy readable, show a static reduced-motion state, and keep the background out of the rest of the page.'],
    'Libraries.dev': ['libraries-dev', 'Three-dimensional characters for an interface', 'affectUI for agent state', 'Build an agent status card with affectUI. Use one Libraries.dev effect only while work is running, provide a static alternative, and remove the effect when the state becomes completed or failed.'],
    'Bencho': ['bencho', 'Interactive stack of overlapping product cards', 'Playwright for interaction checks', 'Use one available Bencho card stack for [collection]. Preserve keyboard controls and a single-card phone layout. Use Playwright to test selection, focus and the reduced-motion state.'],
    'BoardUI': ['boardui', 'Analytics dashboard showing multiple chart and metric cards', 'EvilCharts for one specialised chart', 'Use BoardUI for the sidebar, filters and KPI cards. Add one EvilCharts time-series chart for [metric], driven by the same date range. Show loading, empty and error states with example data.'],
    'beUI': ['beui', 'Animated web bookshelf component', 'Transitions.dev for coordinated states', 'Use one beUI component for [interaction]. Apply a matching Transitions.dev entrance and exit on the web version, preserve keyboard focus, and verify reduced motion.'],
    'Transitions.dev': ['transitions-dev', 'Before and after view of a transition added to a web app', 'Arc UI for component structure', 'Use Arc UI for the dialog and Transitions.dev for its opening and dismissal. Keep focus restoration, Escape and reduced motion working. Show the states and run a keyboard check.'],
    'UIArc (Arc UI)': ['uiarc', 'Arc UI card with an animated colour surface', 'Playwright for responsive verification', 'Use the Arc skill to choose two components for a [feature] screen. Wire them to realistic data and use Playwright to check keyboard navigation and narrow layouts.'],
    'Kobra': ['kobra', 'Motion carousel showing destination cards', 'beUI for supporting controls', 'Use Kobra for one keyboard-accessible carousel in [page]. Use beUI for the surrounding buttons only if the visual tokens match. Keep the carousel usable with touch and reduced motion.'],
    'EvilCharts': ['evilcharts', 'Dashboard with ring, bar and flow charts', 'BoardUI for the dashboard shell', 'Build a BoardUI dashboard and use one EvilCharts chart to answer [question]. Include units and a text summary. Check the tooltip and the empty-state path with realistic sample data.']
  };
  const examples = {
    ...Object.fromEntries(Object.entries(practices).map(([name, [image, alt, withSkill, prompt]]) =>
      [name, { image, alt, withSkill, prompt, credit: uiCredit, label: 'Original TikTok demo frame' }])),
    'Read': {
      image: 'read-skill', alt: 'Video illustration showing a book and extracted concepts',
      label: 'Original TikTok illustration', credit: 'https://vt.tiktok.com/ZSGbSTros/',
      withSkill: 'Skill Creator for reviewing the drafted instructions',
      prompt: 'Use Read on [my document] to draft a skill for [goal]. Then use Skill Creator to review whether its instructions are clear and testable. Show the draft before saving.'
    },
    'Taste Skill': {
      image: 'design-stack', alt: 'Video illustration of interface design review',
      label: 'Original TikTok illustration', credit: 'https://vt.tiktok.com/ZSGbkecj3/',
      withSkill: 'Playwright to check the working page',
      prompt: 'Use Taste Skill to build [page] for [audience]. Then use Playwright to check the primary task, mobile layout and keyboard navigation.'
    },
    'Five design checks': {
      image: 'design-patterns', alt: 'Video illustration of a repeated card layout',
      label: 'Original TikTok illustration', credit: 'https://vt.tiktok.com/ZSGgLSRRB/',
      withSkill: 'Impeccable for a concrete redesign',
      prompt: 'Review [page] against the five design checks, then use Impeccable to improve the areas where the current choices weaken hierarchy or usability.'
    },
    'HyperFrames': {
      src: 'hyperframes-creator', alt: 'HyperFrames creator example of an animated composition',
      label: 'Creator example', credit: 'https://github.com/heygen-com/hyperframes',
      withSkill: 'Motionmaxxing + Animation Principles',
      prompt: 'Use Animation Principles to plan anticipation and follow-through for a 20-second vertical explainer. Use Motionmaxxing to time the beats and HyperFrames to render a draft with readable captions. Show the storyboard first.'
    },
    'Motionmaxxing': {
      src: 'motionmaxxing-after', alt: 'Motionmaxxing example of a polished motion-graphics composition',
      label: 'Creator example', credit: 'https://github.com/Tejashmakwana/motionmaxxing',
      withSkill: 'HyperFrames for the render',
      prompt: 'Review this HyperFrames storyboard with Motionmaxxing. Pick one focal action per beat and improve the holds, easing and transitions. Show before and after at three timestamps and keep the caption text unchanged.'
    },
    'Animation Principles': {
      image: 'animation-principles', alt: 'Three storyboard frames showing a ball stretch, squash and rebound',
      label: 'Illustrative motion study',
      withSkill: 'Motionmaxxing for timing + HyperFrames for the render',
      prompt: 'Use universal-tool to storyboard a ball bouncing onto a button. Show the stretch before contact, squash on impact and rebound. Use Motionmaxxing to choose timing and HyperFrames to render a short review clip.'
    },
    'Antidraw': {
      image: 'antidraw', alt: 'Antidraw canvas with code-based design previews',
      label: 'Official product demo', credit: 'https://antidraw.com/',
      withSkill: 'Arc UI components + Playwright',
      prompt: 'In Antidraw on macOS, prototype a [feature] using Arc UI components. Add a working empty state and form submission, export the React code, then use Playwright to check the main interaction on mobile and desktop.'
    },
    'MotionSites': {
      src: 'motionsites-creator', alt: 'Creator examples of MotionSites animated landing pages',
      label: 'Creator example', credit: 'https://github.com/Motionsites-AI/claude-skill',
      withSkill: 'Playwright for the motion and mobile check',
      prompt: 'Use MotionSites Web Builder to plan a landing page for [product], with a single animated focal point and a static reduced-motion version. Then use Playwright to check scrolling, navigation and mobile performance.'
    },
    'grill-with-docs': {
      image: 'engineering-spec', alt: 'Example spec showing a decision, glossary term, and measurable acceptance criteria',
      label: 'Illustrative engineering sample',
      withSkill: 'domain-modeling + to-spec',
      prompt: 'Use grill-with-docs to resolve the user and state rules for [feature]. Apply domain-modeling to settle the terms, then use to-spec to write a draft with measurable acceptance criteria. Show it before publishing.'
    },
    'to-tickets': {
      image: 'engineering-tickets', alt: 'Example plan showing vertical tickets and their dependencies',
      label: 'Illustrative engineering sample',
      withSkill: 'to-spec + implement',
      prompt: 'Take the approved spec for [feature]. Use to-tickets to break it into small vertical slices, identify which are blocked, and show the first slice that implement can ship. Keep the draft local.'
    },
    'tdd': {
      image: 'engineering-tdd', alt: 'Red, green and refactor outcomes for a single tested feature',
      label: 'Illustrative engineering sample',
      withSkill: 'diagnosing-bugs + code-review',
      prompt: 'Use diagnosing-bugs to reproduce [bug] and identify a minimal case. Use TDD to pin it down with one failing test, make it pass, and refactor only if needed. Use code-review to check failure states and test evidence.'
    },
    'prototype': {
      src: 'prototype-visual-20261211', alt: 'Three alternative mobile layouts for the same travel booking task',
      label: 'Illustrative layout study',
      withSkill: 'grill-with-docs for the question + Playwright for the check',
      prompt: 'Use grill-with-docs to identify the most uncertain interaction in [feature]. Use matt-pocock-prototype to build a disposable HTML demo with two approaches. Use Playwright to compare which one completes the task with fewer steps.'
    }
  };
  const setup = {
    'affectUI': ['npx skills add flohoeller/affectui --skill affectui -g', 'Use affectUI to review [project] and suggest one free component for [task]. Show the component and its setup before changing the project.'],
    'Libraries.dev': ['npx skills add Jakubantalik/Libraries.dev --skill libraries-dev -g', 'Use libraries-dev to review [project] and suggest one effect for [interaction]. Explain the package and placement before applying it.'],
    'BoardUI': ['npx skills add BoardUI/boardui --skill boardui -g', 'Use BoardUI to design a dashboard for [audience] showing [metrics]. Plan the layout and states before adding components.'],
    'beUI': ['npx skills add starc007/ui-components --skill beui -g', 'Use beUI to find a free component for [interaction]. Show how it works on mobile and with reduced motion.'],
    'Transitions.dev': ['npx skills add Jakubantalik/transitions.dev --skill transitions-dev -g', 'Use transitions-dev to add a subtle entrance and exit to [component]. Explain the timing and include reduced motion.'],
    'HyperFrames': ['npx skills add heygen-com/hyperframes --skill hyperframes -g', 'Use HyperFrames to storyboard a 20-second vertical explainer about [topic]. Show the scene plan and captions before rendering.'],
    'Motionmaxxing': ['npx skills add Tejashmakwana/motionmaxxing --skill motionmaxxing -g', 'Use Motionmaxxing to review the timing, transitions and focal point of [video or storyboard]. Give specific changes for each scene.'],
    'Animation Principles': ['npx skills add dylantarre/animation-principles --skill universal-tool -g', 'Use universal-tool to apply anticipation, timing and follow-through to [animation]. Show the planned movement before implementing it.'],
    'Read': ['npx skills add psabbagh/read-skill --skill read -g', 'Use Read to study [my EPUB, PDF or article]. Extract the methods with references and draft a reusable skill for [goal]. Show me the draft before saving.'],
    'MotionSites': ['npx skills add Motionsites-AI/claude-skill -g', 'Use MotionSites Web Builder to plan a landing page for [product] with one meaningful animated focal point and a reduced-motion version.']
  };
  const access = {
    'HorizonX': 'Open the site and choose an asset or connect its MCP according to the provider instructions. Premium assets need a subscription.',
    'Bencho': 'Open a component on the site and follow its access instructions. The Bencho Skill comes with Pro through its MCP connection.',
    'Kobra': 'Open the site, choose a component and follow the install instructions on that component page. Some components require Pro.',
    'EvilCharts': 'Open a chart on the site and follow that chart’s React installation instructions. The chart example specifies its dependencies.',
    'Antidraw': 'Open the official GitHub releases, download the macOS build matching your Mac, install it and sign in to the supported coding agent. The official app currently supports macOS.',
    'Figma MCP': 'Open the official Figma MCP documentation and follow the connection steps for your coding agent and Figma account.',
    'Playwright': 'Open the Playwright Browser skill card for the MCP connection commands for your agent.',
    'Five design checks': 'Watch the linked video and use the review prompt on a page you want to improve.',
    'UIArc (Arc UI)': 'In a React project with shadcn configured, run the command below to install the Arc skill for Claude Code in that project. For other agents, follow the Arc AI documentation.'
  };
  const item = (name, mode, guidance, url, skill, command, prompt) => ({
    name, mode, guidance, url, skill, example: examples[name],
    command: command || setup[name]?.[0] || (name === 'UIArc (Arc UI)' ? 'npx shadcn@latest add https://uiarc.dev/r/arc-skill.json' : ''),
    prompt: prompt || setup[name]?.[1] || examples[name]?.prompt || `Use ${name} for [your task]. ${guidance} Show the result and explain the next step.`,
    access: access[name] || '',
    projectInstall: name === 'UIArc (Arc UI)'
  });
  const ui = [
    item('affectUI', 'Standalone skill + React 19', 'Use the free affectUI skill for guidance. Add only the components you need through shadcn. Pro components require a key.', 'https://www.affectui.com/docs/agent-skill'),
    item('HorizonX', 'Design assets and optional MCP', 'Pick the UI kit, shader or component you need. Check which assets the subscription covers.', 'https://horizonx.so/'),
    item('Libraries.dev', 'Standalone skill + selected package', 'The free libraries-dev skill can review a project on its own. Add only the effect or model package you decide to use.', 'https://libraries.dev/skill'),
    item('Bencho', 'Individual component or Pro MCP', 'Use available React components individually. The official Bencho Skill comes through Bencho Pro MCP and requires a key.', 'https://bencho.dev/skill'),
    item('BoardUI', 'Standalone skill + project setup', 'The BoardUI skill teaches the catalog. Initialize BoardUI in the target React project when using its components, then add what you need.', 'https://www.boardui.com/blog/best-ui-design-skills-for-claude-code-and-codex'),
    item('beUI', 'Standalone skill + selected component', 'Use the free beui skill for guidance and add the selected component to the matching React, Next.js or React Native project.', 'https://beui.dev/docs/ai-agents'),
    item('Transitions.dev', 'Separate skills or one transition', 'Start with transitions-dev. Add transitions-ds, transitions-polish or transitions-ui-generation for the task at hand. You can also copy a transition on its own.', 'https://transitions.dev/skill.html'),
    item('UIArc (Arc UI)', 'Standalone skill + optional MCP', 'The free Arc skill works as local guidance. Add one component through shadcn. MCP is optional and Pro items require access.', 'https://uiarc.dev/docs/ai'),
    item('Kobra', 'Individual React components', 'Pick a component and follow its project setup. Pro components have separate access requirements.', 'https://kobra.systems/'),
    item('EvilCharts', 'Individual chart components', 'Pick a chart and follow its React setup. Use the chart engine required by the example, Recharts or Apache ECharts.', 'https://evilcharts.com/')
  ];
  const mattRef = 'https://github.com/mattpocock/skills/blob/6634aff3416b6cd9cc6ac825ab68349096ff35eb/skills';
  const mattSkills = {
    engineering: [
      ['ask-matt', 'Workflow router', 'Install the skills you want it to route to.'],
      ['code-review', 'Standalone review', 'Start with a diff. The full two-part review uses agent delegation.'],
      ['codebase-design', 'Standalone', 'Use when shaping modules or interfaces.'],
      ['diagnosing-bugs', 'Standalone', 'Start with a reproducible problem and a way to run tests.'],
      ['domain-modeling', 'Standalone', 'Read the project glossary and decisions if available.'],
      ['grill-with-docs', 'Engineering workflow', 'Use with the project glossary, decisions and shared grilling guidance.'],
      ['implement-spec', 'Workflow bundle', 'Use with a spec or ticket graph, implementation workers, TDD and code review.'],
      ['implement', 'Workflow bundle', 'Start with a spec or ticket and keep TDD and code review available.'],
      ['improve-codebase-architecture', 'Engineering workflow', 'Audit a codebase with its glossary and decisions as context.'],
      ['pr', 'Standalone', 'Prepare a pull request once changes and verification evidence are available.'],
      ['prototype', 'Standalone', 'Build a disposable HTML prototype to test a design question. Check for an existing skill with the same name before installing.'],
      ['research', 'Standalone with delegation', 'Investigate a focused question and produce a sourced note. The upstream workflow uses a background agent.'],
      ['retro', 'Standalone', 'Review a session and choose follow-up changes.'],
      ['setup-matt-pocock-skills', 'Project setup', 'Run first per repository for the engineering workflow.'],
      ['tdd', 'Standalone with a test runner', 'Use red–green–refactor for one behavior at a time.'],
      ['to-spec', 'Engineering workflow', 'Turn an agreed design into a spec. Set up the issue tracker before publishing there.'],
      ['to-tickets', 'Engineering workflow', 'Split a plan into tickets. Use the configured tracker or a local file.'],
      ['triage', 'Engineering workflow', 'Use the project tracker and configured triage roles.'],
      ['wayfinder', 'Engineering workflow', 'Map decisions and blockers for work spanning multiple sessions.'],
      ['wizard', 'Standalone', 'Generate a Bash walkthrough for setup a human must complete.']
    ],
    productivity: [
      ['grill-me', 'Standalone', 'Stress-test an idea using the shared grilling guidance.'],
      ['grilling', 'Shared skill', 'Use directly for decision interviews or with the broader grilling workflows.'],
      ['handoff', 'Standalone', 'Summarize context and next steps for a fresh session.'],
      ['teach', 'Standalone', 'Turn a topic into an interactive teaching session.'],
      ['to-questionnaire', 'Standalone', 'Turn decisions owned by someone else into a questionnaire.'],
      ['wait-what', 'Standalone', 'Re-explain confusing context using the project vocabulary.'],
      ['writing-for-agents', 'Standalone', 'Write concise project instructions for coding agents.']
    ],
    misc: [
      ['git-guardrails-claude-code', 'Claude Code setup', 'Use when configuring Git guardrails for a Claude Code project.'],
      ['migrate-to-shoehorn', 'Needs a migration target', 'Use in a TypeScript codebase migrating to ShoeHorn.'],
      ['scaffold-exercises', 'Project-specific helper', 'Use in an exercise-authoring repository with its expected scaffold.']
    ],
    'in-progress': [
      ['claude-handoff', 'Claude-specific handoff workflow.'],
      ['ea', 'Read the pinned instructions to identify its expected project context.'],
      ['loop-me', 'Iterative workflow for a bounded task.'],
      ['perfect-docs', 'Documentation workflow for a repository with docs to review.'],
      ['setup-ts-deep-modules', 'TypeScript setup for deeper module boundaries.'],
      ['software-factory', 'Broader workflow that needs its project context and companion skills.'],
      ['writing-beats', 'Plan the sequence of writing beats.'],
      ['writing-fragments', 'Develop fragments before assembling a draft.'],
      ['writing-shape', 'Work out the overall structure of a draft.']
    ]
  };

  const newEntry = (name, mode, guidance, url, skill = '', command = '', installHint = '', prompt = '') => ({
    ...item(name, mode, guidance, url, skill, command, prompt), installHint
  });
  const videoExample = (slug, credit, alt) => ({ src: 'tiktok-20261222-' + slug, alt, credit,
    label: 'Frame from the source post; shown for context', withSkill: 'Playwright for a browser check',
    prompt: 'Use this recommendation for [your project and task]. Explain the setup and check the result at desktop and mobile sizes.' });
  const videoDrop = (url, slug, items) => items.map(entry => {
    if (!entry.example) entry.example = videoExample(slug, url, 'A frame from the linked TikTok post');
    return entry;
  });
  const currentDrops = [
    { date: '2027-01-01', cat: 'coding', by: '@fhmishak', title: 'Five coding-agent tools', source: 'TikTok', url: 'https://vt.tiktok.com/ZStLs8VjU/', note: 'English summary translated from the Malay caption; the video itself was not reviewed. These tools have different installation requirements. The caption does not identify the publisher of the 24-skill pack.', items: [
      newEntry('Agent Skills', 'Unidentified skill pack', 'The caption describes a pack of 24 skills. Its exact repository could not be established from the caption; check the original creator before installing.', 'https://vt.tiktok.com/ZStLs8VjU/'),
      item('Context7', 'Documentation service already on the Shelf', 'Retrieves library documentation for coding tasks. Check the returned version and source when accuracy matters.', 'https://github.com/upstash/context7', 'context7'),
      item('Graphify', 'Project mapping tool already on the Shelf', 'Builds a navigable graph of a codebase to help explore its structure.', 'https://github.com/Graphify-Labs/graphify', 'graphify'),
      newEntry('21st MCP', 'UI component search and MCP service', 'Finds UI examples and code for a coding agent. The current 21st MCP replaces the older Magic MCP; sign-in and account limits may apply.', 'https://github.com/21st-dev/magic-mcp', '', 'npx -y @21st-dev/cli@latest setup', 'Install Node.js, run the setup command and follow the sign-in prompts for your coding agent.', 'Use 21st to find accessible components for [feature]. Show the code, dependencies and mobile behavior before adding one.'),
      newEntry('Strix', 'Application security testing tool', 'Helps security teams find and validate application vulnerabilities. The project is open source; model access and hosted services can have separate costs.', 'https://github.com/usestrix/strix', '', '', 'Review the official setup and provider requirements first. Test only systems you own or are authorized to assess.', 'Help me review the Strix setup requirements and potential provider costs for an authorized security assessment of my application. Explain the scope before running anything.')
    ] },
    { date: '2027-01-01', cat: 'workflow', by: '@fadhilzainall', title: 'Start an AI agent with OpenBot', source: 'TikTok', url: 'https://vt.tiktok.com/ZStYG9E6b/', note: 'English summary translated from the Malay caption; the video itself was not reviewed. OpenBot and the chosen AI provider are separate services; check provider access and costs.', items: [
      newEntry('OpenBot', 'Desktop AI agent app', 'The caption suggests: download OpenBot, install it, connect Claude in Server settings > Providers, create an agent and select its model, set Permissions to Ask first, then begin with a small task. Check the official download and provider terms before setup.', 'https://openbot.run/', '', '', 'Download from the official website and follow its current instructions. If Windows displays a warning, check the publisher and source before deciding whether to proceed.', 'Help me set up OpenBot with an available AI provider. Explain any account or usage costs first, use Ask first permissions, and test with a small task.')
    ] },
    { date: '2027-01-01', cat: 'workflow', by: '@kiemiftah', title: 'Fish Audio and text to speech', source: 'TikTok', url: 'https://vt.tiktok.com/ZStNYcEuW/', note: 'English summary translated from the Malay caption; the video itself was not reviewed. The caption claims API-key use can be free, but Fish Audio prices and limits vary by model and plan. Verify current terms before generating.', items: [
      newEntry('Fish Audio', 'Text-to-speech service and API', 'The caption discusses connecting a Fish Audio API key to AI tools for text to speech. Fish Audio offers different app and API plans; check the model, free-tier limits and API pricing before use.', 'https://docs.fish.audio/developer-guide/models-pricing/pricing-and-rate-limits', '', '', 'Create an account and check current API model pricing. Keep API keys private and enter them only into a trusted tool.', 'Help me compare the current free and paid Fish Audio text-to-speech options for [project]. Explain limits and estimated costs before connecting an API key.'),
      newEntry('VoxDrop', 'Text-to-speech app mentioned by creator', 'The caption names the creator?s VoxDrop app as an alternative for text to speech. Its official product page, pricing and features were not independently confirmed.', 'https://vt.tiktok.com/ZStNYcEuW/')
    ] },
    { date: '2027-01-01', cat: 'motion', by: '@saraevarchive', title: 'Five tools for making video', source: 'TikTok', url: 'https://vt.tiktok.com/YS3de2fc7/', note: 'The source caption was reviewed, not the video. These tools do different jobs and some require paid services or extra software. The Stickman Director repository is a likely match; the caption did not identify its owner.', items: [
      newEntry('Stickman Director', 'Video workflow; likely repository match', 'Plans and produces a stick-figure explainer through Google Vids. Its documented setup needs a Google account with Vids AI access, browser automation, Codex image generation and FFmpeg; Google plan limits apply.', 'https://github.com/rocketmandrey/stickman-director', '', '/plugin marketplace add rocketmandrey/stickman-director\n/plugin install stickman-director@stickman-director', 'Run both commands inside Claude Code, then review Google Vids access and the project requirements.', 'Use Stickman Director to plan an explainer about [topic]. Show the storyboard and check my Google Vids access before production.'),
      item('Lemo-Opuscar Films', 'Film styles skill already on the Shelf', 'Choose a code-driven film style and review the storyboard before rendering.', 'https://github.com/lemomo-ai/lemo-opuscar', 'lemo-opuscar'),
      newEntry('Popost', 'Editable video and social post workflow', 'Creates editable social posts and video projects from references or briefs. Local editing is free; hosted models, parsing and services may cost extra.', 'https://github.com/PopostAI/popost', '', 'npm install -g popost && popost install', 'Install Node.js 20.19+ or 22.12+, then run the command. Video workflows also check FFmpeg and Chrome. Review service prices before using hosted features.', 'Use Popost to plan an original short video about [topic] using my own assets. Show the proposed workflow and any paid services before generating.'),
      item('HyperFrames', 'Video composition skill already on the Shelf', 'Build and render editable video compositions with HTML and its toolchain.', 'https://github.com/heygen-com/hyperframes', 'hyperframes'),
      newEntry('Blender Anything', '3D reconstruction skill', 'Reconstructs a filmed place as an editable Blender scene and distinguishes measured, estimated and guessed details. Results vary with footage.', 'https://github.com/TiElixir/blender-anything', '', '/plugin marketplace add TiElixir/blender-anything\n/plugin install blender-anything@blender-anything', 'Install Blender 5, FFmpeg and Python 3.10+, then run both lines inside Claude Code. Other agents can use the skill folder but have not been tested by the author.', 'Use Blender Anything to reconstruct [my video of a room]. A known measurement is [size]. Identify measured and estimated geometry and compare the result with the footage.')
    ] },
    { date: '2027-01-01', cat: 'motion', by: '@chase_ai_', title: 'Cinetic Studio launch films', source: 'TikTok', url: 'https://vt.tiktok.com/YSJ2JHxdyP/', note: 'The source caption was reviewed. Cinetic Studio helps create editable motion films; local rendering requires additional tools.', items: [
      newEntry('Cinetic Studio', 'Motion film skill', 'Plan and create an editable launch film or explainer from a brief. Local rendering needs Python 3.10+, FFmpeg and the packages listed in the repository.', 'https://github.com/Leonxlnx/cinetic', '', 'npx skills add Leonxlnx/cinetic --skill cinetic-studio', 'Install Node.js, run the command, choose your agent and restart it. Follow the repository rendering setup in your film project.', 'Use Cinetic Studio to storyboard a 20-second launch film for [product]. Show the main benefit, propose the scenes and render an editable draft.')
    ] },
    { date: '2027-01-01', cat: 'motion', by: '@coachspitz.ai', title: 'Reanimate motion references', source: 'TikTok', url: 'https://vt.tiktok.com/YSJm5t1bmq/', note: 'The source caption was reviewed. Comparison results depend on the reference and environment; identical frames are not guaranteed.', items: [
      newEntry('Reanimate', 'Animation analysis skill', 'Studies a reference animation, rebuilds its motion in code and compares captures. The author requires Bun 1.1+ and says Windows is untested; other agents are untested.', 'https://github.com/NiazMorshed2007/reanimate', '', 'npx skills add NiazMorshed2007/reanimate -g', 'Install Node.js and Bun, run the command and choose your agent. The first run downloads FFmpeg and Playwright Chromium; the author supports macOS and Linux.', 'Use Reanimate to study [reference I can use], describe the timing, build an original version for [project], and compare the result. Report differences and any platform limitations.')
    ] },
    { date: '2026-12-26', cat: 'workflow', by: '@insiderforce', title: 'Five Claude tools', source: 'TikTok', url: 'https://vt.tiktok.com/ZStdDqjkw/', note: 'These five are already on the Shelf. Claude-Mem is a plugin; the others are skills or skill packs. Claims in the video should be checked against their official sources.', items: [
      item('Find Skills', 'Skill discovery', 'Find an agent skill for a task and review its source before installing.', 'https://github.com/vercel-labs/skills', 'find-skills'),
      item('Superpowers', 'Skill pack', 'Plan, build and verify coding work with a collection of workflows.', 'https://github.com/obra/superpowers', 'superpowers'),
      item('Claude-Mem', 'Claude Code plugin', 'Retain session context using a separately configured memory plugin.', 'https://github.com/thedotmack/claude-mem', 'claude-mem'),
      item('Impeccable', 'Design skill', 'Review and refine a real interface.', 'https://github.com/pbakaus/impeccable', 'impeccable'),
      item('Frontend Design', 'Design skill', 'Guide frontend design choices and implementation.', 'https://github.com/anthropics/skills', 'frontend-design')
    ] },
    { date: '2026-12-26', cat: 'coding', by: '@meoraqilofficial', title: 'From an app idea to deployment', source: 'TikTok', url: 'https://vt.tiktok.com/ZSt1wxKc6/', note: 'The post outlines planning, testing, GitHub and Vercel deployment. It describes a workflow rather than a new installable skill. Check Vercel?s current plan terms for your intended use.', items: [
      item('App deployment workflow', 'Learning workflow', 'Plan and test the app, save it to GitHub, then choose and configure a hosting provider.', 'https://vercel.com/docs/deployments', '')
    ] },
    { date: '2026-12-22', cat: 'design', by: '@scalingwithsoltane', title: 'Ten resources for website visuals', source: 'TikTok', url: 'https://vt.tiktok.com/ZSG7v8NNd/', note: 'These resources can be used individually. Check a component\'s license and plan before using it in client work.', items: videoDrop('https://vt.tiktok.com/ZSG7v8NNd/', 'ui-tools', [
      newEntry('Paper Shaders','Project library','WebGL backgrounds for JavaScript or React. Add the package to the project that will use it.','https://shaders.paper.design/','','npm install @paper-design/shaders','Open the target project in a terminal, then run the command. For React use npm install @paper-design/shaders-react.'),
      item('Transitions.dev','Skill and transition examples','Use the installed transitions-dev guidance or select a transition for a project.','https://transitions.dev/skill.html','transitions-dev'),
      newEntry('Hover.dev','React component examples','Choose and copy a button or component into a React and Tailwind project. Check the specific component license and dependencies.','https://www.hover.dev/'),
      item('Bencho','Individual React components','Select an available component. Access to the Pro MCP is separate.','https://bencho.dev/skill'),
      item('affectUI','Skill and React components','Use the existing affectUI skill and add selected components in a compatible React project.','https://www.affectui.com/docs/agent-skill','affectui'),
      newEntry('OrbUI','UI resource mentioned in video','The video presents an orb component collection. Its official website and setup could not be independently confirmed; use the source video to identify it.','https://vt.tiktok.com/ZSG7v8NNd/'),
      item('BoardUI','Skill and project components','Use the BoardUI skill and add components in a compatible project.','https://www.boardui.com/blog/best-ui-design-skills-for-claude-code-and-codex','boardui'),
      item('EvilCharts','Individual React charts','Choose a chart and install its required chart engine in the target project.','https://evilcharts.com/'),
      newEntry('Awesmos','Component website','Browse components or prompts. The provider offers different access plans; MCP is on paid tiers.','https://awesmos.com/'),
      newEntry('Originkit','Agent skill and component website','Install the Originkit guidance skill for your agent. Component access and MCP may require an account or API key.','https://www.originkit.dev/','originkit','npx skills add vellum-ai/originkit --skill originkit -g','Install the skill for your coding agent. Follow Originkit account and API instructions only if you choose to connect it.')
    ]) },
    { date: '2026-12-22', cat: 'motion', by: '@coachspitz.ai', title: 'Five resources for polished builds', source: 'TikTok', url: 'https://vt.tiktok.com/ZSG77LYPu/', note: 'Anime.js and Motion are project dependencies, Kokonut and Bklit provide project components, and Manus is an online service.', items: videoDrop('https://vt.tiktok.com/ZSG77LYPu/', 'build-tools', [
      newEntry('Anime.js','JavaScript project library','Animate elements and timelines in a web project.','https://animejs.com/documentation/getting-started/','anime-js','npm install animejs','Open your JavaScript project folder, then run this command. This adds the library to that project only.'),
      newEntry('Motion','JavaScript project library','Add animation and transitions to JavaScript or React projects.','https://motion.dev/','','npm install motion','Open your target project folder, then run this command. This adds the library to that project only.'),
      newEntry('Kokonut UI','React components','Choose a component and install it through shadcn in a configured React or Next.js project with Tailwind CSS.','https://kokonutui.com/docs'),
      newEntry('Bklit UI','Agent skill and React charts','Install the Bklit skills for your agent; add an individual chart in a compatible React and shadcn project.','https://bklit.com/','bklit-ui','npx skills add bklit/bklit-ui -g','Install the agent skills; follow the Bklit chart documentation to add a chart to a React project.'),
      newEntry('Manus','Online AI service','Use through the provider website and check current account and plan limits.','https://manus.im/')
    ]) },
    { date: '2026-12-22', cat: 'coding', by: '@wavaai.feeds', title: 'Eight agent-building patterns', source: 'TikTok', url: 'https://vt.tiktok.com/ZSG7hAwyf/', note: 'This photo post is a learning guide, not an installable package. Its eight slides describe patterns and supporting practices; verify details against the original documentation.', items: [
      newEntry('Single agent','Learning pattern','One agent uses tools and a bounded loop to complete a task. Start with a clear task and stopping rule.','https://www.anthropic.com/research/building-effective-agents','','','','Design a single-agent workflow for [task]. Define tools, stopping conditions and failure handling.'),
      newEntry('Prompt chaining','Learning pattern','Split a task into fixed sequential stages and validate each intermediate result.','https://www.anthropic.com/research/building-effective-agents','','','','Design a prompt chain for [task] with a validation step between stages.'),
      newEntry('Routing','Learning pattern','Classify an input and send it to the appropriate specialized workflow.','https://www.anthropic.com/research/building-effective-agents','','','','Design a router for [inputs], including a fallback for uncertain classifications.'),
      newEntry('Parallelization','Learning pattern','Run independent subtasks concurrently and combine their results when appropriate.','https://www.anthropic.com/research/building-effective-agents','','','','Identify independent parts of [task] and describe how to combine and verify their results.'),
      newEntry('Orchestrator-workers','Learning pattern','An orchestrator decomposes a task, delegates subtasks and combines results.','https://www.anthropic.com/research/building-effective-agents','','','','Design an orchestrator-worker workflow for [task], with limits and a verification step.'),
      newEntry('Evaluator-optimizer','Learning pattern','Generate a result, assess it against criteria and revise in a bounded loop.','https://www.anthropic.com/research/building-effective-agents','','','','Design a bounded evaluator-optimizer workflow for [task] with clear criteria and a stopping rule.'),
      newEntry('Agent harness','Learning practice','Give an agent a controlled environment, tools and context appropriate to the task.','https://www.anthropic.com/research/building-effective-agents','','','','Describe the tools, permissions and context needed for [agent task].'),
      newEntry('Agent evaluations','Learning practice','Test an agent against representative tasks and measure results before making changes.','https://platform.claude.com/docs/en/test-and-evaluate/develop-tests','','','','Draft a small evaluation set for [agent task] with expected outcomes and failure cases.')
    ].map((entry, i) => { if (i === 0) entry.example = videoExample('agent-patterns', 'https://vt.tiktok.com/ZSG7hAwyf/', 'First slide of the linked agent-pattern photo post'); return entry; }) },
    { date: '2026-12-22', cat: 'coding', by: '@fhmishak', title: 'Four tools for coding-agent context and usage', source: 'TikTok', url: 'https://vt.tiktok.com/ZSG7hRUp7/', note: 'These tools have different purposes. Reported token savings vary by workload; the video does not establish a guaranteed saving.', items: videoDrop('https://vt.tiktok.com/ZSG7hRUp7/', 'token-tools', [
      newEntry('Headroom','Local CLI and optional proxy','A context compression tool. The CLI can be installed locally; integration and proxy configuration are separate choices.','https://github.com/headroomlabs-ai/headroom','','uv tool install --python 3.13 headroom-ai','Install uv and Python 3.13, open a terminal, and run this command. Read the official configuration before connecting a proxy.'),
      newEntry('Graphify','Local CLI and agent skill','Creates a navigable project graph. Install the CLI and configure the skill for your agent.','https://github.com/Graphify-Labs/graphify','graphify','uv tool install graphifyy','Install uv first, then run this command; follow the official platform setup for your agent.'),
      newEntry('CodeBurn','Local usage dashboard','Inspects local coding-agent usage records to show token and cost estimates. The CLI can be installed locally.','https://github.com/getagentseal/codeburn','','npm install -g codeburn','Install Node.js, then run this command in a terminal. Run codeburn --help to see options before opening the dashboard.'),
      newEntry('Ponytail','Agent skill and plugin','Helps reduce verbose tool output. Install the skill or plugin for your agent using its documentation.','https://github.com/DietrichGebert/ponytail','ponytail')
    ]) }
  ];
  window.SKILL_DROP_LOG = [
    ...currentDrops,
    {
      date: '2026-12-21', cat: 'writing', by: '@p.sabbagh', title: 'Turn a book into a reusable skill',
      source: 'TikTok', url: 'https://vt.tiktok.com/ZSGbSTros/',
      note: 'Read works with text-based PDFs, DRM-free EPUBs, documents and articles. The creator offers separate Listen and Watch skills for audio and video.',
      items: [item('Read', 'Book and document skill', 'Reads a book or article, records notes and drafts a reusable skill for your goal. Python 3.9 or newer is required.', 'https://github.com/psabbagh/read-skill')]
    },
    {
      date: '2026-12-21', cat: 'design', by: '@vendeo7', title: 'A design workflow for better websites',
      source: 'TikTok', url: 'https://vt.tiktok.com/ZSGbkecj3/',
      note: 'Start with the design brief and references, build the page, then check the real result in a browser. Figma is optional when you have a design file.',
      items: [
        item('Taste Skill', 'Design direction', 'Turns a brief and references into a design direction and working page.', 'https://github.com/Leonxlnx/taste-skill', 'design-taste-frontend', 'npx skills add Leonxlnx/taste-skill --skill design-taste-frontend -g', 'Use Taste Skill to design [page] for [audience]. Show a visual direction, implement it and check the result in a browser.'),
        item('Emil Kowalski design skills', 'Design and motion skill pack', 'Choose design and animation skills for the task, then refine interaction details.', 'https://github.com/emilkowalski/skills', 'emil-design-eng', 'npx skills add emilkowalski/skills --skill emil-design-eng -g', 'Use emil-design-eng to review [interface] for interaction feedback, timing and layout polish. Implement the most useful fixes.'),
        item('Impeccable', 'Design review skill', 'Helps improve visual hierarchy, interaction and interface craft.', 'https://github.com/pbakaus/impeccable', 'impeccable', 'npx skills add pbakaus/impeccable -g', 'Use Impeccable to review [page] and improve hierarchy, spacing and responsiveness.'),
        item('Figma MCP', 'Design connection', 'Connects an agent to a Figma file when you have a design to reference.', 'https://developers.figma.com/docs/figma-mcp-server/', 'figma', '', 'Use Figma to inspect [my Figma file] and explain the relevant layout and components before implementing them.'),
        item('Playwright', 'Browser testing', 'Opens the built page and checks interactions, layout and responsive behavior.', 'https://github.com/microsoft/playwright-mcp', 'playwright-mcp', '', 'Use Playwright to open [URL], test the main task on desktop and mobile, and report any failures.')
      ]
    },
    {
      date: '2026-12-21', cat: 'design', by: '@willfrancis24', title: 'Five recurring AI website patterns',
      source: 'TikTok', url: 'https://vt.tiktok.com/ZSGgLSRRB/',
      note: 'The creator discusses repeated palettes, labels, layouts, accent borders and typography. Use the examples as a review of choices in context.',
      items: [item('Five design checks', 'Design lesson', 'Review color, labels, layout, borders and type against the audience and purpose of your page.', 'https://vt.tiktok.com/ZSGgLSRRB/', '', '', 'Review [page] for repetitive color, labels, layout, borders and typography. Suggest a more purposeful direction while preserving accessible contrast.')]
    },
    {
      date: '2026-12-21', cat: 'motion', by: '@techradar7', title: 'Three free Claude skills for motion graphics',
      source: 'TikTok', url: 'https://vt.tiktok.com/ZSGGEwPqd/',
      note: 'The video recommends starting with HyperFrames. Use Animation Principles for direction, Motionmaxxing for timing and polish, and HyperFrames to build and render. The three can be used separately.',
      items: [
        item('HyperFrames', 'Standalone skill + render tools', 'Build scenes and subtitles with the HyperFrames runtime and CLI. Check Node.js, a browser and FFmpeg before rendering.', 'https://github.com/heygen-com/hyperframes', 'hyperframes'),
        item('Motionmaxxing', 'Standalone skill or HyperFrames companion', 'Use it to plan or critique motion on its own. For production, choose its HTML route or use it with HyperFrames and check the toolchain for that route.', 'https://github.com/Tejashmakwana/motionmaxxing', 'motionmaxxing'),
        item('Animation Principles', 'Choose one skill', 'The clip names the principles. The linked universal-tool skill is a verified implementation for timing, arcs and anticipation. Start with that skill and add a tool-specific variant as needed.', 'https://github.com/dylantarre/animation-principles/tree/main/skills/09-by-tool-framework/universal-tool')
      ]
    },
    {
      date: '2026-12-21', cat: 'design', by: '@github.signals', title: 'Antidraw code-based prototyping',
      source: 'TikTok', url: 'https://vt.tiktok.com/ZSGGpnwx3/',
      items: [
        item('Antidraw', 'macOS desktop app', 'The app is macOS-only and uses your coding agent. Choose the React component library you want the prototype to use.', 'https://github.com/AntidrawHQ/antidraw')
      ]
    },
    {
      date: '2026-12-21', cat: 'design', by: '@artofthepossible.ai', title: 'Ten UI libraries for Claude Code',
      source: 'TikTok', url: 'https://vt.tiktok.com/ZSGgcWqxQ/',
      note: 'Pick by the job and your project stack. Each library can be used independently.',
      items: ui
    },
    {
      date: '2026-12-21', cat: 'design', title: 'Ten UI libraries from the supplied screenshot',
      source: 'Screenshot', note: 'The screenshot starts with MotionSites and shares the other nine picks with the UI libraries TikTok.',
      compact: true,
      items: [
        item('MotionSites', 'Existing skill + optional site assets', 'Use MotionSites Web Builder on its own for planning. Check the gallery or MCP access for the specific asset you want.', 'https://motionsites.ai/', 'motionsites-web-builder'),
        ...ui.slice(1)
      ]
    },
    {
      date: '2026-12-21', cat: 'coding', by: 'Matt Pocock', title: 'Skills for Real Engineers',
      source: 'GitHub', url: 'https://github.com/mattpocock/skills/tree/main',
      note: 'Choose the plugin or individual folders for your agent. For the full engineering workflow, run setup-matt-pocock-skills per repository. A typical path is grill-with-docs, then to-spec or to-tickets, followed by implement with TDD and code review.',
      compact: true,
      items: Object.entries(mattSkills).flatMap(([group, rows]) => rows.map(([name, mode, guidance]) =>
        item(name, guidance ? mode : 'Experimental', guidance || mode, mattRef + '/' + group + '/' + name + '/SKILL.md', '',
          'npx skills add https://github.com/mattpocock/skills/tree/main/skills/' + group + '/' + name + ' -g',
          'Use ' + name + ' for [describe your task and project]. ' + (guidance || mode) + ' Show the outcome and the next step.')
      ))
    }
  ];
  // Relationship summaries describe the post, not an assumed dependency.
  const relationships = {
    'Ten resources for website visuals': ['Choose separately', 'Each resource addresses a different design task. Pick one; React components and project libraries may have their own dependencies.'],
    'Five resources for polished builds': ['Choose separately; optional combination', 'Anime.js and Motion overlap as animation options. Kokonut UI and Bklit are component libraries; Manus is an online agent. The creator offers a combined example, but none of the five requires all the others.'],
    'Eight agent-building patterns': ['Learning patterns', 'These are alternative patterns and supporting practices, not packages. Start with one agent; add routing, parallel work or evaluation only when the task needs it.'],
    'Four tools for coding-agent context and usage': ['Choose separately', 'Headroom, Graphify, CodeBurn and Ponytail do different jobs. Each has its own installation and configuration; they do not need one another.'],
    'Turn a book into a reusable skill': ['Single skill', 'Read can be used on its own for supported text sources. Its Python prerequisite is separate from optional companion skills.'],
    'A design workflow for better websites': ['Suggested workflow', 'The design and review tools can be combined in stages. Figma is optional when there is a design file; the individual tools do not all need to be installed.'],
    'Five recurring AI website patterns': ['Learning guide', 'Use the design checks as a review prompt. No package is needed for the lesson.'],
    'Three free Claude skills for motion graphics': ['Choose separately; optional combination', 'Use the principles for direction, Motionmaxxing for timing and HyperFrames for rendering. They can be used separately; a render still needs its own toolchain.'],
    'Antidraw code-based prototyping': ['Single application', 'Antidraw is a macOS application used with a coding agent; the underlying project has its own component dependencies.'],
    'Ten UI libraries for Claude Code': ['Choose separately', 'Each library can be used independently. Add the agent skill or specific component you need and follow that component\'s project requirements.'],
    'Ten UI libraries from the supplied screenshot': ['Choose separately', 'Choose a resource for the task; the screenshot does not establish that they form a single required package.'],
    'Skills for Real Engineers': ['Skill collection; some workflows need companions', 'Install individual skills for individual tasks. Broader engineering workflows may refer to setup, a project context or companion skills; check the chosen skill before installing.']
  };
  const topicOverrides = {
    'Five resources for polished builds': { 'Anime.js': 'motion', 'Motion': 'motion', 'Kokonut UI': 'design', 'Bklit UI': 'design', 'Manus': 'workflow' }
  };
  for (const drop of window.SKILL_DROP_LOG) {
    const [label, detail] = relationships[drop.title] || ['Relationship not verified', 'Check the original source and each item\'s setup before combining or installing.'];
    drop.relationship = { label, detail };
    for (const entry of drop.items) entry.cat = topicOverrides[drop.title]?.[entry.name] || drop.cat;
  }
})();
