(() => {
  const box = document.getElementById('grc-choice');
  if (!box) return;
  const code = new URLSearchParams(location.search).get('plan');
  const select = box.querySelector('select');
  const entry = [...select.options].find(o => o.dataset.code === code);
  if (!entry || !code) return;
  box.hidden = false;
  const terms = document.getElementById('grc-terms');
  terms.hidden = false;
  select.setAttribute('aria-describedby', terms.id);
  select.disabled = false;
  entry.selected = true;
  entry.defaultSelected = true;
  select.options[0].disabled = true;
  const link = document.querySelector('.fc-ticket a[href^="mailto:"]');
  const title = document.querySelector('.fc-intro h1');
  document.querySelector('.fc-outcome').textContent = box.dataset.lead;
  const back = document.querySelector('.fc-back');
  back.href = back.href.replace('compliance-ai-governance/', 'security-questionnaires/#plans');
  back.textContent = 'SundAI · ' + box.dataset.service;
  const sync = () => {
    const selected = select.selectedOptions[0];
    title.textContent = selected.textContent;
    terms.querySelector('p').textContent = (selected.dataset.code === 'single' ? '' : selected.dataset.limit + '. ') + selected.dataset.condition;
    const subject = [box.dataset.request,box.dataset.service,title.textContent,selected.dataset.limit].join(' · ');
    box.closest('form').elements.message.value = subject;
    const search = '?plan=' + select.selectedOptions[0].dataset.code;
    for (const a of document.querySelectorAll('.fr-langs a[href*="governance-quote"]')) {
      a.search = search;
      a.hash = 'request';
    }
    if (link) {
      const url = new URL(link.href);
      url.search = '?subject=' + encodeURIComponent('SundAI · ' + subject);
      link.href = url.href;
    }
  };
  select.addEventListener('change', () => {
    sync();
    const url = new URL(location.href);
    url.searchParams.set('plan',select.selectedOptions[0].dataset.code);
    history.replaceState(history.state,'',url);
  });
  sync();
})();
