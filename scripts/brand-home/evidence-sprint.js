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
  // Start with real links. Collapse them only when there is a working toggle.
  const languages = document.querySelector('.sprint-lang');
  const toggle = languages.querySelector('.language-button');
  const narrow = matchMedia('(max-width: 760px)');
  const closeMenu = () => toggle.setAttribute('aria-expanded', 'false');
  const resize = () => {
    closeMenu();
    toggle.hidden = !narrow.matches;
  };
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('pointerdown', e => { if (!languages.contains(e.target)) closeMenu(); });
  languages.addEventListener('focusout', e => {
    if (e.relatedTarget && !languages.contains(e.relatedTarget)) closeMenu();
  });
  languages.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeMenu(); toggle.focus(); }
  });
  narrow.addEventListener('change', resize);
  resize();
  const keepSection = () => {
    const section = ['#call', '#video'].includes(location.hash) ? location.hash : '';
    document.querySelectorAll('.sprint-lang a').forEach(link => { link.hash = section; });
  };
  window.addEventListener('hashchange', keepSection);
  keepSection();

  const player = document.querySelector('.film-player');
  if (player) {
    const movie = player.querySelector('video');
    const start = player.querySelector('button');
    const fallback = player.querySelector('a');
    // Native controls also work without JavaScript. Only fetch media on request.
    const reveal = () => { start.hidden = true; movie.controls = true; };
    const failed = () => { reveal(); fallback.hidden = false; };
    movie.addEventListener('error', failed);
    movie.addEventListener('play', reveal);
    if (movie.error || !movie.canPlayType('video/mp4')) {
      failed();
    } else {
      movie.controls = false;
      start.hidden = false;
      start.addEventListener('click', () => {
        reveal();
        movie.focus({preventScroll:true});
        movie.play().catch(failed);
      });
    }
  }
})();
