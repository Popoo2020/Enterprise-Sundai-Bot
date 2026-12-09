(() => {
  const root = document.querySelector('.pc-sections:not(.pc-business)');
  if (!root) return;
  function translate() {
    const l = ((document.documentElement.lang || window.sundaiLang || 'he').split('-')[0]);
    root.querySelectorAll('[data-he][data-en]').forEach(node => { const value = node.dataset[l] || node.dataset.en; if(node.textContent!==value) node.textContent=value; });
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){entry.target.classList.add('pc-entered');io.unobserve(entry.target);}
    }),{threshold:.18});
    root.querySelectorAll('.pc-chapter').forEach(c=>io.observe(c));
  }
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
  window.addEventListener('sundai:locale',translate);
  translate();
})();

// The homepage uses the same section and example IDs in every language.
(() => {
  const examples = document.getElementById('examples');
  const header = document.querySelector('.fr-header');
  const library = examples?.querySelector('.biz-library');
  if (!library || !header) return;

  const cases = [...examples.querySelectorAll('details.biz-case[id]')];
  const sections = [...document.querySelectorAll('main section[id]:not(#evidence), main aside[id], #examples')].reverse();
  let latest, selected;
  for (const item of cases) {
    item.addEventListener('toggle', () => {
      if (item.open) latest = selected = item;
      else if (selected === item) selected = null;
    });
  }

  // Focusing the sticky language menu can scroll the selected case off screen.
  // Keep that choice until the visitor moves on or follows a different anchor.
  const release = () => { selected = null; };
  for (const event of ['wheel', 'touchmove']) {
    window.addEventListener(event, release, {passive:true});
  }
  window.addEventListener('keydown', event => {
    if (event.key === ' ' && event.target.closest?.('summary, button')) return;
    if (['PageUp','PageDown','Home','End','ArrowUp','ArrowDown',' '].includes(event.key)) release();
  });
  for (const event of ['pointerdown', 'focusin']) {
    window.addEventListener(event, ({target}) => {
      if (selected && !header.contains(target) && !selected.contains(target)) release();
    });
  }

  // Open both levels before native fragment scrolling, including repeated links.
  function openLinkedCase(hash) {
    const target = hash === '#evidence' ? '#example-onboarding' : hash;
    const item = cases.find(el => '#' + el.id === target);
    selected = item;
    if (item || target === '#examples') library.open = true;
    if (item) item.open = true;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    openLinkedCase(link.hash);
  });
  openLinkedCase(location.hash);
  window.addEventListener('hashchange', () => openLinkedCase(location.hash));
  library.addEventListener('toggle', () => { if (!library.open) release(); });

  function readingContext() {
    if (library.open && selected?.open) return selected;
    const top = header.getBoundingClientRect().bottom;
    const visible = item => {
      const rect = item.getBoundingClientRect();
      return rect.bottom > top && rect.top < window.innerHeight;
    };
    if (library.open && latest?.open && visible(latest)) return latest;
    const open = library.open && cases.find(item => item.open && visible(item));
    if (open) return open;
    // Prefer a nested section once it reaches the upper part of the page.
    const line = top + (window.innerHeight - top) * 0.25;
    return sections.find(section => {
      if (section === examples && !library.open) return false;
      const rect = section.getBoundingClientRect();
      return rect.top <= line && rect.bottom > line;
    });
  }

  for (const list of header.querySelectorAll('.fr-langs')) {
    const menu = list.closest('details');
    function updateLinks() {
      const id = readingContext()?.id || '';
      for (const link of list.querySelectorAll('a[hreflang]')) link.hash = id;
    }
    menu.addEventListener('toggle', () => { if (menu.open) updateLinks(); });
    // Recheck when navigating in case the user scrolled with the menu open.
    list.addEventListener('click', updateLinks);
    list.addEventListener('auxclick', updateLinks);
    list.addEventListener('contextmenu', updateLinks);
  }
})();

// Keep the link destinations available when native dialogs are unsupported.
for (const panel of document.querySelectorAll('dialog.access-report')) {
  if (!panel.showModal) continue;
  for (const link of document.querySelectorAll(`a[aria-controls="${panel.id}"]`)) {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      for (const detail of panel.querySelectorAll('details[open]')) detail.open = false;
      panel.showModal();
      panel.scrollTop = 0;
    });
  }
  panel.querySelector('button').addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const box = panel.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) panel.close();
  });
}

// Keep the complete programme list available without JavaScript.
(() => {
  const filters = document.querySelector('.pc-audience');
  if (!filters) return;
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const courses = [...document.querySelectorAll('.pc-course-list > details')];
  if (!courses.length || courses.some(course => !course.dataset.audience)) return;
  function choose(key) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === key));
    for (const course of courses) {
      course.hidden = key !== 'all' && course.dataset.audience !== key;
      if (course.hidden) course.open = false;
    }
  }
  for (const button of buttons) button.addEventListener('click', () => choose(button.dataset.filter));
  filters.hidden = false;
})();

// Show the detailed case text in the two-column layout and make it optional on phones.
(() => {
  const details = document.querySelectorAll('.home-results .result-detail');
  if (!details.length) return;
  const compact = window.matchMedia('(max-width: 800px)');
  const syncLayout = () => {
    for (const item of details) item.open = !compact.matches;
  };
  syncLayout();
  compact.addEventListener('change', syncLayout);
})();
