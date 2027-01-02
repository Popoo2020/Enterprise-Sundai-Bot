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
  // Use the same form, prices, evidence and media at every width. Native
  // disclosures only collect existing content after scripting is available.
  const narrow = matchMedia('(max-width: 760px)');
  // Keep full words in a single text run for desktop font shaping.
  // The inline variants still work with CSS alone when scripting is off.
  const title = document.querySelector('.fr-title');
  const responsiveTitle = title.cloneNode(true);
  const wideTitle = title.cloneNode(true);
  wideTitle.querySelector('.phone')?.remove();
  wideTitle.querySelectorAll('.wide').forEach(span => span.replaceWith(...span.childNodes));
  wideTitle.normalize();
  const film = document.querySelector('#video');
  const screening = film.querySelector('.screening');
  const sources = Array.from(document.querySelectorAll('[data-collect]'), fold => {
    const nodes = Array.from(document.querySelectorAll(fold.dataset.collect));
    if (nodes[0].matches('.fr-frameworks')) {
      fold.querySelector('summary span').textContent = nodes[0].querySelector('h2').textContent;
    }
    return {fold, nodes};
  });
  const more = document.querySelector('.further');
  const original = [];
  const move = (node, parent, before = null) => {
    const marker = document.createComment('wide');
    node.before(marker);
    original.push(() => marker.replaceWith(node));
    parent.insertBefore(node, before);
  };
  const panels = [...document.querySelectorAll('.deliver details, .faq-list details')];
  const expanded = new Map();
  function updateLayout() {
    const mobile = narrow.matches;
    const heading = (mobile ? responsiveTitle : wideTitle).cloneNode(true);
    title.replaceChildren(...heading.childNodes);
    if (mobile) {
      for (const panel of panels) {
        expanded.set(panel, panel.open);
        panel.open = false;
      }
      for (const {fold, nodes} of sources) {
        let container = fold;
        if (nodes[0].parentElement.tagName === 'DL') {
          container = document.createElement('dl');
          fold.append(container);
          original.push(() => container.remove());
        }
        for (const node of nodes) move(node, container);
        fold.hidden = false;
      }
      move(document.querySelector('.demo-intro p:last-of-type'), document.querySelector('.overview'));
      const call = document.getElementById('call');
      move(film, call.parentElement, call);
      move(film.querySelector('.film-player'), screening);
      move(film.querySelector('.film-body > p'), screening);
      screening.open = location.hash === '#video' || !film.querySelector('video').paused;
    } else {
      while (original.length) original.pop()();
      for (const [panel, open] of expanded) panel.open = open;
      for (const {fold} of sources) fold.hidden = true;
    }
    screening.hidden = more.hidden = !mobile;
    document.body.classList.toggle('compact', mobile);
  }
  updateLayout();
  narrow.addEventListener('change', updateLayout);
  screening.addEventListener('toggle', () => {
    if (narrow.matches && !screening.open) film.querySelector('video').pause();
  });
  const keepSection = () => {
    const section = ['#call', '#video', '#pricing', '#after-setup'].includes(location.hash) ? location.hash : '';
    if (section === '#video' && narrow.matches) screening.open = true;
    document.querySelectorAll('.sprint-lang a').forEach(link => { link.hash = section; });
  };
  window.addEventListener('hashchange', keepSection);
  keepSection();

  // Draw the check marks once when the visitor reaches each comparison.
  // The table and all marks are visible without animation or JavaScript.
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        seen.unobserve(entry.target);
        entry.target.classList.add('seen');
      }
    }, {rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('.sprint-matrix').forEach(el => seen.observe(el));
  }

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
