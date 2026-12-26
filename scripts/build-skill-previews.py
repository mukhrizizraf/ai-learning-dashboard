"""Render clearly labelled sample outputs; keep creator screenshots separate."""
from pathlib import Path
import argparse
import html
import json
import subprocess
import tempfile

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/assets/previews'
GROUPS = {
    'website': 'awwwards frontend-design web-artifacts-builder motionsites-web-builder',
    'gemini-design': 'gemini-frontend-design',
    'brand': 'design-dna design-inspiration theme-factory brand-guidelines',
    'polish': 'unslop emil-design-eng impeccable taste',
    'audit': 'jury break-ui',
    'canvas': 'canvas-design algorithmic-art',
    'mobile': 'apple-design mobile-native animate-expo write-swift',
    'design': 'genjutsu figma ui-ux-pro-max pick-ui-library prototype',
    'motion': 'motion-design animate animation-vocabulary find-animation-opportunities review-animations improve-animations animation-performance gsap prompt-motion-design-ideas',
    'three': 'threejs',
    'video': 'slack-gif-creator remotion-best-practices lemo-opuscar slideshow motionmaxxing contentskills',
    'hyperframes': 'hyperframes',
    'founder': 'founder-pack',
    'hairline': 'hairline',
    'sonner': 'ask-sonner',
    'discernment': 'discernment-nudge',
    'editor': 'openchatcut',
    'shotcraft': 'video-shotcraft',
    'web-effects': 'web-animation-effects',
    'weknora': 'weknora',
    'rewrite': 'humanizer caveman',
    'adhd': 'i-have-adhd',
    'research': 'deep-research llm-council last30days',
    'paper': 'econ-write academic-paper-writer',
    'document': 'doc-coauthoring docx',
    'update': 'internal-comms',
    'slides': 'pptx',
    'sheet': 'xlsx',
    'pdf': 'pdf',
    'workflow': 'superpowers engineering claudex-loop claudex-route gstack',
    'setup': 'claude-code-setup',
    'test': 'webapp-testing playwright-mcp agent-browser',
    'connector': 'mcp-builder',
    'skill': 'skill-creator',
    'video-read': 'watch',
    'tiktok-metadata': 'tiktok-reader',
    'memory': 'claude-mem',
    'code': 'ponytail codex-build',
    'review': 'codex-review',
    'diagram': 'diagram-design graphify',
    'convert': 'markitdown',
    'notebook': 'notebooklm',
    'reverse': 'reverse-engineer-anything',
    'terminal': 'rtk',
    'standards': 'modern-web-guidance',
    'lineart': 'line-art-animation',
    'econ': 'econ-agent-skills',
    'research-router': 'auto-empirical-research-skills',
    'investigation': 'epistemic-deconstructor',
    'harness': 'harness2',
    'status': 'claude-hud',
    'marketing': 'marketingskills',
    'finder': 'find-skills',
    'delegate': 'chief-of-staff',
    'tutor': 'teach',
    'machine': 'anatomy',
    'psychology': 'marketing-psychology',
    'libdocs': 'context7',
    'looping': 'ralph-loop',
    'speckit': 'spec-kit',
    'catalog': 'awesome-llm-apps',
    'deploy': 'vercel-plugin',
    'styles': 'animation-styles',
    'kw-bluf': 'bluf',
    'kw-mece': 'mece',
    'kw-premortem': 'premortem',
    'kw-rubric': 'rubric',
    'kw-factcheck': 'factcheck',
    'loops': 'claude-loops',
    'widget': 'iphone-widget',
    'siteinsp': 'website-from-inspiration',
    'motioncanvas': 'motion-canvas',
    'manim': 'manim',
    'matterjs': 'matter-js',
    'animejs': 'anime-js',
    'blender': 'blender',
    'mojs': 'mo-js',
    'flubber': 'flubber',
    'lottie': 'lottie-web',
    'rive': 'rive-runtime',
    'animxyz': 'animxyz',
    'antialg': 'antialgorithm',
    'scrollsite': 'ai-studio',
    'visualize': 'visualize',
    'shorts': 'claude-shorts cartoon-shorts-kit',
    'sprites': 'sprite-stacking',
    'openmotion': 'openmotion',
    'cinefilm': 'cinecode',
    'tastesite': 'design-taste-frontend',
}
CAPTIONS = {
    'hyperframes': 'A short video plan with scene timings, a source-frame comparison and the intended export.',
    'founder': 'An illustrative break-even calculation and a plan to test demand with real buyers.',
    'hairline': 'A static preview of an isometric greenhouse figure, with the pointer interaction described.',
    'sonner': 'One notification moves through saving, success or error for a React form.',
    'discernment': 'Three questions identify what to check before acting on a draft recommendation.',
    'editor': 'An example selection of a short interview clip, with in and out points and a caption edit.',
    'shotcraft': 'A product video storyboard using page captures and a sound cue timed to the action.',
    'web-effects': 'An illustrated scroll reveal with a reduced-motion setting that shows cards immediately.',
    'weknora': 'A sample answer that quotes a source passage, names its document and flags a gap.',
    'website': 'A page layout with a clear headline, useful content and a main action.',
    'gemini-design': 'An illustrative art direction for a bakery site, with a subject-led palette, clear opening screen and visual review checklist.',
    'brand': 'A reusable set of colours, typography and spacing rules.',
    'polish': 'A before-and-after layout showing clearer spacing and hierarchy.',
    'audit': 'A visual review with specific issues and suggested fixes.',
    'canvas': 'An original graphic built from colour, composition and geometric forms.',
    'mobile': 'An app screen with navigation, readable content and touch controls.',
    'design': 'A component board showing layouts, controls and design choices.',
    'motion': 'Animation poses and timing, shown as a small motion plan.',
    'three': 'An interactive 3D object with camera and lighting controls.',
    'video': 'An editable video sequence with scenes, captions and a timeline.',
    'rewrite': 'A wordy paragraph rewritten into direct, natural language.',
    'adhd': 'An answer that starts with the next action and uses numbered steps.',
    'research': 'A research brief that connects a question, sources and findings.',
    'paper': 'An academic draft with a question, method, evidence and limitations.',
    'document': 'An editable document with a clear structure and styled headings.',
    'update': 'A concise team update with progress, next steps and open questions.',
    'slides': 'A presentation with a clear story across several slides.',
    'sheet': 'A spreadsheet with organised data, formulas and a summary chart.',
    'pdf': 'A PDF page with highlighted content and structured text extraction.',
    'workflow': 'A plan moving through implementation and independent checks.',
    'setup': 'A project review that lists automations worth adding, with what each one would do.',
    'test': 'A browser check that records what was tested and what needs attention.',
    'connector': 'A connector lets an agent read from a tool or data source.',
    'skill': 'A reusable skill folder with instructions, references and checks.',
    'video-read': 'A video frame paired with a transcript and useful notes.',
    'tiktok-metadata': 'A TikTok link with its creator, caption, hashtags and engagement data.',
    'memory': 'Project decisions and next steps saved for a later session.',
    'code': 'A focused code change, with the implementation and checks together.',
    'review': 'A code review pointing to a concrete issue and a possible fix.',
    'diagram': 'A diagram showing how components connect and depend on each other.',
    'convert': 'A document converted into clean, editable Markdown text.',
    'notebook': 'A source notebook with grounded notes, citations and an audio outline.',
    'reverse': 'A view of software components, relationships and observed behaviour.',
    'terminal': 'Long command output condensed into a useful summary.',
    'standards': 'A current web-platform pattern with browser-support guidance.',
    'lineart': 'A small SVG scene with moving characters and changing light.',
    'econ': 'A research workflow linking data checks, estimation and written results.',
    'research-router': 'A research question is matched to a suitable skill, whose instructions are loaded before any analysis runs.',
    'investigation': 'Competing explanations are tested against observations, with evidence, remaining uncertainty and the next useful test recorded.',
    'harness': 'A benchmark run comparing a baseline agent setup with an edited one on the same tasks.',
    'status': 'A status view showing context use, running tools and agents.',
    'marketing': 'A marketing plan broken into conversion, copy and search changes.',
    'finder': 'A request is matched to existing skills, which are compared before anything is installed.',
    'delegate': 'Tasks are handed to background helpers, and what they learn is saved in a dated wiki.',
    'tutor': 'A learning goal turned into lessons and notes that carry over between sessions.',
    'machine': 'An idea shown as an interactive machine with parts that respond to clicks.',
    'psychology': 'Common buying biases explained, with a check that the tactic is honest.',
    'libdocs': 'A question answered from the current documentation for the library version in use.',
    'looping': 'One prompt repeated in a loop until a finish condition or an iteration limit is reached.',
    'speckit': 'A feature moving from a written spec to a plan, a task list and an implementation.',
    'catalog': 'A library of agent, RAG and skill examples to browse, copy and run.',
    'deploy': 'A project moving from a plan to a preview deployment and then to production.',
    'styles': 'Ten styles from the screenshot, with a Kuala Lumpur delivery-rider prompt in Clay 3D claymation.',
    'kw-bluf': 'A question answered with the bottom line first, followed by the short reasons.',
    'kw-mece': 'An answer split into separate reasons that do not overlap and leave nothing out.',
    'kw-premortem': 'A plan imagined as already failed, with the likely causes listed.',
    'kw-rubric': 'A draft scored on clear criteria, with the weakest part marked.',
    'kw-factcheck': 'A text broken into claims, each marked as checked or not sure.',
    'loops': 'The four kinds of loop, each with when it starts and stops.',
    'widget': 'A small widget showing one bold instruction with the temperature and city underneath.',
    'siteinsp': "A site's look reused for a new page, built from five questions answered one at a time.",
    'motioncanvas': 'An idea turned into scene code, then previewed as an animation in the browser.',
    'manim': 'An equation turned into a Python scene file, then rendered as a video.',
    'matterjs': 'Objects falling, colliding and bouncing under 2D physics.',
    'animejs': 'Items animating one after another on a timeline, with staggered delays.',
    'blender': 'A description turned into a Blender scene, with a model, a rig and keyframes.',
    'mojs': 'A click that sends small circles bursting outward from one point.',
    'flubber': 'One shape morphing smoothly into a second and third shape.',
    'lottie': 'An animation file from After Effects playing and looping in a web page.',
    'rive': 'An interactive animation switching between two states when clicked.',
    'animxyz': 'Cards fading and sliding in one after another.',
    'antialg': 'An obvious first name beside a less predictable one, with the reason it is different.',
    'scrollsite': 'A page that changes at 0%, 50% and 100% of the scroll.',
    'visualize': 'A step-through explainer: a figure, a voice, then a prediction to try.',
    'shorts': 'A cartoon Short planned in four stages: story, scenes, captions and render.',
    'sprites': 'Four pixel-art views stacked into a sprite that turns through a full rotation.',
    'openmotion': 'A reference video rebuilt shot by shot with your own brand and words.',
    'cinefilm': 'A short film planned as idea, script and two approved scenes before the full render.',
    'tastesite': 'A bakery page planned one screen at a time, with a browser check on each screen size before it is done.',
}
SPECIAL = {
    'animation-vocabulary': ('Motion vocabulary', 'Anticipation', 'Ease out', 'Follow through'),
    'animation-performance': ('Frame timing', 'Input', 'Animation', 'Frame check'),
    'find-animation-opportunities': ('Where movement helps', 'Open panel', 'Change state', 'Confirm action'),
    'review-animations': ('Review the motion', 'Timing', 'Continuity', 'Reduced motion'),
    'improve-animations': ('Refine the motion', 'Before', 'Refined', 'Check'),
    'slack-gif-creator': ('A short looping GIF', 'Frame 1', 'Frame 2', 'Loop'),
    'motionmaxxing': ('A launch film plan', 'Idea', 'Storyboard', 'Render'),
    'contentskills': ('A short video plan', 'Storyboard', 'Notes', 'Approve'),
    'slideshow': ('A live slide sequence', 'Question', 'Evidence', 'Next step'),
    'last30days': ('Recent discussion brief', 'Recent posts', 'Recurring themes', 'Source links'),
    'llm-council': ('Compare several answers', 'View A', 'View B', 'Synthesis'),
    'claudex-loop': ('Build and cross-check', 'Plan', 'Independent review', 'Implement'),
    'claudex-route': ('Route the coding task', 'Understand', 'Choose workflow', 'Check result'),
    'graphify': ('A code knowledge graph', 'Entry point', 'Module', 'Dependency'),
    'figma': ('An editable design file', 'Frames', 'Components', 'Prototype links'),
    'prototype': ('An interactive prototype', 'Home screen', 'Details screen', 'Tap to continue'),
    'pick-ui-library': ('Compare UI components', 'Buttons', 'Forms', 'Tables'),
    'ui-ux-pro-max': ('A UI design direction', 'Layout', 'Palette', 'Typography'),
    'tiktok-reader': ('A TikTok link, organised', 'Caption', 'Creator', 'Video notes'),
    'watch': ('Understand a video', 'A frame at 00:08', 'Transcript', 'Main points'),
    'python-panel-data': ('Panel-data analysis', 'Data checks', 'Model', 'Results'),
    'harness2': ('Compare agent setups', 'Baseline', 'Edited setup', 'Result'),
    'gstack': ('Plan, review, ship', 'Plan', 'Review', 'Ship'),
}
KINDS = {ident: kind for kind, values in GROUPS.items() for ident in values.split()}
ESC = lambda value: html.escape(str(value), quote=True)

