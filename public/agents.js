(() => {
  const toast = document.getElementById('agent-toast');
  let timer;
  document.addEventListener('click', async e => {
    const button = e.target.closest('[data-copy]');
    if (!button) return;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      toast.textContent = 'Task copied. Replace the bracketed details.';
    } catch {
      toast.textContent = 'Copy unavailable. Use the instructions in the downloaded file.';
    }
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2600);
  });
})();
