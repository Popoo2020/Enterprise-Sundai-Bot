(() => {
  'use strict';
  const root = document.querySelector('.gr-desk');
  if (!root || !window.GRC) return;
  const c = JSON.parse(root.dataset.words);
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const en = (tag,text) => {const node=el(tag,text);node.lang='en';node.dir='ltr';return node;};
  const day = '2026-12-30';
  const sources = [
    {id:'E1',title:'Access control policy',section:'4.2',text:'All administrator accounts must use multi-factor authentication.',validUntil:'2027-01-31'},
    {id:'E2',title:'Independent assessment',section:'Summary',text:'An external penetration test was completed on 14 March 2025.',validUntil:'2026-03-14'},
    {id:'E3',title:'Continuity policy',section:'6.1',text:'Backup restoration tests are performed quarterly.',validUntil:'2027-01-31'},
    {id:'E4',title:'Recovery runbook',section:'2.3',text:'Backup restoration tests are performed annually.',validUntil:'2027-01-31'}
  ];
  const cases=[
    'Is multi-factor authentication required for all administrator accounts?',
    'How long are customer records retained?',
    'When was the most recent external penetration test completed?',
    'How often are backup restoration tests performed?'
  ].map(q=>({q,result:window.GRC.match(q,sources,day),checked:false}));
  let selected=0;
  const tabs=[...root.querySelectorAll('.gr-case')];
  const detail=root.querySelector('#gr-detail');
  const total=root.querySelector('#gr-total');
  const download=root.querySelector('.gr-export');
  const form=root.querySelector('form');
  const custom=root.querySelector('#gr-custom');
  const currentDate = () => new Date().toISOString().slice(0,10);
  function paint(node, item, data, date) {
    const {q,result:r,checked}=item;
    const state=checked?'approved':r.status;
    const bar=el('div',null,'gr-bar');
    bar.append(el('strong',c.states[state],'gr-status '+state),el('small',c.asof+' · '+date));
    node.replaceChildren(bar,en('h3',q));
    const clarification=el('p',c.explain[r.status]);
    if(!r.draft) node.append(clarification);
    if(r.refs.length) node.append(el('b',r.draft?c.draft:c.refs,'gr-eyebrow'));
    for(const id of r.refs) {
      const row=data.find(t=>t.id===id);
      const note=el('div',null,'gr-note');
      note.append(en('blockquote',row.text),en('small',row.id+' · '+row.title+' / '+row.section),el('small',c.until+' '+row.validUntil));
      node.append(note);
    }
    if (r.draft) node.append(clarification);
    if (r.status==='review' && node===detail) {
      const check=el('details',null,'gr-proof');
      const heading=el('summary',c.inspect);
      heading.append(el('i',null,'gr-plus'));
      const proof=el('p');
      proof.append(el('b',c.need),' · ',c.proof);
      check.append(heading,proof);
      node.append(check);
      const btn=el('button',checked?c.undo:c.approve,'gr-button gr-include');
      btn.type='button';
      btn.onclick=()=>{item.checked=!checked;render();detail.querySelector('button').focus({preventScroll:true});};
      node.append(btn);
    }
  }
  function progress(label,count) {
    const n=el('bdi',count+' / '+cases.length);
    n.dir='ltr';
    total.replaceChildren(label+' · ',n);
  }
  function render(){
    tabs.forEach((tab,i)=>{
      const state=cases[i].checked?'approved':cases[i].result.status;
      tab.setAttribute('aria-pressed',String(i===selected));
      tab.querySelector('small').textContent=c.states[state];
      tab.dataset.state=state;
    });
    const count=cases.filter(x=>x.checked).length;
    progress(c.reviewed,count);
    download.disabled=count===0;
    paint(detail,cases[selected],sources,day);
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>{selected=i;render();});
  const init=()=>{
    form.elements.question.value=cases[0].q;
    form.elements.record.value=sources[0].text;
    form.elements.expiry.value=String(Number(currentDate().slice(0,4))+1)+'-01-31';
    custom.replaceChildren();
  };
  root.querySelector('.gr-reset').onclick=()=>{
    cases.forEach(t=>t.checked=false);selected=0;init();render();
    root.querySelector('.gr-try').open=false;
  };
  download.onclick=()=>{
    const rows=[['Question','Reviewed excerpt','Source','Section','Review by','As of','Scope']];
    for(const item of cases.filter(x=>x.checked && x.result.status==='review')){
      const row=sources.find(s=>s.id===item.result.refs[0]);
      rows.push([item.q,item.result.draft,row.id+' '+row.title,row.section,row.validUntil,day,'Fictional example · internal review only']);
    }
    if(rows.length===1)return;
    const csv=rows.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n');
    const link=el('a');
    link.download='SundAI-reviewed-example.csv';
    link.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
    root.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    progress(c.saved,rows.length-1);
  };
  form.addEventListener('input',()=>custom.replaceChildren());
  form.onsubmit=event=>{
    event.preventDefault();
    const q=form.elements.question.value.trim();
    const data=[{id:'S1',title:c.source,section:'1',text:form.elements.record.value.trim(),validUntil:form.elements.expiry.value}];
    const date=currentDate();
    paint(custom,{q,result:window.GRC.match(q,data,date)},data,date);
  };
  init();render();root.hidden=false;
})();
