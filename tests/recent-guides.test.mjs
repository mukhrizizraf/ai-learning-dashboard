import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('recent skills show task-specific steps and a usable combination prompt', async () => {
  const context = vm.createContext({ window: {} });
  for (const file of ['skills.js', 'preview-data.js', 'skill-previews.js']) vm.runInContext(await readFile('public/' + file, 'utf8'), context);
  const ids = ['gemini-frontend-design','motionmaxxing','contentskills','antialgorithm','ai-studio','visualize','claude-shorts','sprite-stacking','openmotion','cinecode'];
  for (const id of ids) {
    const skill = context.window.SKILL_DATA.skills.find(item => item.id === id);
    const guide = context.window.SkillPreviews.guide(skill);
    assert.match(guide, /Copy combination prompt/, id);
    assert.match(guide, /shelf\.html#skill=/, id);
    assert.match(guide, /data-copy=/, id);
    if (!skill.steps) assert.doesNotMatch(guide, /<strong>Prepare\.<\/strong>/, id);
    assert.ok(context.window.SkillPreviews.markup(id), id);
  }
});
test('every skill offers a distinct linked partner and copyable combination', async () => {
  const context = vm.createContext({ window: {} });
  for (const file of ['skills.js', 'preview-data.js', 'skill-previews.js']) vm.runInContext(await readFile('public/' + file, 'utf8'), context);
  const { SKILL_DATA: catalog, SkillPreviews: renderer } = context.window;
  for (const skill of catalog.skills) {
    const html = renderer.pairing(skill);
    assert.match(html, /Copy combination prompt/, skill.id);
    const match = html.match(/shelf\.html#skill=([a-z0-9-]+)/);
    assert.ok(match, skill.id);
    assert.notEqual(match[1], skill.id);
    assert.ok(catalog.skills.some(item => item.id === match[1]), skill.id);
    assert.match(renderer.guide(skill), /How it works/, skill.id);
  }
});