CSS = '''
*{box-sizing:border-box}html,body{margin:0;width:960px;height:600px;overflow:hidden}
body{background:#eef0f5;color:#202329;font:19px/1.4 Arial,sans-serif;padding:32px}
.sample{height:536px;background:#fff;border:1px solid #dce0e8;border-radius:16px;overflow:hidden}
.top{height:46px;display:flex;align-items:center;gap:8px;padding:0 20px;background:#f7f8fa;border-bottom:1px solid #e1e4eb}
.dot{width:10px;height:10px;border-radius:50%;background:#526ed3}.dot:nth-child(2){background:#ef8f61}.dot:nth-child(3){background:#dab85c}
.top span{margin-left:12px;font-size:14px;color:#5e6572}.body{padding:26px 32px;height:446px}
h1,h2,h3,p{margin:0}h1{font-size:34px;line-height:1.12;letter-spacing:-1px}h2{font-size:27px}h3{font-size:20px}p{color:#5e6572}.muted{font-size:16px;color:#616978}
.footer{height:44px;padding:11px 20px;background:#f7f8fa;border-top:1px solid #e1e4eb;font-size:14px;color:#616978}
.row{display:flex;gap:24px}.row>*{flex:1;min-width:0}.stack{display:grid;gap:16px}.gap{margin-top:20px}.pill{display:inline-block;padding:8px 16px;border-radius:8px;background:#3657bd;color:#fff;font-size:16px}.rule{height:1px;background:#e3e6ec;margin:16px 0}
.panel{padding:18px;background:#f5f6fa;border:1px solid #e0e4ec;border-radius:12px}.paper{padding:24px;background:#fff;border:1px solid #d6dce5;box-shadow:0 8px 18px #14213d0a}.paper p{font-family:Georgia,serif;font-size:18px;line-height:1.65;color:#394253}.paper h2{font-family:Georgia,serif}
.label{font-size:15px;color:#626b7a;margin-bottom:10px}.big{font-size:47px;font-weight:700;line-height:1.05}.accent{color:#3657bd}.small{font-size:16px}.bar{height:12px;border-radius:4px;background:#d9dfed;margin:12px 0}.bar.blue{background:#4568d1}.bar.coral{background:#df7b65}.bar.gold{background:#d8b254}
.swatches{display:flex;gap:10px}.swatches i{height:80px;flex:1;border-radius:10px;background:#3657bd}.swatches i:nth-child(2){background:#e18b70}.swatches i:nth-child(3){background:#efcf7c}.swatches i:nth-child(4){background:#e9edf5}
.hero{height:225px;background:#edf1fa;border-radius:12px;padding:28px;position:relative;overflow:hidden}.hero h1{max-width:470px;font-size:44px}.hero img{position:absolute;width:200px;right:14px;bottom:5px}.nav{display:flex;justify-content:space-between;margin-bottom:22px;font-size:16px}.tile{border:1px solid #dce1eb;padding:16px;border-radius:10px}.tile b{display:block;font-size:19px;margin:6px 0}.tile span{font-size:15px;color:#626b7a}
.phone{width:224px;height:356px;margin:auto;padding:18px 14px;border:6px solid #26334d;border-radius:25px;background:#f5f6fa}.phone .tile{background:white;margin-top:12px;padding:12px;font-size:15px}.phone h2{font-size:25px}.phone .pill{font-size:14px;padding:6px 12px}.phone .nav{font-size:13px;margin-bottom:14px}
.code{font:18px/1.7 Consolas,monospace;background:#182138;color:#e3e9fc;padding:22px;border-radius:12px;white-space:pre-wrap}.code .hl{color:#ffcc78}.step{border:1px solid #ccd5e9;border-radius:10px;padding:22px 14px;text-align:center;background:#f5f7fd;min-height:110px}.arrow{flex:0!important;align-self:center;color:#7886a2;font-size:30px}.steps{display:flex;gap:14px;align-items:stretch}.steps .step{flex:1}.status{display:flex;gap:12px;align-items:center;padding:14px 0;border-bottom:1px solid #e2e6ed}.check{width:26px;height:26px;border-radius:50%;background:#e4ebfd;color:#3657bd;display:grid;place-items:center;font-size:18px;flex:none}
table{width:100%;border-collapse:collapse;font-size:19px}th{text-align:left;font-size:15px;color:#5e6572;background:#f5f7fb}td,th{padding:13px 15px;border-bottom:1px solid #e0e4ec}td:not(:first-child),th:not(:first-child){text-align:right}.formula{padding:12px 16px;background:#e9efff;color:#284794;font:18px Consolas,monospace}.plot{height:180px;display:flex;align-items:flex-end;gap:20px;padding:20px 24px;border-left:1px solid #bac5d8;border-bottom:1px solid #bac5d8}.plot i{display:block;width:70px;background:#5575ca;border-radius:5px 5px 0 0}.plot i:nth-child(2n){background:#de9579}
.slide{height:240px;padding:20px;border:1px solid #d5dce7;background:#f8f9fc;border-radius:8px}.slide h2{font-size:26px}.slide p{font-size:15px;margin-top:12px}.slide .plot{height:125px;padding:12px;gap:12px}.slide .plot i{width:32px}
.frame{height:185px;background:#e9eef8;border-radius:10px;position:relative;overflow:hidden}.frame i{position:absolute;width:54px;height:54px;border-radius:14px;background:#4266d3;top:65px;left:20%}.frame:nth-child(2) i{left:45%;transform:rotate(30deg)}.frame:nth-child(3) i{left:65%;transform:rotate(70deg)}.timeline{height:75px;margin-top:25px;background:#f2f4f9;padding:15px;display:flex;gap:8px;border-radius:9px}.timeline span{flex:1;background:#6a83cb;color:white;font-size:14px;padding:12px}.timeline span:nth-child(2){background:#bc7d6b}.timeline span:nth-child(3){background:#9b86c2}
.rough{background:#f2e9ff;border:1px solid #c9a7f2;padding:24px;border-radius:20px}.rough h2{color:#8249c4;font-size:32px}.rough .pill{background:#9151cb;border-radius:30px;margin:18px 3px 0}.clean{padding:24px;background:#f8f9fc;border:1px solid #dae0ea;border-radius:12px}.clean h2{font-size:32px}.note{padding:16px 20px;background:#fff5db;border-radius:10px;font-size:17px;color:#624c13}.quote{font:24px/1.45 Georgia,serif;color:#34405b}.tag{display:inline-block;padding:5px 9px;background:#e7ecf9;border-radius:5px;font-size:14px;color:#3f568e}
.art{height:365px;display:flex;align-items:center;justify-content:center;background:#f7f4ed;border-radius:12px;overflow:hidden}.art svg{width:100%;height:100%}.graph{display:grid;grid-template-columns:1fr 90px 1fr;align-items:center;gap:24px}.graph .tile{background:#f4f6fc}.line{height:2px;background:#9aa9cb;position:relative}.line:after{content:'';position:absolute;right:0;top:-4px;width:9px;height:9px;border-right:2px solid #9aa9cb;border-top:2px solid #9aa9cb;transform:rotate(45deg)}
'''


