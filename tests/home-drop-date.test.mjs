import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('home date uses the newest drop and counts its recommendations', async () => {
  const elements = Object.fromEntries(['drop-date', 'drop-pill', 'dd-num', 'dd-mon', 'dd-n']
    .map(id => [id, { textContent: '', href: '', setAttribute(name, value) { this[name] = value; } }]));
  const context = vm.createContext({
    window: {
      SKILL_DATA: { skills: [{ added: '2026-12-17' }], collections: [] },
      SKILL_DROP_LOG: [
        { date: '2026-12-21', items: [{}, {}] },
        { date: '2026-12-21', items: [{}] }
      ]
    },
    document: { getElementById: id => elements[id] },
    Date
  });
  vm.runInContext(await readFile(new URL('../public/home-drop-date.js', import.meta.url), 'utf8'), context);
  assert.equal(elements['dd-num'].textContent, 21);
  assert.equal(elements['dd-n'].textContent, '3 picks');
  assert.equal(elements['drop-pill'].textContent, '21 Dec · 3 picks');
  assert.equal(elements['drop-pill'].href, './shelf.html#drops=2026-12-21');
});
