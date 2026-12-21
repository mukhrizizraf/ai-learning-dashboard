(() => {
  const catalog = window.SKILL_DATA;
  if (!catalog) return;

  const skills = [...catalog.skills, ...(catalog.collections || [])];
  const drops = window.SKILL_DROP_LOG || [];
  const latest = [...skills.map(skill => skill.added), ...drops.map(drop => drop.date)]
    .filter(Boolean).sort().at(-1);
  if (!latest) return;

  const sourceDrops = drops.filter(drop => drop.date === latest);
  const count = skills.filter(skill => skill.added === latest).length
    + sourceDrops.reduce((total, drop) => total + drop.items.length, 0);
  const date = new Date(latest + 'T00:00:00');
  const month = date.toLocaleString('en-GB', { month: 'short' });
  const day = date.getDate();
  const label = sourceDrops.length ? 'picks' : 'new';
  const href = './shelf.html#drops=' + latest;
  const poster = document.getElementById('drop-date');
  const pill = document.getElementById('drop-pill');

  document.getElementById('dd-num').textContent = day;
  document.getElementById('dd-mon').textContent = month.toUpperCase();
  document.getElementById('dd-n').textContent = count + ' ' + label;
  poster.href = href;
  pill.href = href;
  pill.textContent = day + ' ' + month + ' · ' + count + ' ' + label;
  pill.setAttribute('aria-label', 'Recommendations for ' + day + ' ' + month + ': ' + count);
})();
