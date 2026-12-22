(() => {
  let scheduled = false;
  const update = () => {
    document.body.classList.toggle('landing-scrolled', window.scrollY > innerHeight * 0.6);
    scheduled = false;
  };
  addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