def status(text):
    return f'<div class="status"><span class="check">&#10003;</span><span>{ESC(text)}</span></div>'


def plot():
    return '<div class="plot">' + ''.join(f'<i style="height:{h}px"></i>' for h in [65, 100, 82, 138, 115]) + '</div>'


def make_body(skill, kind):
    if kind == 'founder':
        return '<h1>Weekend bakery launch</h1><div class="row gap"><div class="panel"><h3>Break-even per Saturday</h3><p class="big accent gap">30 boxes</p><p class="gap">$180 fixed costs ÷ ($12 price − $6 variable cost).</p></div><div class="paper"><h3>First real-world test</h3><p class="gap">Offer 30 pickup boxes at $12. Record paid orders by Thursday before committing to the full batch.</p></div></div>'
    if kind == 'hairline':
        return '<h1>Greenhouse opens with the pointer</h1><div class="art gap" style="height:270px"><svg viewBox="0 0 620 280"><g fill="none" stroke="#345c85" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M140 159L294 237 464 151 310 76ZM140 159V108L294 184 464 100V151M294 184V237M140 108L208 65 363 139M464 100L386 55 310 76M294 184L363 139 464 100M208 65L240 26 397 101 363 139M187 182V132M236 207V157M347 211V157M403 183V130"/></g><path d="M414 43l28 9-12 6-4 13z" fill="#e27966"/></svg></div><p class="small gap">Move right to raise the roof. Move left to lower it.</p>'
    if kind == 'sonner':
        return '<h1>One notification for a save</h1><div class="steps gap"><div class="step"><h3>Saving…</h3><p class="small gap">The request is running.</p></div><div class="arrow">→</div><div class="step"><h3>Saved</h3><p class="small gap">The request succeeded.</p></div></div><p class="note gap">If the request fails, replace Saving… with “Couldn’t save. Try again.”</p>'
    if kind == 'discernment':
        return '<h1>Check the proposal before approving it</h1><div class="stack gap"><div class="panel">Does the estimate include the first three months of support?</div><div class="panel">Which evidence supports the 20% adoption assumption?</div><div class="panel">What result from a pilot would change your decision?</div></div>'
    if kind == 'editor':
        return '<h1>Interview highlight</h1><p class="gap">In 01:42 · Out 02:12 · 30 seconds</p><div class="timeline"><span>Interview A</span><span>Selected quote</span><span>Interview B</span></div><div class="paper gap"><h3>Caption at 01:51</h3><p class="gap">Split the long line after “the first lesson” to keep the caption readable.</p></div>'
    if kind == 'shotcraft':
        return '<h1>20-second product promo</h1><div class="steps gap"><div class="step"><h3>0–4 s</h3><p class="small gap">Open on the dashboard.</p></div><div class="step"><h3>4–12 s</h3><p class="small gap">Follow a real search.</p></div><div class="step"><h3>12–20 s</h3><p class="small gap">Open the result and hold on the main action.</p></div></div><p class="note gap">Sound cue at 12 s · Match the click to the detail view opening.</p>'
    if kind == 'web-effects':
        return '<h1>Reveal cards as they enter view</h1><div class="steps gap"><div class="step"><h3>Before scrolling</h3><p class="small gap">The next row sits below the viewport.</p></div><div class="arrow">→</div><div class="step"><h3>When visible</h3><p class="small gap">Cards fade in with a short rise.</p></div></div><p class="note gap">Reduced motion · Show cards immediately.</p>'
    if kind == 'weknora':
        return '<h1>What happens to late submissions?</h1><div class="paper gap"><h3>Source passage</h3><p class="gap">“Assignments submitted after the deadline lose 5% per calendar day.”</p><p class="small">Course Handbook · section 4.2 · page 9</p></div><p class="note gap">Open question · The passage gives no rule for approved extensions.</p>'
    if kind == 'hyperframes':
        return '<h1>15-second vertical explainer</h1><div class="timeline"><span>0–3 s · Open on the shelf</span><span>3–11 s · Find a skill</span><span>11–15 s · Show the result</span></div><div class="row gap"><div class="panel"><h3>Frame comparison</h3><p class="gap">Review the source and the rebuilt title at 00:03.</p></div><div class="panel"><h3>Export</h3><p class="gap">1080 × 1920 MP4 with captions.</p></div></div>'
    if kind == 'investigation':
        return '<h1>How does this unknown system work?</h1><div class="row gap"><div class="panel"><h3>Competing explanations</h3><p class="gap">H1 &nbsp; Fixed request limit</p><p class="gap">H2 &nbsp; Replenishing token bucket</p><p class="gap">H3 &nbsp; Network timing noise</p></div><div class="paper"><h3>Evidence log</h3><p class="gap">Burst traffic is rejected.<br>Steady traffic continues.</p><div class="rule"></div><h3>Next useful test</h3><p class="gap">Vary the pause before retrying.</p></div></div><p class="small gap">Observe &#8594; Test &#8594; Validate: compare predictions to a simple baseline.</p>'
    if kind == 'research-router':
        return '<h1>Find a workflow for your research</h1><div class="panel gap"><span class="tag">Your question</span><h2 class="gap">Which skill fits a staggered DiD study?</h2></div><div class="steps gap"><div class="step"><h3>Search the catalog</h3><p class="small gap">Match the method and research stage</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Select a skill</h3><p class="small gap">Read its instructions and references</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Confirm the design</h3><p class="small gap">Check the data before estimation</p></div></div><p class="small gap">Covers econometrics, literature reviews, data work, writing and replication.</p>'
    title = ESC(skill['title'])
    special = SPECIAL.get(skill['id'], (skill['title'], 'Start', 'Refine', 'Check'))
    labels = [ESC(x) for x in special[1:]]
    topic = ESC(special[0])
    uses = skill.get('useFor') or ['Ideas', 'Examples', 'Next steps']
    if kind == 'website':
        image = (ROOT / 'public/assets/skills/frontend-design.webp').as_uri()
        return f'<div class="nav"><b>FIELDNOTES</b><span>Work &nbsp; About &nbsp; Contact</span></div><div class="hero"><h1>Make room<br>for a clear idea.</h1><p class="gap">A useful page, designed around its content.</p><img src="{image}"></div><div class="row gap">' + ''.join(f'<div class="tile"><b>{ESC(u)}</b><span>One clear place to start.</span></div>' for u in uses[:3]) + '</div>'
    if kind == 'gemini-design':
        return '<h1>A bakery for the morning crowd</h1><p class="gap">A warm, lively page built around fresh bread and quick pickup.</p><div class="row gap"><div class="panel"><div class="label">VISUAL DIRECTION</div><h3>Sunlit bakery window</h3><div class="swatches gap"><i style="background:#183f8f"></i><i style="background:#ff6958"></i><i style="background:#f5c348"></i><i style="background:#f2f4fa"></i></div><p class="small gap">Two type families · three body sizes · readable contrast</p></div><div class="panel"><div class="label">OPENING SCREEN</div><h2>Warm bread.<br>On your way.</h2><p class="gap">Fresh loaves, ready for the walk to work.</p><span class="pill gap">See today’s menu</span><div class="rule"></div><p class="small">Review: phone layout · contrast · reduced motion</p></div></div>'
    if kind == 'brand':
        return f'<h1>{title}</h1><p class="gap">A consistent visual language</p><div class="swatches gap"><i></i><i></i><i></i><i></i></div><div class="row gap"><div><h2>Headings with character.</h2><p class="gap">Readable body text and one accent.</p></div><div class="panel"><h3>Spacing</h3><p class="gap">4 &nbsp; 8 &nbsp; 16 &nbsp; 24 &nbsp; 32</p><div class="bar blue"></div><div class="bar"></div></div></div>'
    if kind in ['polish', 'audit']:
        if kind == 'audit':
            return '<h1>A review you can act on</h1><div class="row gap"><div class="panel"><h2>Screen review</h2>' + ''.join(status(s) for s in ['Hierarchy', 'Text contrast', 'Aligned spacing']) + '</div><div class="stack"><div class="note">Make the primary action easier to find.</div><div class="note">Increase the contrast of secondary labels.</div><div class="note">Use one spacing rhythm across the cards.</div></div></div>'
        return '<div class="row"><div><div class="label">BEFORE</div><div class="rough"><h2>Everything<br>competes.</h2><p class="gap">Too many styles and actions.</p><span class="pill">Start now!</span><span class="pill">Learn more!</span><div class="bar coral gap"></div><div class="bar"></div></div></div><div><div class="label">AFTER</div><div class="clean"><h2>One clear<br>next step.</h2><p class="gap">Aligned spacing. Readable type.</p><span class="pill gap">Open the project</span><div class="rule"></div><p class="small">The content leads.<br>The interface supports it.</p></div></div></div>'
    if kind == 'mobile':
        return f'<div class="row"><div><h1>{title}</h1><p class="gap">A readable app screen</p><div class="gap">' + status('Clear navigation') + status('Comfortable touch controls') + status('Consistent components') + '</div></div><div class="phone"><div class="nav"><b>9:41</b><span>Today</span></div><h2>Your projects</h2><div class="tile"><b>Research notes</b><p>Ready for review</p></div><div class="tile"><b>New presentation</b><p>Continue the draft</p></div><div class="pill gap">Create a project</div></div></div>'
    if kind == 'design':
        if skill['id'] == 'prototype':
            return '<h1>An interactive prototype</h1><div class="row gap"><div class="phone"><div class="nav"><b>Home</b><span>Projects</span></div><h2>Your projects</h2><div class="tile"><b>Research notes</b><p>Open the details</p></div><span class="pill gap">View project</span></div><div class="arrow">&#8594;</div><div class="phone"><div class="nav"><b>Back</b><span>Details</span></div><h2>Research notes</h2><div class="tile"><b>Project brief</b><p>Information appears after the tap.</p></div><span class="pill gap">Continue</span></div></div>'
        return f'<h1>{topic}</h1><div class="row gap"><div class="panel"><div class="label">COMPONENTS</div><span class="pill">Continue</span><div class="tile gap">Search projects</div><div class="tile gap">A card with a clear title</div></div><div><div class="label">DESIGN CHOICES</div><div class="swatches"><i></i><i></i><i></i></div><div class="gap">' + ''.join(status(x) for x in labels) + '</div></div></div>'
    if kind in ['motion', 'video', 'lineart']:
        return f'<h1>{topic}</h1><div class="row gap">' + ''.join(f'<div><div class="frame"><i></i></div><p class="small gap">{label}</p></div>' for label in labels) + '</div><div class="timeline"><span>Scene &amp; motion</span><span>Captions</span><span>Sound / timing</span></div>'
    if kind in ['three', 'canvas']:
        art = '<svg viewBox="0 0 760 340" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke-width="4">'
        if kind == 'three':
            art += '<path d="M260 95 380 40 510 110 390 175Z" fill="#b9c9ef" stroke="#3657bd"/><path d="M260 95v150l130 65V175Z" fill="#7896dc" stroke="#3657bd"/><path d="M390 175 510 110v150l-120 50Z" fill="#e4a58c" stroke="#3657bd"/><ellipse cx="385" cy="200" rx="260" ry="95" stroke="#8394b9" transform="rotate(-16 385 200)"/>'
        else:
            for i in range(12):
                art += f'<ellipse cx="380" cy="170" rx="{34+i*14}" ry="115" stroke="{["#3657bd","#d78368","#d1ad55"][i%3]}" transform="rotate({i*15} 380 170)"/>'
        return f'<h1>{title}</h1><div class="art gap">{art}</g></svg></div>'
    if kind == 'rewrite':
        return '<h1>Say it like a person.</h1><div class="row gap"><div class="panel"><div class="label">FIRST DRAFT</div><p class="quote">Utilize our robust solution to unlock seamless, cutting-edge productivity.</p></div><div class="paper"><div class="label">REWRITTEN</div><p class="quote">Turn your notes into a clear first draft.</p><div class="rule"></div><p class="small">Same idea. Fewer empty words.</p></div></div>'
    if kind == 'adhd':
        return '<h1>Start with the next action.</h1><div class="paper gap"><h2>Open your project folder.</h2><p class="gap">1. Find the file you want to change.</p><p class="gap">2. Write down the result you need.</p><p class="gap">3. Make one small change and check it.</p></div>'
    if kind == 'research':
        return f'<h1>{topic}</h1><div class="row gap"><div class="paper"><h2>Research brief</h2><div class="rule"></div><p><b>Question</b><br>What does the evidence tell us?</p><p class="gap"><b>Findings</b><br>Connect each point to a source and explain its limits.</p></div><div class="stack">' + ''.join(f'<div class="panel"><span class="tag">{i+1}</span><h3 class="gap">{x}</h3><p class="small gap">Notes and links kept together.</p></div>' for i,x in enumerate(labels)) + '</div></div>'
    if kind in ['paper', 'document', 'update']:
        heading = 'A research question, clearly stated' if kind == 'paper' else 'Project proposal' if kind == 'document' else 'Weekly project update'
        sections = ['Question and contribution', 'Data and method', 'Evidence and limitations'] if kind == 'paper' else ['Background', 'Approach', 'Deliverables'] if kind == 'document' else ['Completed', 'Next steps', 'Needs a decision']
        return f'<div class="row"><div class="paper" style="flex:1.8"><h2>{heading}</h2><p class="gap">A document with a clear purpose and a structure the reader can follow.</p>' + ''.join(f'<h3 class="gap">{x}</h3><p>Keep the point specific. Connect it to the work and record what the reader needs next.</p>' for x in sections[:2]) + '</div><div class="panel"><h3>Outline</h3>' + ''.join(f'<p class="gap">{i+1}. {x}</p>' for i,x in enumerate(sections)) + '</div></div>'
    if kind == 'slides':
        return '<h1>A story across slides</h1><div class="row gap"><div class="slide"><span class="tag">1</span><h2 class="gap">The question</h2><p>What should the audience understand?</p></div><div class="slide"><span class="tag">2</span><h2 class="gap">The evidence</h2>' + plot() + '</div><div class="slide"><span class="tag">3</span><h2 class="gap">The next step</h2><p>Finish with one clear action.</p></div></div>'
    if kind == 'sheet':
        return '<h1>A working spreadsheet</h1><div class="row gap"><div style="flex:1.7"><div class="formula">D2 &nbsp; = B2 - C2</div><table><tr><th>Month</th><th>Income</th><th>Costs</th><th>Balance</th></tr><tr><td>Jan</td><td>1,200</td><td>800</td><td>400</td></tr><tr><td>Feb</td><td>1,400</td><td>900</td><td>500</td></tr><tr><td>Mar</td><td>1,600</td><td>1,000</td><td>600</td></tr></table></div><div class="panel"><h3>Monthly balance</h3>' + plot() + '</div></div>'
    if kind in ['pdf', 'convert']:
        return '<h1>' + ('Read and work with a PDF' if kind == 'pdf' else 'Turn a file into Markdown') + '</h1><div class="row gap"><div class="paper"><h2>Project notes</h2><p class="gap">A short document with headings, paragraphs and a table.</p><p class="gap" style="background:#fff0b8">Keep the useful structure.</p><div class="rule"></div><p>Next steps and supporting notes.</p></div><div class="arrow">&#8594;</div><div class="code"># Project notes\n\nA short document.\n\n## Next steps\n- Review the draft\n- Check the sources</div></div>'
    if kind in ['workflow', 'connector', 'reverse']:
        if kind == 'connector':labels=['Your agent','Connector','Your data / app']
        if kind == 'reverse':labels=['Inspect the program','Trace components','Explain behaviour']
        return f'<h1>{topic}</h1><div class="steps gap">' + '<div class="arrow">&#8594;</div>'.join(f'<div class="step"><div class="tag">{i+1}</div><h3 class="gap">{label}</h3></div>' for i,label in enumerate(labels)) + '</div><div class="panel gap"><h3>Keep the work connected</h3><p class="gap">Inputs, decisions, implementation and checks stay visible.</p></div>'
    if kind == 'test':
        return '<h1>Check the real page</h1><div class="row gap"><div class="panel"><h2>Browser check</h2><div class="hero gap" style="height:175px;padding:22px"><h2>Your page</h2><p class="gap">Content, navigation and controls.</p><span class="pill gap">Continue</span></div></div><div><h3>Test checklist</h3>' + ''.join(status(x) for x in ['Links and navigation','Form interactions','Mobile layout','Clear error messages']) + '</div></div>'
    if kind == 'skill':
        return '<h1>A reusable skill</h1><div class="row gap"><div class="code">my-skill/\n  SKILL.md\n  references/\n  scripts/\n  examples/</div><div class="paper"><h2>When to use it</h2><p class="gap">A specific task and a clear trigger.</p><h3 class="gap">Steps</h3><p>Inputs, actions and checks.</p><h3 class="gap">Expected result</h3><p>Something the user can verify.</p></div></div>'
    if kind == 'video-read':
        return f'<h1>{topic}</h1><div class="row gap"><div><div class="frame" style="height:220px"><i style="width:70px;height:70px;left:40%;top:70px;clip-path:polygon(0 0,100% 50%,0 100%)"></i></div><p class="small gap">00:08 &nbsp; A useful frame</p></div><div class="paper"><h3>Transcript / notes</h3><p class="gap">The main idea, the tools mentioned, and the next step.</p><div class="rule"></div><p>Keep timestamps so the source is easy to revisit.</p></div></div>'
    if kind == 'tiktok-metadata':
        return '<h1>A TikTok link, organised</h1><div class="paper gap"><h3>Creator</h3><p class="gap">Example creator</p><h3 class="gap">Caption and hashtags</h3><p class="gap">A short caption · #example</p><h3 class="gap">Engagement</h3><p class="gap">Views, likes and comments</p></div><p class="small gap">This example uses link metadata, not video or audio analysis.</p>'
    if kind == 'memory':
        return '<h1>Pick up where you left off.</h1><div class="row gap"><div class="stack"><div class="panel"><h3>Project direction</h3><p class="gap">The choices already agreed.</p></div><div class="panel"><h3>Last session</h3><p class="gap">What changed and why.</p></div></div><div class="paper"><h2>Next session</h2><p class="gap">The relevant decisions come back with the task.</p><div class="rule"></div><h3>Next step</h3><p class="gap">Continue from the verified state.</p></div></div>'
    if kind in ['code', 'review', 'terminal', 'standards']:
        left='function total(items) {\n  return items.reduce(\n    (sum, item) => sum + item.price,\n    0\n  );\n}'
        right='Change\n  Reuse one calculation helper.\n\nCheck\n  Empty input\n  Missing values\n  Expected total'
        heading=topic
        if kind=='review':right='Review note\n\nValidate item.price before\nadding it to the total.\n\nAdd a missing-value check.'
        if kind=='terminal':
            left='test: import\n  passed\ntest: validation\n  passed\ntest: browser route\n  passed\ntest: clipboard\n  passed'
            right='Tests: 4 passed\nFailures: 0\n\nImportant output retained.\nRepetitive lines condensed.';heading='Long output, a useful summary'
        if kind=='standards':
            left='<dialog id="confirm">\n  <h2>Continue?</h2>\n  <button>Confirm</button>\n</dialog>'
            right='Native dialog\n\nFocus management\nKeyboard dismissal\nBrowser support guidance';heading='Use the web platform well'
        return f'<h1>{heading}</h1><div class="row gap"><pre class="code">{ESC(left)}</pre><pre class="code" style="background:#edf1fb;color:#334d8e">{ESC(right)}</pre></div>'
    if kind == 'diagram':
        return f'<h1>{topic}</h1><div class="graph gap"><div class="tile"><h3>Page</h3><p class="gap">The user opens a view.</p></div><div class="line"></div><div class="tile"><h3>UI module</h3><p class="gap">The view reads its content.</p></div><div class="tile"><h3>Assets</h3><p class="gap">Images and styles.</p></div><div class="line"></div><div class="tile"><h3>Data</h3><p class="gap">Structured source records.</p></div></div>'
    if kind == 'notebook':
        return '<h1>A notebook grounded in sources</h1><div class="row gap"><div class="stack"><div class="panel"><h3>Your paper</h3><p class="gap">Source 1</p></div><div class="panel"><h3>Your notes</h3><p class="gap">Source 2</p></div></div><div class="paper"><h2>Ask about the material</h2><p class="gap">A concise answer with references back to the source.</p><div class="rule"></div><span class="tag">Source 1</span> <span class="tag">Source 2</span><h3 class="gap">Audio outline</h3><p class="gap">An introduction, key ideas and a recap.</p></div></div>'
    if kind == 'econ':
        return '<h1>From research data to a paper</h1><div class="steps gap"><div class="step"><h3>Data checks</h3><p class="small gap">IDs, merges, sample log</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Analysis</h3><p class="small gap">Design, model, inference</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Report</h3><p class="small gap">Tables, figures, slides</p></div></div><div class="row gap"><div class="paper"><h3>Decisions log</h3><p class="gap">Unit of observation<br>Treatment definition<br>Clustering level</p></div><div class="panel"><h3>Illustrative table layout</h3><table><tr><th>Term</th><th>Estimate</th></tr><tr><td>Treatment</td><td>+0.12</td></tr><tr><td>Standard error</td><td>0.04</td></tr></table></div></div>'
    if kind == 'harness':
        return '<h1>Compare two agent setups</h1><div class="row gap"><div class="panel"><h3>Baseline setup</h3><p class="gap">Same tasks, original prompts and tools.</p><p class="gap">Score: to be measured</p></div><div class="arrow">&#8594;</div><div class="panel"><h3>Edited setup</h3><p class="gap">Same tasks, one harness change.</p><p class="gap">Score: to be measured</p></div></div><div class="panel gap"><h3>Next step</h3><p class="gap">Keep the edit if the gain holds on a second run.</p></div>'
    if kind == 'status':
        return '<h1>See what Claude is doing</h1><div class="row gap"><div class="panel"><h3>Context</h3><p class="gap">How full the session is</p></div><div class="panel"><h3>Tools</h3><p class="gap">What is running now</p></div><div class="panel"><h3>Agents</h3><p class="gap">Helpers and their tasks</p></div></div>'
    if kind == 'setup':
        return '<h1>Automations for this project</h1><p class="small gap">Each suggestion says what it does and when it runs.</p><div class="panel gap"><span class="tag">Project review</span><h2 class="gap">A web app with tests and a docs folder</h2></div><div class="row gap"><div class="panel"><h3>Hook</h3><p class="small gap">Format and lint after each edit</p></div><div class="panel"><h3>Subagent</h3><p class="small gap">Review changes before commit</p></div><div class="panel"><h3>MCP server</h3><p class="small gap">Read the issue tracker</p></div></div>'
    if kind == 'marketing':
        return '<h1>From goal to campaign</h1><div class="row gap"><div class="panel"><h3>Conversion</h3><p class="gap">Page and signup improvements</p></div><div class="panel"><h3>Copy</h3><p class="gap">Clear headlines and calls to action</p></div><div class="panel"><h3>Search</h3><p class="gap">Keywords and page structure</p></div></div><div class="panel gap"><h3>Next step</h3><p class="gap">Pick one change and test it.</p></div>'
    if kind == 'finder':
        return '<h1>Find the right skill</h1><div class="panel gap"><span class="tag">Your request</span><h2 class="gap">Turn my notes into slides</h2></div><div class="steps gap"><div class="step"><h3>Search</h3><p class="small gap">Look up matching skills</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Compare</h3><p class="small gap">Read what each does</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Install</h3><p class="small gap">Only after you agree</p></div></div>'
    if kind == 'delegate':
        return '<h1>Delegate, then remember</h1><div class="row gap"><div class="stack"><div class="panel"><h3>Helper 1</h3><p class="gap">Researches one task</p></div><div class="panel"><h3>Helper 2</h3><p class="gap">Works on another task</p></div></div><div class="paper"><h3>Dated wiki</h3><p class="gap">What each helper learned, ready for the next session.</p></div></div>'
    if kind == 'tutor':
        return '<h1>Learn it over several sessions</h1><div class="steps gap"><div class="step"><h3>Goal</h3><p class="small gap">Why you want to learn it</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Lesson</h3><p class="small gap">One step at a time</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Notes</h3><p class="small gap">Saved for next time</p></div></div>'
    if kind == 'machine':
        return '<h1>An idea, built as a machine</h1><div class="row gap"><div class="panel"><h3>Your idea</h3><p class="gap">How a rate limiter works</p></div><div class="arrow">&#8594;</div><div class="panel"><h3>Interactive figure</h3><p class="gap">Parts that move and respond to clicks</p></div></div>'
    if kind == 'psychology':
        return '<h1>Why people choose</h1><div class="row gap"><div class="panel"><h3>Anchoring</h3><p class="gap">The first number shapes the rest</p></div><div class="panel"><h3>Social proof</h3><p class="gap">People follow other people</p></div><div class="panel"><h3>Scarcity</h3><p class="gap">Limited things feel valuable</p></div></div><div class="panel gap"><h3>Check</h3><p class="gap">Is the tactic honest?</p></div>'
    if kind == 'libdocs':
        return '<h1>Current docs, not old memory</h1><div class="row gap"><div class="panel"><h3>Your question</h3><p class="gap">How do I set this up in the version I use?</p></div><div class="arrow">&#8594;</div><div class="panel"><h3>Current docs</h3><p class="gap">The latest page for that version is fetched and used in the answer.</p></div></div>'
    if kind == 'looping':
        return '<h1>Repeat until it is done</h1><div class="steps gap"><div class="step"><h3>Work</h3><p class="small gap">Try the task</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Check</h3><p class="small gap">Look at the result</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Again</h3><p class="small gap">Same prompt, new pass</p></div></div><div class="panel gap"><h3>Stops when</h3><p class="gap">The finish word appears, or the iteration limit is reached.</p></div>'
    if kind == 'speckit':
        return '<h1>Spec first, then build</h1><div class="steps gap"><div class="step"><h3>Specify</h3><p class="small gap">What and why</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Plan</h3><p class="small gap">How</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Tasks</h3><p class="small gap">In order</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Build</h3><p class="small gap">Step by step</p></div></div>'
    if kind == 'catalog':
        return '<h1>Browse, copy, run</h1><div class="row gap"><div class="panel"><h3>Agents</h3><p class="gap">Single and multi-agent apps</p></div><div class="panel"><h3>RAG apps</h3><p class="gap">Chat with your own documents</p></div><div class="panel"><h3>Agent skills</h3><p class="gap">Add-ons for coding tools</p></div></div><div class="panel gap"><h3>Before you run</h3><p class="gap">Read the app README to see what it needs.</p></div>'
    if kind == 'deploy':
        return '<h1>From plan to live site</h1><div class="steps gap"><div class="step"><h3>Plan</h3><p class="small gap">What will change</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Preview</h3><p class="small gap">Check it first</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Live</h3><p class="small gap">Only after you agree</p></div></div>'
    if kind == 'styles':
        return '<h1>Ten styles from the reference</h1><div class="row gap"><div><div class="label">STYLE OPTIONS</div><div style="display:flex;flex-wrap:wrap;gap:8px"><span class="pill">Pixel Art</span><span class="pill">Chalkboard</span><span class="pill">Line Art</span><span class="pill">PS2 3D</span><span class="pill">Comic Book</span><span class="pill">Flat Vector</span><span class="pill">Gold Line Art</span><span class="pill">3D CGI</span><span class="pill">Lego Style</span><span class="pill">Clay 3D</span></div></div><div class="panel"><div class="label">PROMPT EXAMPLE</div><h3>Three delivery riders</h3><p class="gap">Green, pink and orange motorcycles approach the camera. KLCC and Menara Kuala Lumpur in the background.</p><div class="rule"></div><span class="pill">Clay 3D claymation</span><p class="small gap">Compare it with Lego Style or Flat Vector.</p></div></div>'
    if kind == 'kw-bluf':
        return '<h1>Answer first</h1><div class="panel gap"><span class="tag">Your question</span><h2 class="gap">Should we switch tools?</h2></div><div class="paper gap"><h3>Bottom line</h3><p class="gap">A short answer first, then the reasons.</p></div>'
    if kind == 'kw-mece':
        return '<h1>No overlap, nothing missing</h1><div class="row gap"><div class="panel"><h3>Reason 1</h3><p class="gap">Pipeline</p></div><div class="panel"><h3>Reason 2</h3><p class="gap">Conversion</p></div></div><div class="row gap"><div class="panel"><h3>Reason 3</h3><p class="gap">Pricing</p></div><div class="panel"><h3>Reason 4</h3><p class="gap">Retention</p></div></div>'
    if kind == 'kw-premortem':
        return '<h1>It is April. The launch failed.</h1><p class="gap">Here is why:</p><div class="stack gap"><div class="panel"><h3>1 &nbsp; Review delays</h3></div><div class="panel"><h3>2 &nbsp; Onboarding drop-off</h3></div><div class="panel"><h3>3 &nbsp; Servers under load</h3></div></div>'
    if kind == 'kw-rubric':
        return '<h1>Score each part</h1><div class="row gap"><div class="panel"><h3>Clarity</h3></div><div class="panel"><h3>Hook</h3></div></div><div class="row gap"><div class="panel"><h3>Proof</h3></div><div class="panel"><h3>Call to action</h3></div></div><div class="panel gap"><h3>Weakest part</h3><p class="gap">Marked, so you know what to fix first.</p></div>'
    if kind == 'kw-factcheck':
        return '<h1>Check each claim</h1><div class="stack gap"><div class="panel"><h3>Claim 1 &nbsp; &#10003; Checked</h3></div><div class="panel"><h3>Claim 2 &nbsp; ! Not sure</h3></div><div class="panel"><h3>Claim 3 &nbsp; &#10003; Checked</h3></div><div class="panel"><h3>Claim 4 &nbsp; ! Not sure</h3></div></div>'
    if kind == 'loops':
        return '<h1>Four kinds of loop</h1><div class="row gap"><div class="panel"><h3>Turn-based</h3><p class="small gap">Claude decides when it is done</p></div><div class="panel"><h3>Goal-based</h3><p class="small gap">Stops when the goal is met</p></div></div><div class="row gap"><div class="panel"><h3>Time-based</h3><p class="small gap">Repeats on a timer</p></div><div class="panel"><h3>Proactive</h3><p class="small gap">Runs on an event or schedule</p></div></div>'
    if kind == 'widget':
        return '<h1>One blunt line</h1><div class="row gap"><div class="panel"><h3>Cold day</h3><p class="gap">Wear the big coat.</p><p class="small gap">28&deg; &middot; NYC</p></div><div class="panel"><h3>Rainy day</h3><p class="gap">Bring an umbrella.</p><p class="small gap">54&deg; &middot; NYC</p></div></div>'
    if kind == 'siteinsp':
        return '<h1>Look from one site, words from you</h1><div class="steps gap"><div class="step"><h3>Link</h3><p class="small gap">A site you like</p></div><div class="arrow">&#8594;</div><div class="step"><h3>5 questions</h3><p class="small gap">One at a time</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Your page</h3><p class="small gap">One page, built</p></div></div>'
    if kind == 'motioncanvas':
        return '<h1>An idea becomes an animated explainer</h1><div class="steps gap"><div class="step"><h3>Idea</h3><p class="small gap">How a prism splits light</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Scene code</h3><p class="small gap">Claude writes it</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Preview</h3><p class="small gap">Plays in the browser</p></div></div>'
    if kind == 'manim':
        return '<h1>Maths in motion</h1><div class="steps gap"><div class="step"><h3>Equation</h3><p class="small gap">y = sin(x)</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Scene file</h3><p class="small gap">Python, written by Claude</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Video</h3><p class="small gap">Rendered on your computer</p></div></div>'
    if kind == 'matterjs':
        return '<h1>Real physics on a web page</h1><div class="steps gap"><div class="step"><h3>Gravity</h3><p class="small gap">Objects fall</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Collide</h3><p class="small gap">Objects hit each other</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Bounce</h3><p class="small gap">And settle</p></div></div>'
    if kind == 'animejs':
        return '<h1>Timelines and stagger</h1><div class="steps gap"><div class="step"><h3>Timeline</h3><p class="small gap">Steps play in order</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Stagger</h3><p class="small gap">Each item starts a little later</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Loop</h3><p class="small gap">Repeats</p></div></div>'
    if kind == 'blender':
        return '<h1>Describe it, Claude builds it in Blender</h1><div class="steps gap"><div class="step"><h3>Prompt</h3><p class="small gap">Describe the scene</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Blender</h3><p class="small gap">Claude runs the steps</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Scene</h3><p class="small gap">Model, rig, keyframes</p></div></div>'
    if kind == 'mojs':
        return '<h1>Burst on click</h1><div class="row gap"><div class="panel"><h3>Trigger</h3><p class="small gap">Button click</p></div><div class="arrow">&#8594;</div><div class="panel"><h3>Burst</h3><p class="small gap">Small circles pop out</p></div></div>'
    if kind == 'flubber':
        return '<h1>Circle to star to square</h1><div class="steps gap"><div class="step"><h3>Circle</h3><p class="small gap">Start shape</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Star</h3><p class="small gap">Morphs smoothly</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Square</h3><p class="small gap">End shape</p></div></div>'
    if kind == 'lottie':
        return '<h1>Plays a Lottie file</h1><div class="steps gap"><div class="step"><h3>.json</h3><p class="small gap">From After Effects</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Web page</h3><p class="small gap">Plays and loops</p></div></div>'
    if kind == 'rive':
        return '<h1>Interactive state</h1><div class="row gap"><div class="panel"><h3>Off</h3><p class="small gap">Default state</p></div><div class="arrow">&#8594;</div><div class="panel"><h3>On</h3><p class="small gap">Reacts to a click</p></div></div>'
    if kind == 'animxyz':
        return '<h1>Cards slide in</h1><div class="stack gap"><div class="panel"><h3>Card 1</h3></div><div class="panel"><h3>Card 2</h3></div><div class="panel"><h3>Card 3</h3></div></div>'
    if kind == 'antialg':
        return '<h1>Names that are not the obvious ones</h1><div class="row gap"><div class="panel"><h3>First idea</h3><p class="big gap">BrewCart</p><p class="small gap">The most average pick.</p></div><div class="arrow">&#8594;</div><div class="panel"><h3>After Antialgorithm</h3><p class="big accent gap">Second Wind</p><p class="small gap">Less predictable, and it still says coffee.</p></div></div>'
    if kind == 'scrollsite':
        return '<h1>A page that changes as you scroll</h1><div class="steps gap"><div class="step"><h3>0%</h3><p class="small gap">Dust covers the Moon</p></div><div class="arrow">&#8594;</div><div class="step"><h3>50%</h3><p class="small gap">The title appears</p></div><div class="arrow">&#8594;</div><div class="step"><h3>100%</h3><p class="small gap">Earth rises</p></div></div>'
    if kind == 'visualize':
        return '<h1>How a jet engine works, step by step</h1><div class="steps gap"><div class="step"><h3>1 &nbsp; Figure</h3><p class="small gap">The fan splits the air</p></div><div class="arrow">&#8594;</div><div class="step"><h3>2 &nbsp; Voice</h3><p class="small gap">Each step is explained aloud</p></div><div class="arrow">&#8594;</div><div class="step"><h3>3 &nbsp; Predict</h3><p class="small gap">Guess before it plays</p></div></div>'
    if kind == 'shorts':
        return '<h1>A cartoon Short, built from code</h1><div class="steps gap"><div class="step"><h3>Story</h3><p class="small gap">Three scenes</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Scenes</h3><p class="small gap">3D, in a browser</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Captions</h3><p class="small gap">Follow each word</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Render</h3><p class="small gap">A vertical video</p></div></div>'
    if kind == 'sprites':
        return '<h1>Four views become a spinning sprite</h1><div class="row gap"><div class="panel"><h3>Top</h3></div><div class="panel"><h3>Front</h3></div><div class="panel"><h3>Side</h3></div><div class="panel"><h3>Back</h3></div></div><div class="timeline"><span>Stack the layers</span><span>Turn 360&deg;</span></div>'
    if kind == 'openmotion':
        return '<h1>Remake a reference video with your brand</h1><div class="timeline"><span>Reference &middot; 13 s</span><span>Shots rebuilt</span><span>Your brand and words</span></div><div class="row gap"><div class="panel"><h3>Shot list</h3><p class="small gap">Opening, product, call to action</p></div><div class="panel"><h3>Timeline</h3><p class="small gap">Edit the timing, then render an MP4</p></div></div>'
    if kind == 'cinefilm':
        return '<h1>A 36-second film, built from code</h1><div class="steps gap"><div class="step"><h3>Idea</h3><p class="small gap">One sentence</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Script</h3><p class="small gap">Timed scenes</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Two scenes</h3><p class="small gap">You approve them</p></div><div class="arrow">&#8594;</div><div class="step"><h3>Render</h3><p class="small gap">An MP4 with sound</p></div></div>'
    if kind == 'tastesite':
        return '<h1>A bakery site, one idea per screen</h1><div class="steps gap"><div class="step"><h3>1 &nbsp; Hero</h3><p class="small gap">Fresh bread, real photo</p></div><div class="arrow">&#8594;</div><div class="step"><h3>2 &nbsp; Menu</h3><p class="small gap">Five items, real prices</p></div><div class="arrow">&#8594;</div><div class="step"><h3>3 &nbsp; Visit</h3><p class="small gap">Hours and map</p></div></div><div class="timeline"><span>Checked at 1440 px</span><span>Checked at 390 px</span><span>Equal edges</span></div>'
    raise ValueError(kind)


