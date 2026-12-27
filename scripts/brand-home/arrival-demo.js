(() => {
  const demo = document.getElementById('arrival-demo');
  if (!demo) return;

  const panels = demo.querySelectorAll('[data-arrival-panel]');
  const buttons = demo.querySelectorAll('[data-arrival-action]');
  const transitions = {
    risk: { review: 'review' },
    review: { approve: 'approved', hold: 'held' },
    approved: { reset: 'risk' },
    held: { reset: 'risk' }
  };

  function show(state, moveFocus) {
    demo.dataset.arrivalState = state;
    for (const button of buttons) {
      button.hidden = !transitions[state][button.dataset.arrivalAction];
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.arrivalPanel !== state;
      if (!panel.hidden && moveFocus) panel.focus();
    }
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const next = transitions[demo.dataset.arrivalState][button.dataset.arrivalAction];
      if (next) show(next, true);
    });
  });
  demo.querySelector('.arrival-actions').hidden = false;
  show('risk', false);
})();
