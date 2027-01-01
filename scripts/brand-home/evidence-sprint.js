// Keep both answers and all four phases readable if scripting is unavailable.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const observers = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting || target.closest('[hidden]')) continue;
      if (!reduced.matches) target.src = target.dataset.motion;
      observers.unobserve(target);
    }
  }, {threshold:0.45});

  for (const group of document.querySelectorAll('[data-switch]')) {
    const controls = group.querySelector('[data-selector]');
    const buttons = Array.from(controls.children);
    function show(index) {
      buttons.forEach((button, i) => {
        const active = i === index;
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        button.setAttribute('aria-pressed', String(active));
        panel.hidden = !active;
        const guide = panel.querySelector('.guide');
        if (guide && observers) {
          if (active) observers.observe(guide);
          else observers.unobserve(guide);
        }
      });
    }
    buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
    show(Number(group.dataset.switch));
    controls.hidden = false;
  }
  const guides = document.querySelectorAll('.guide');
  for (const img of guides) {
    img.dataset.still = img.src;
    if (observers && !img.closest('[data-switch]')) observers.observe(img);
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) guides.forEach(img => { img.src = img.dataset.still; });
  });
  const keepSection = () => {
    const section = location.hash === '#call' ? '#call' : '';
    document.querySelectorAll('.sprint-lang a').forEach(link => { link.hash = section; });
  };
  window.addEventListener('hashchange', keepSection);
  keepSection();
})();