def get_skills():
    code = "const fs=require('fs'),vm=require('vm'),c={window:{}};vm.runInNewContext(fs.readFileSync('public/skills.js','utf8'),c);process.stdout.write(JSON.stringify([...c.window.SKILL_DATA.skills,...c.window.SKILL_DATA.collections]));"
    return json.loads(subprocess.check_output(['node', '-e', code], cwd=ROOT, text=True, encoding='utf-8'))


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--only', help='comma-separated IDs');args=parser.parse_args()
    skills=get_skills();missing={s['id'] for s in skills}-KINDS.keys();assert not missing, f'Add purposeful preview content for {missing}'
    selected=set(args.only.split(',')) if args.only else {s['id'] for s in skills}
    OUT.mkdir(parents=True,exist_ok=True);work=Path(tempfile.mkdtemp(prefix='skill-preview-pages-'))
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True);page=browser.new_page(viewport={'width':960,'height':600},device_scale_factor=1)
        for skill in skills:
            if skill['id'] not in selected:continue
            kind=KINDS[skill['id']];body=make_body(skill,kind)
            page_html=f'<!doctype html><html lang="en"><meta charset="utf-8"><title>Sample output: {ESC(skill["title"])}</title><style>{CSS}</style><body><div class="sample"><div class="top"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span>{ESC(skill["title"])} · illustrative example</span></div><div class="body">{body}</div><div class="footer">Sample output · illustrative content and values</div></div></body></html>'
            fixture=work/(skill['id']+'.html');fixture.write_text(page_html,encoding='utf-8');page.goto(fixture.as_uri());page.screenshot(path=str(work/(skill['id']+'.png')))
            image=Image.open(work/(skill['id']+'.png')).convert('RGB');image.save(OUT/(skill['id']+'-sample.webp'),quality=86,method=6)
        browser.close()
    records=[]
    for skill in skills:
        ident=skill['id'];kind=KINDS[ident];records.append({'id':ident,'title':skill['title'],'label':'Sample output','caption':CAPTIONS[kind],'sampleSrc':f'assets/previews/{ident}-sample.webp','images':[{'src':f'assets/previews/{ident}-sample.webp','label':'Example','alt':f'Illustrative example for {skill["title"]}. {CAPTIONS[kind]}','width':960,'height':600}]})
    # Creator screenshots are added by the source-capture step, never presented as our results.
    authored=OUT/'creator-examples.json'
    if authored.exists():
        overrides=json.loads(authored.read_text(encoding='utf-8'))
        for record in records:
            if record['id'] in overrides:record.update(overrides[record['id']])
    # Image-led examples are illustrations, not screenshots of actual skill runs.
    illustrated=OUT/'illustrated-examples.json'
    if illustrated.exists():
        overrides=json.loads(illustrated.read_text(encoding='utf-8'))
        for record in records:
            if record['id'] in overrides:record.update(overrides[record['id']])
    (OUT/'manifest.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    (ROOT/'public/preview-data.js').write_text('// Generated by scripts/build-skill-previews.py.\nwindow.SKILL_PREVIEW_DATA = '+json.dumps({r['id']:r for r in records},ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
    print(f'Prepared {len(records)} preview records; rendered {len(selected)} labelled samples.')
    print(f'Preview source pages: {work}')


if __name__=='__main__':main()
