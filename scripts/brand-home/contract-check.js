for (const panel of document.querySelectorAll('[data-contract-check]')) {
  const rows = [...panel.querySelectorAll('[data-keep]')];
  const status = panel.querySelector('[role="status"]');
  const check = panel.querySelector('[data-score]');
  const retry = panel.querySelector('[data-retry]');
  const clear = () => {
    status.textContent = '';
    rows.forEach(row => {
      row.querySelector('small').hidden = true;
      delete row.dataset.correct;
      row.querySelector("input").removeAttribute("aria-describedby");
    });
  };
  check.hidden = retry.hidden = false;
  clear();
  panel.addEventListener('change', clear);
  check.addEventListener('click', () => {
    let count = 0;
    for (const row of rows) {
      const match = row.querySelector('input').checked === (row.dataset.keep === 'true');
      if (match) count++;
      row.dataset.correct = String(match);
      row.querySelector('small').hidden = false;
      row.querySelector("input").setAttribute("aria-describedby", row.querySelector("small").id);
    }
    status.textContent = status.dataset.label + ' · ' + count + ' / ' + rows.length;
  });
  retry.addEventListener('click', () => {
    rows.forEach(row => { row.querySelector('input').checked = false; });
    clear();
    rows[0].querySelector('input').focus();
  });
}
