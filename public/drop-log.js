(() => {
  const item = (name, mode, guidance, url, skill) => ({ name, mode, guidance, url, skill });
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
      ['prototype', 'Standalone', 'Build a disposable HTML prototype. The local install uses matt-pocock-prototype to preserve the existing prototype skill.'],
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
      date: '2026-12-21', cat: 'motion', by: '@techradar7', title: 'Three free Claude skills for motion graphics',
      source: 'TikTok', url: 'https://vt.tiktok.com/ZSGGEwPqd/',
      note: 'The video recommends starting with HyperFrames. Use Animation Principles for direction, Motionmaxxing for timing and polish, and HyperFrames to build and render. The three can be used separately. HyperFrames and Motionmaxxing were already on the PC. The universal-tool skill was added.',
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
      note: 'Pick by the job and your project stack. Each library can be used independently. The free skills for affectUI, Libraries.dev, BoardUI, beUI, Transitions.dev and Arc UI were installed on the PC.',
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
      note: 'All 39 skill folders were installed locally. Choose the plugin or individual folders per agent. For the full engineering workflow, run setup-matt-pocock-skills per repository. A typical path is grill-with-docs, then to-spec or to-tickets, followed by implement with TDD and code review.',
      compact: true,
      items: Object.entries(mattSkills).flatMap(([group, rows]) => rows.map(([name, mode, guidance]) =>
        item(name, guidance ? mode : 'Experimental', guidance || mode, mattRef + '/' + group + '/' + name + '/SKILL.md')
      ))
    }
  ];
})();
