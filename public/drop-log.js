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

  window.SKILL_DROP_LOG = [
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
})();
