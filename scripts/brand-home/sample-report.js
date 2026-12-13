(() => {
  const report = document.getElementById('sample-report');
  if (!report) return;
  const tabs = [...report.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const clients = [...report.querySelectorAll('.lab-clients button')];
  const qty = report.querySelector('#sample-qty');
  const mark = report.querySelector('.lab-mark');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const money = new Intl.NumberFormat(document.documentElement.lang, {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0, minimumFractionDigits: 0
  });

  // Decode the existing character strip before hiding the still illustration.
  let cue;
  function prepareCue() {
    if (reduced.matches || cue) return;
    const strip = new Image();
    strip.src = '/brand/crew/v2/mark-cue.webp';
    cue = strip.decode().then(() => true, () => false);
  }
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        prepareCue();
        observer.disconnect();
      }
    }, {rootMargin: '160px'});
    observer.observe(report);
  }
  function resetMark() {
    mark.classList.remove('moving');
  }
  mark.addEventListener('animationend', resetMark);
  mark.addEventListener('animationcancel', resetMark);
  async function point() {
    if (reduced.matches || mark.classList.contains('moving')) return;
    prepareCue();
    if (await cue && !reduced.matches) mark.classList.add('moving');
  }

  function activate(index, moveFocus = false) {
    const changed = tabs[index].getAttribute('aria-selected') !== 'true';
    tabs.forEach((tab, i) => {
      const active = index === i;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      panels[i].hidden = !active;
      panels[i].classList.toggle('active', active);
    });
    if (moveFocus) tabs[index].focus({preventScroll: true});
    if (changed) point();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(i));
    tab.addEventListener('keydown', event => {
      const dir = document.dir === 'rtl' ? -1 : 1;
      const n = tabs.length;
      const target = {Home: 0, End: n-1, ArrowRight: (i+dir+n)%n, ArrowLeft: (i-dir+n)%n};
      if (!Object.hasOwn(target, event.key)) return;
      event.preventDefault();
      activate(target[event.key], true);
    });
  });

  // Four minutes of staff time at €30/hour less the €0.50 tool cost.
  const saving = (10 - 6) * 30 / 60 - 0.50;
  function updateCost() {
    const count = qty.valueAsNumber;
    const position = (count - Number(qty.min)) / (Number(qty.max) - Number(qty.min));
    qty.style.setProperty('--fraction', position * 100 + '%');
    report.querySelector('#sample-volume').textContent = qty.value;
    report.querySelector('#sample-delta').textContent = money.format(count * saving);
  }
  qty.addEventListener('input', updateCost);
  updateCost();

  clients.forEach(client => client.addEventListener('click', () => {
    if (client.getAttribute('aria-pressed') === 'true') return;
    clients.forEach(button => button.setAttribute('aria-pressed', String(button === client)));
    report.querySelector('#sample-result').textContent = client.dataset.result;
    report.querySelector('#sample-why').textContent = client.dataset.reason;
    point();
  }));
  report.classList.add('lab-ready');
})();
