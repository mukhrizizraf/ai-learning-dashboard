(() => {
  let scheduled = false;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const update = () => {
    const p = Math.max(0, Math.min(1, window.scrollY / (innerHeight * 1.5)));
    document.body.classList.toggle('landing-scrolled', window.scrollY > (document.querySelector('.landing-hero-space')?.offsetHeight || innerHeight) - 10);
    document.documentElement.style.setProperty('--hero-progress', reduce.matches ? 0 : p);
    scheduled = false;
  };
  const request = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request, { passive: true });
  reduce.addEventListener('change', request);
  update();
})();
