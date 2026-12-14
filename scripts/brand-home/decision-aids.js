(() => {
  const panel = document.querySelector('#decision-aid[data-rate]');
  if (!panel) return;
  const hours = panel.querySelector('#kn-hours');
  const spend = panel.querySelector('#kn-spend');
  const reset = panel.querySelector('button');
  const {rate, fixed, setup, locale, never} = panel.dataset;
  const eur = new Intl.NumberFormat(locale, {style:'currency', currency:'EUR', maximumFractionDigits:0});
  const figures = Object.fromEntries(Array.from(panel.querySelectorAll('[data-figure]'), node => [node.dataset.figure, node]));

  function calculate() {
    const gross = Number(hours.value) * Number(rate);
    const total = Number(spend.value) + Number(fixed);
    const net = gross - total;
    const threshold = Math.ceil(total / Number(rate));
    figures.hours.textContent = hours.value;
    figures.spend.textContent = eur.format(Number(spend.value));
    spend.setAttribute('aria-valuetext', figures.spend.textContent);
    figures.gross.textContent = eur.format(gross);
    figures.total.textContent = eur.format(total);
    figures.net.textContent = eur.format(net);
    figures.threshold.textContent = threshold;
    figures.months.textContent = net > 0 ? Math.ceil(Number(setup) / net) : never;
    panel.dataset.balance = net > 0 ? 'gain' : net < 0 ? 'loss' : 'even';
    panel.querySelector('.kn-aid-limit').hidden = threshold <= Number(hours.max);
  }

  panel.addEventListener('input', calculate);
  reset.addEventListener('click', () => {
    hours.value = hours.defaultValue;
    spend.value = spend.defaultValue;
    calculate();
  });
  calculate();
  hours.disabled = spend.disabled = false;
  reset.hidden = false;
  window.addEventListener('pageshow', calculate);
})();
