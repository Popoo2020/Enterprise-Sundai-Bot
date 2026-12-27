(() => {
  const page = document.querySelector('.sk main');
  if (!page) return;
  const one = selector => page.querySelector(selector);
  const items = (node, selector) => Array.from(node.querySelectorAll(selector));
  const select = (buttons, active) => {
    buttons.forEach(button => button.setAttribute('aria-pressed',String(button===active)));
  };
  const labels = (button, second) => {
    button.firstElementChild.hidden = second;
    button.children[1].hidden = !second;
  };
  const toggle = one('[data-ticket]');
  if (toggle) {
    toggle.hidden=false;
    toggle.addEventListener('click', () => {
      const draft = one('#draft');
      draft.hidden=!draft.hidden;
      draft.previousElementSibling.hidden=!draft.hidden;
      toggle.setAttribute('aria-expanded',String(!draft.hidden));
      labels(toggle,!draft.hidden);
    });
  }

  const choices = one('.sk-options');
  if (choices) {
    const buttons=items(choices,'button');
    const activate=button=>{
      select(buttons,button);
      items(page,'.sk-case').forEach(pane => pane.hidden=pane.id!==button.getAttribute('aria-controls'));
    };
    buttons.forEach(b=>b.addEventListener('click',()=>activate(b)));
    choices.hidden=false;
    activate(buttons[0]);
  }

  const languages=one('.sk-languages');
  if(languages) {
    const buttons=items(languages,'button');
    const lists=items(page,'.sk-messages ol');
    const advance=one('#sk-more');
    let active, shown;
    const reveal=()=>{
      items(active,'li').forEach((line,i)=>line.hidden=i>=shown);
      labels(advance,shown===active.children.length);
    };
    function start(button) {
      select(buttons,button);
      active=one('#'+button.getAttribute('aria-controls'));
      lists.forEach(list=>list.hidden=list!==active);
      shown=2;
      reveal();
    }
    languages.hidden=advance.hidden=false;
    buttons.forEach(button=>button.addEventListener('click',()=>start(button)));
    advance.addEventListener('click',()=>{
      shown=shown===active.children.length?2:shown+1;
      reveal();
      const bounds=advance.getBoundingClientRect();
      if(bounds.bottom>innerHeight-16) advance.scrollIntoView({block:'center',behavior:'instant'});
    });
    start(one('.sk-languages [aria-pressed=true]'));
  }
  const format = new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:2});
  const price = new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency:'EUR'});
  const calc=one('#value');
  if(calc){
    const inputs=items(calc,'input[type=number]');
    const care=one('#value input[type=checkbox]');
    const result=items(calc,'.sk-results bdi');
    const update=()=>{
      if(inputs.some(el=>!el.validity.valid || !Number.isFinite(el.valueAsNumber))) {
        result.forEach(o=>o.textContent='…');
        return;
      }
      const [count,minutes,rate,tools]=inputs.map(el=>el.valueAsNumber);
      const hours=count*minutes/60;
      result[0].textContent=format.format(hours);
      result[1].textContent=price.format(hours*rate);
      result[2].textContent=price.format(995/12+tools+(care.checked?195:0));
    };
    calc.hidden=false;
    calc.addEventListener('input',update);
    update();
  }
  const commission=one('.sk-referral');
  if(commission){
    const [tier,plan]=items(commission,'select');
    const [setup,care]=items(commission,'.sk-results bdi');
    const update=()=>{
      const [fee,retainer]=[[995,195],[2190,345]][plan.value];
      const [start,monthly]=[[15,0],[20,10],[25,15]][tier.value];
      setup.textContent=price.format(fee*start/100);
      care.textContent=price.format(retainer*monthly/100);
    };
    commission.hidden=false;
    commission.addEventListener('change',update);
    update();
  }
})();
