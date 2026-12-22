import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('every source drop explains how its recommendations relate', async () => {
  const context = vm.createContext({ window: {} });
  vm.runInContext(await readFile('public/drop-log.js', 'utf8'), context);
  const drops = context.window.SKILL_DROP_LOG;
  assert.ok(drops.every(drop => drop.relationship?.label && drop.relationship?.detail));
  const mixed = drops.find(drop => drop.title === 'Five resources for polished builds');
  assert.equal(mixed.items.find(item => item.name === 'Anime.js').cat, 'motion');
  assert.equal(mixed.items.find(item => item.name === 'Bklit UI').cat, 'design');
  assert.equal(mixed.items.find(item => item.name === 'Manus').cat, 'workflow');
  assert.match(mixed.relationship.detail, /does not require|none.*requires/i);
});

test('agent guide links to three usable Claude Code starter files', async () => {
  const html = await readFile('public/agents.html', 'utf8');
  for (const name of ['software-tester', 'research-paper-assistant', 'textbook-assistant']) {
    assert.ok(html.includes(`agent-templates/${name}.md`));
    const file = await readFile(`public/agent-templates/${name}.md`, 'utf8');
    assert.match(file.replace(/\r\n/g, '\n'), new RegExp(`^---\\s*\\nname: ${name}\\n`, 'm'));
    assert.match(file, /description:/);
  }
  assert.match(html, /Codex does not automatically load Claude Code subagent files/);
});
