import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {promisify} from 'node:util';

const run = promisify(execFile);

// This function runs only in the test harness. The iframes load unmodified preview pages.
async function probe() {
  const failures = [];
  let passed = 0;
  async function visit(lang, width) {
    const frame = document.createElement('iframe');
    frame.width = width;
    frame.height = width === 320 ? 667 : 844;
    frame.src = (lang === 'en' ? '/' : '/' + lang + '/') + '#example-onboarding';
    const loaded = new Promise(resolve => { frame.onload = resolve; });
    document.body.append(frame);
    try {
      await loaded;
      const doc = frame.contentDocument, win = frame.contentWindow;
      const get = selector => doc.querySelector(selector);
      const box = selector => get(selector).getBoundingClientRect();
      const check = (ok, label) => { if (!ok) throw Error(label); };
      await doc.fonts.ready;
      check(doc.documentElement.lang === lang && win.innerWidth === width, 'wrong locale or viewport');
      check(get('.biz-library').open && get('#example-onboarding').open, 'linked case did not open');
      const actions = [...doc.querySelectorAll('.fr-hero-links .fr-action')];
      const base = lang === 'en' ? '/' : '/' + lang + '/';
      check(actions.length === 2 && actions.every(button => button.getBoundingClientRect().height >= 44), 'two usable actions');
      check(actions[0].pathname === base + 'services/secure-ai-automation/' && get('.fr-partners').pathname === base+'partners/', 'localised commercial paths');
      check(actions[1].hash === '#sample-report' && get('#sample-report') && get('#monthly-oversight'), 'sample and monthly review targets');
      const privacy = get('.sundai-privacy-panel');
      check(privacy && !privacy.hidden && win.getComputedStyle(privacy).position === 'static', 'first visit consent stays in the page flow');
      if (width <= 390) {
        win.scrollTo({top:0, behavior:'instant'});
        for (const action of actions) {
          const rect = action.getBoundingClientRect();
          const hit = doc.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
          check(action.contains(hit), 'service choice is covered on first visit');
        }
        check([...privacy.querySelectorAll('button')].every(button => button.getBoundingClientRect().height >= 44), 'consent touch targets');
      }
      check(box('.fr-hero-intro').height > 0 && box('.fr-hero-links').top >= box('.fr-title').bottom - 1, 'compact hero');
      const lead = box('.fr-hero-intro .fr-lead'), workshop = get('.fr-hero-intro .fr-workshop');
      check(workshop.hash === '#courses' && get('#courses') && workshop.getBoundingClientRect().height >= 44 &&
        workshop.getBoundingClientRect().top >= lead.bottom - 1, 'separate workshop link below business pitch');
      check(box('.fr-hero-links').bottom - box('.fr-landing').top <= 645, 'service links too far down the page');
      check(box('#sd-hero-pills').top >= box('#sd-hero-art').bottom - 1, 'controls should follow the demo');
      for (const line of doc.querySelectorAll('.fr-title .fr-line')) {
        const bounds = line.getBoundingClientRect();
        const height = parseFloat(win.getComputedStyle(line).lineHeight);
        check(bounds.height <= height + 1 && bounds.left >= -1 && bounds.right <= width + 1,
          'headline must fit within one line per phrase: ' + line.textContent);
      }
      const controls = [...doc.querySelectorAll('#sd-hero-pills [aria-controls]')];
      check(controls.map(el => el.getAttribute('aria-controls')).join(' ') ===
        'sd-demo-governance sd-demo-assistant sd-demo-school', 'demo order');
      const expectedTabs = {en:['Access','Source','Schools'], he:['הרשאות','מקור','בתי ספר'],
        sv:['Åtkomst','Källa','Skolor'], da:['Adgang','Kilde','Skoler']};
      check(controls.every((button, i) => button.textContent.trim() === expectedTabs[lang][i] &&
        doc.getElementById(button.getAttribute('aria-controls')).getAttribute('aria-label') === expectedTabs[lang][i]),
        'localised visible and accessible demo labels');
      check(!get('#sd-demo-governance').hidden && controls[0].getAttribute('aria-pressed') === 'true', 'governance must be first');
      for (let step = 1; step <= 3; step++) {
        get('[data-governance]').click();
        check(get('[data-gov-step]').textContent === step + '/3', 'governance step ' + step);
      }
      controls[1].click();
      get('[data-source]').click();
      check(!get('#sd-demo-assistant').hidden && get('[data-sd-source-msg]').textContent.includes('2'), 'missing source');
      controls[2].click();
      get('[data-reveal-frame]').click();
      check(get('#sd-demo-school').dataset.view === 'wide', 'school photo did not expand');
      controls[0].click();
      const checkWidth = () => {
        for (const el of [doc.documentElement, ...doc.querySelectorAll('.fr-copy, .fr-title, .fr-hero-links, .fr-lead, .fr-workshop, #sample-report, #sample-report .lab-paper, .pc-service, .fr-hero-links .fr-action, .fr-art, #sd-hero-pills, .pc-audience, .biz-team-intro, .biz-team-intro p, .biz-proof-links, .biz-lead, .biz-result-line, .biz-identity h3, #biz-title, #msp-title, .biz-heading, .biz-actions, .biz-founder, .biz-case[open], .biz-links, .biz-grid, .msp-inner, .biz-library, .pc-course-list, .pc-course-art, .biz-services-head, .school-intro, .kn-home')]) {
          check(el.scrollWidth <= el.clientWidth + 1, (el.id || el.className || el.tagName) + ' overflow by ' + (el.scrollWidth - el.clientWidth));
        }
      };
      checkWidth();
      const sprintPath = base + 'evidence-sprint/';
      const sprintTarget = `[href="${sprintPath}"][hreflang="${lang}"]`;
      for (const selector of ['.fr-desk-nav > a.fr-sprint-link', '.fr-drawer nav > a.fr-sprint-link', '.biz-question > a']) {
        check(doc.querySelectorAll(selector + sprintTarget).length === 1, 'localized sprint link in ' + selector);
      }
      const activeCalls = [...doc.querySelectorAll('.fr-header .fc-nav')].filter(el => !el.closest('.fr-mobile:not([open]) .fr-drawer') && el.getClientRects().length && win.getComputedStyle(el).visibility === 'visible');
      check(activeCalls.length === 1 && activeCalls[0].pathname === sprintPath && activeCalls[0].hash === '#call', 'one visible Sprint call in the header');
      check(activeCalls[0].getBoundingClientRect().height >= 44 && activeCalls[0].scrollWidth <= activeCalls[0].clientWidth + 1, 'header call fits and is tappable');
      const results = get('#results');
      check(get('#evidence').nextElementSibling === results, 'results immediately follow the examples');
      const cards = [...results.querySelectorAll('article')];
      check(cards.length === 2, 'one business and one education result');
      const [business, education] = cards.map(el => el.getBoundingClientRect());
      check(width <= 800 ? education.top > business.bottom :
        Math.abs(business.top - education.top) < 1 && (lang === 'he' ? business.left > education.right : education.left > business.right),
        'results card layout and reading order');
      cards.forEach((card, index) => {
        const link = card.querySelector('a');
        const destination = index ? link.hash === '#schools' && get('#schools') :
          link.pathname === sprintPath && link.hash === '#call' && link.hreflang === lang;
        check(destination && link.getBoundingClientRect().height >= 44, 'sprint call or local school link');
        const compact = width <= 800;
        const detail = card.querySelector('.result-detail');
        const summary = detail.querySelector('summary');
        check(detail.open === !compact && card.querySelector('h3').innerText.trim(), 'results start in the correct layout');
        if (compact) {
          check(summary.getBoundingClientRect().height >= 44, 'result disclosure tap target');
          summary.click();
          check(detail.open && detail.querySelector('p').getBoundingClientRect().width > 0, 'full result is readable');
        }
        for (const el of [card, ...card.querySelectorAll('.pc-cat,h3,p,a')]) {
          if (!el.getClientRects().length) continue;
          const rect = el.getBoundingClientRect();
          check(rect.width > 0 && rect.left >= 0 && rect.right <= width + 1 && el.scrollWidth <= el.clientWidth + 1,
            'results content fits: ' + el.tagName);
        }
        if (compact) summary.click();
      });
      // Wait for the browser's native details toggle before choosing a section.
      const toggle = el => new Promise(resolve => {
        el.addEventListener('toggle', resolve, {once:true});
        el.querySelector('summary').click();
      });
      get('#example-onboarding').scrollIntoView({behavior:'instant'});
      const drawer = get('[data-fr-mobile]');
      const mobile = drawer.getClientRects().length > 0;
      if (mobile) {
        await toggle(drawer);
        check(!drawer.querySelector('[data-fr-accordion][open]'), 'drawer should give all sections equal prominence');
        const triggerBox = drawer.querySelector(':scope > summary').getBoundingClientRect();
        check(triggerBox.width >= 44 && triggerBox.height >= 44, 'mobile menu touch area');
      }
      const menu = get(mobile ? '.fr-drawer .fr-langs' : '.fr-utilities .fr-langs').closest('details');
      await toggle(menu);
      const links = [...menu.querySelectorAll('a[hreflang]')].filter(a => a.getClientRects().length);
      check(links.length === 4 && links.every(a => a.hash === '#example-onboarding'), 'language switch lost case');
      // A sticky menu can pull the viewport up between opening it and following a link.
      win.scrollTo({top:0, behavior:'instant'});
      const refresh = () => links[0].dispatchEvent(new win.MouseEvent('contextmenu', {bubbles:true}));
      refresh();
      check(links.every(a => a.hash === '#example-onboarding'), 'menu focus lost the selected example');
      win.dispatchEvent(new win.WheelEvent('wheel', {deltaY:-200}));
      refresh();
      check(links.every(a => a.hash !== '#example-onboarding'), 'kept a case after scrolling away');
      await toggle(mobile ? drawer : menu);
      const next = get('#example-enquiries');
      await toggle(next);
      check(next.open && next.querySelector('.biz-measure').getBoundingClientRect().height > 0, 'second case not visible');
      refresh();
      check(links.every(a => a.hash === '#example-enquiries'), 'manual selection lost on language change');
      for (const item of doc.querySelectorAll('.biz-case')) {
        if (!item.open) await toggle(item);
        check(item.querySelector('.biz-measure').getBoundingClientRect().height > 0, 'missing metric ' + item.id);
      }
      checkWidth();
      // A report moves focus away from the selected example. Test the offers after the case journey.
      for (const item of doc.querySelectorAll('.biz-case[open]')) await toggle(item);
      const library = get('.biz-library');
      await toggle(library);
      // A closed native details element can retain layout boxes for its hidden descendants.
      const summaryHeight = box('#examples-title').height;
      check(!library.open && box('.biz-library').height <= summaryHeight + 1, 'project list should collapse to one row');
      // Exercise the report after the language-switch checks, since its tabs move keyboard focus.
      const sample = get('#sample-report');
      const tabs = [...sample.querySelectorAll('[role="tab"]')];
      const panels = [...sample.querySelectorAll('[role="tabpanel"]')];
      const initialHeight = sample.getBoundingClientRect().height;
      const expectPanel = index => {
        check(tabs.length === 3 && panels.length === 3 && tabs.every((tab, i) =>
          tab.getAttribute('aria-controls') === panels[i].id && panels[i].getAttribute('aria-labelledby') === tab.id &&
          tab.getAttribute('aria-selected') === String(i === index) && tab.tabIndex === (i === index ? 0 : -1) &&
          tab.getBoundingClientRect().height >= 44 && panels[i].hidden === (i !== index)), 'report tab state ' + index);
        check(Math.abs(sample.getBoundingClientRect().height - initialHeight) <= 1, 'report layout shifted on tab change');
        for (const item of sample.querySelectorAll('.lab-tabs, [role="tabpanel"]:not([hidden]), button, th, td')) {
          check(item.scrollWidth <= item.clientWidth + 1, 'report clipping in ' + item.tagName);
        }
      };
      expectPanel(0);
      const press = key => doc.activeElement.dispatchEvent(new win.KeyboardEvent('keydown', {key, bubbles:true, cancelable:true}));
      tabs[0].focus({preventScroll:true});
      press(lang === 'he' ? 'ArrowLeft' : 'ArrowRight');
      expectPanel(1);
      check(doc.activeElement === tabs[1], 'report keyboard focus follows reading direction');
      const volume = sample.querySelector('input[type="range"]');
      const savings = sample.querySelector('.lab-saved output');
      check(volume.value === '100' && savings.textContent.includes('150'), 'initial monthly savings');
      volume.value = '300';
      volume.dispatchEvent(new win.Event('input', {bubbles:true}));
      check(savings.textContent.includes('450') && savings.textContent.includes('€'), 'monthly savings for 300 quotes');
      tabs[2].click();
      expectPanel(2);
      const clients = [...sample.querySelectorAll('.lab-clients button')];
      const states = {en:['Allowed','Blocked'], he:['גישה מותרת','גישה חסומה'],
        sv:['Åtkomst tillåten','Åtkomst nekad'], da:['Adgang tilladt','Adgang blokeret']};
      check(clients.length === 2, 'two fictional clients');
      clients.forEach((button, i) => {
        button.click();
        check(button.getAttribute('aria-pressed') === 'true' && clients[1-i].getAttribute('aria-pressed') === 'false' &&
          sample.querySelector('[role="status"]').textContent.includes(states[lang][i]), 'client access result ' + i);
      });
      tabs[2].focus({preventScroll:true});
      press('Home');
      expectPanel(0);
      check(doc.activeElement === tabs[0], 'return to report overview');
      if (win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        check(!sample.querySelector('.lab-mark.moving'), 'reduced motion skips Mark gesture');
      }
      const linked = new Promise(resolve => win.addEventListener('hashchange', resolve, {once:true}));
      sample.querySelector('a[href="#example-enquiries"]').click();
      await linked;
      check(library.open && next.open && box('.biz-library').height > summaryHeight &&
        box('#example-enquiries .biz-measure').height > 0, 'automation link opens matching example');
      await toggle(library);
      check(doc.querySelectorAll('.biz-founder').length === 1, 'founder repeated');
      const separate = (a, b) => a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
      const team = box('.biz-team-intro');
      check(team.height > 0 && team.bottom < box('.biz-founder').top, 'team label must sit above the profile');
      check(separate(box('#team-title'), box('.biz-team-intro p')), 'team heading overlaps founder label');
      check(separate(box('.biz-team'), box('.biz-question')), 'team overlaps offer');
      check(separate(box('.biz-founder img'), box('.biz-identity h3')), 'portrait overlaps name');
      const proof = [...doc.querySelectorAll('.biz-proof-links a')].map(a => a.getBoundingClientRect());
      check(proof.length === 3 && proof.every((rect, index) => rect.height >= 44 && proof.slice(index + 1).every(other => separate(rect, other))), 'profile links need separate tap targets');
      check(separate(box('.biz-team'), box('.biz-heading .biz-actions')), 'profile overlaps booking actions');
      const courses = [...doc.querySelectorAll('.pc-course-list > details')];
      check(courses.length === 6 && courses.every(item => !item.open), 'training should start collapsed');
      const filters = [...doc.querySelectorAll('.pc-audience button')];
      check(filters.length === 4 && filters.every(btn => btn.getBoundingClientRect().height >= 44), 'audience filters');
      for (const key of ['schools', 'organisations', 'beginners', 'all']) {
        const filter = get('[data-filter="' + key + '"]');
        filter.click();
        const showing = courses.filter(item => item.getClientRects().length);
        check(filter.getAttribute('aria-pressed') === 'true' && showing.length ===
          ({schools:2, organisations:3, beginners:1, all:6})[key] &&
          showing.every(item => key === 'all' || item.dataset.audience === key), 'visible workshops for ' + key);
        checkWidth();
      }
      for (const course of courses) {
        await toggle(course);
        check(courses.filter(item => item.open).length === 1, 'only one training panel at a time');
        if (course.querySelector('.pc-school-pilot')) {
          const pilot = get('.pc-school-pilot');
          check(pilot.innerText.includes('99') && pilot.innerText.includes('90') && pilot.innerText.includes('24'), 'school pilot facts');
          check(box('.pc-school-pilot a').height >= 44, 'accessible school pilot link');
        }
        checkWidth();
      }
      await toggle(courses.at(-1));
      const about = get('#founder-background');
      const more = get('.biz-background');
      more.focus({preventScroll:true});
      more.click();
      check(about.open && about.scrollWidth <= about.clientWidth + 1 && about.scrollTop === 0, 'background dialog');
      check(about.querySelectorAll('a').length === 5, 'linked lab examples, delivery project and training');
      about.querySelector('button').click();
      check(!about.open && doc.activeElement === more, 'background focus');
      const report = get('#access-report');
      for (const id of ['#organisations', '#it-providers']) {
        const heading = id === '#organisations' ? '#biz-title' : '#msp-title';
        const lines = box(heading).height / parseFloat(win.getComputedStyle(get(heading)).lineHeight);
        check(lines > 0 && lines < 3.1, id + ' title lines ' + lines.toFixed(1));
        const action = box(id + ' .biz-actions .fr-action');
        if (id === '#organisations' && width <= 800) check(box(id + ' .biz-founder').bottom <= action.top + 1, id + ' CTA before founder');
        check(action.height >= 44 && box(id + ' .biz-demo').height >= 44, id + ' tap target');
        get(id).scrollIntoView({behavior:'instant'});
        const trigger = get(id + ' .biz-demo');
        trigger.focus({preventScroll:true});
        trigger.click();
        check(report.open && report.querySelectorAll('tbody tr').length === 7, id + ' access report');
        check(report.scrollWidth <= report.clientWidth + 1 && box('#access-report').width <= width, id + ' report overflow');
        check(box('.access-head button').width >= 44 && box('.access-head button').height >= 44, id + ' report close control');
        const tests = report.querySelector('.access-tests');
        check(!tests.open && report.scrollTop === 0, 'report should open on the short explanation');
        await toggle(tests);
        check(tests.open && box('.access-tests tbody').height > 0, 'test results must expand');
        check(report.scrollWidth <= report.clientWidth + 1, 'expanded report overflow');
        for (const row of tests.querySelectorAll('tbody tr')) {
          const [request, before, after] = row.children;
          check([...row.children].every(el => el.scrollWidth <= el.clientWidth + 1), 'clipped test result');
          if (width <= 600) {
            check(request.getBoundingClientRect().bottom <= before.getBoundingClientRect().top + 1 &&
              before.getBoundingClientRect().bottom <= after.getBoundingClientRect().top + 1, 'mobile results must stack');
            check([...row.querySelectorAll('.access-mobile-label')].every(el => el.getBoundingClientRect().height > 0), 'missing mobile label');
          }
        }
        report.querySelector('button').click();
        check(!report.open, id + ' report did not close');
        check(doc.activeElement === trigger, id + ' lost focus after closing report');
        refresh();
        check(links.every(a => a.hash === id), id + ' language menu lost the selected offer');
      }
      passed++;
    } catch (error) {
      failures.push(lang + '@' + width + ' ' + error.message);
    } finally {
      frame.remove();
    }
  }
  for (const width of [320, 390, 768, 801, 1024, 1440]) {
    await Promise.all(['en','he','sv','da'].map(lang => visit(lang, width)));
  }
  async function visitGuide(lang, width, slug) {
    const frame = document.createElement('iframe');
    frame.width = width;
    frame.height = 844;
    frame.src = (lang === 'en' ? '/' : '/' + lang + '/') + 'read/' + slug + '/#decision-aid';
    const loaded = new Promise(resolve => { frame.onload = resolve; });
    document.body.append(frame);
    try {
      await loaded;
      const doc = frame.contentDocument;
      await doc.fonts.ready;
      const panel = doc.getElementById('decision-aid');
      const check = (ok, message) => { if (!ok) throw Error(message); };
      check(doc.documentElement.lang === lang && doc.dir === (lang === 'he' ? 'rtl' : 'ltr'), 'locale or text direction');
      check(panel && panel.offsetWidth && panel.scrollWidth <= panel.clientWidth + 1, 'missing or overflowing decision aid');
      if (slug === 'ai-headcount-savings-realised-value') {
        const spend = doc.getElementById('kn-spend');
        const hours = doc.getElementById('kn-hours');
        const months = panel.querySelector('[data-figure="months"]');
        const net = panel.querySelector('[data-figure="net"]');
        const update = (control, value) => {
          control.value = value;
          control.dispatchEvent(new frame.contentWindow.Event('input', {bubbles:true}));
        };
        check(!spend.disabled && !hours.disabled && months.textContent === '20', 'initial payback');
        update(spend, 2000);
        check(panel.dataset.balance === 'loss' && net.textContent.includes('200') && months.textContent === panel.dataset.never, 'higher model bill');
        update(spend, 1800);
        check(panel.dataset.balance === 'even' && months.textContent === panel.dataset.never, 'zero margin');
        update(hours, 100);
        check(panel.dataset.balance === 'gain' && months.textContent === '7', 'hours saved');
        update(spend, 3000);
        check(!panel.querySelector('.kn-aid-limit').hidden, 'unreachable break-even warning');
        panel.querySelector('button').click();
        check(months.textContent === '20' && net.textContent.includes('300') && panel.querySelector('.kn-aid-limit').hidden, 'reset');
      } else {
        const choices = panel.querySelectorAll('summary');
        check(choices.length === 3, 'refund options');
        for (const choice of choices) {
          choice.click();
          check(choice.parentNode.open && choice.nextElementSibling.offsetHeight, 'refund explanation');
        }
      }
      check(doc.documentElement.scrollWidth <= frame.contentWindow.innerWidth + 1, 'horizontal overflow');
      passed++;
    } catch (error) {
      failures.push(slug + ' ' + lang + '@' + width + ' ' + error.message);
    } finally {
      frame.remove();
    }
  }
  for (const width of [375, 1280]) {
    for (const slug of ['ai-headcount-savings-realised-value', 'secure-ai-adoption-team-handoffs']) {
      await Promise.all(['en','he','sv'].map(lang => visitGuide(lang, width, slug)));
    }
  }
  document.querySelector('output').textContent = failures.length ? failures.join(' | ') : 'passed ' + passed;
}

export async function checkHomeViewports(target, t) {
  let chrome;
  for (const candidate of ['google-chrome', 'chromium', 'chromium-browser']) {
    try { await run(candidate, ['--version']); chrome = candidate; break; } catch {}
  }
  if (!chrome && !process.env.GITHUB_ACTIONS) return t.skip('Chrome is not installed');
  assert.ok(chrome, 'GitHub runner needs Google Chrome');
  const mime = {html:'text/html; charset=utf-8', css:'text/css', js:'text/javascript', svg:'image/svg+xml', woff2:'font/woff2', webp:'image/webp', png:'image/png', jpg:'image/jpeg'};
  const server = createServer(async (req, res) => {
    const route = new URL(req.url, 'http://127.0.0.1').pathname;
    if (route === '/probe') {
      res.writeHead(200, {'Content-Type':mime.html});
      return res.end('<!doctype html><body><output>incomplete</output><script>(' + probe + ')()</script>');
    }
    if (!/^\/(?:[a-z]{2}\/|(?:(?:he|sv)\/)?read\/(?:ai-headcount-savings-realised-value|secure-ai-adoption-team-handoffs)\/|(?:assets|brand)\/[\w./-]+)?$/.test(route)) return res.writeHead(404).end();
    const file = route.endsWith('/') ? route + 'index.html' : route;
    try {
      const bytes = await readFile(path.join(target, file));
      res.writeHead(200, {'Content-Type':mime[file.split('.').pop()] || 'application/octet-stream', 'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none'"}).end(bytes);
    } catch { res.writeHead(404).end(); }
  });
  const profile = await mkdtemp(path.join(tmpdir(), 'sundai-viewport-'));
  try {
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
    const {stdout} = await run(chrome, ['--headless', '--disable-background-networking', '--no-first-run', '--hide-scrollbars',
      '--force-prefers-reduced-motion', '--user-data-dir=' + profile, '--virtual-time-budget=30000', '--dump-dom',
      'http://127.0.0.1:' + server.address().port + '/probe'], {timeout:90000, maxBuffer:2**20});
    const result = stdout.match(/<output>([^<]*)<\/output>/)?.[1];
    assert.equal(result, 'passed 36', result || 'Missing browser test output');
    t.diagnostic('Chrome passed 12 guide layouts and interactions at 375 and 1280px and 24 homepage layouts across EN, HE, SV and DA at 320, 390, 768, 801, 1024 and 1440px, including the interactive quote report, compact hero, course filters, pilot, team introduction, founder evidence, collapsed and expanded access tests, mobile labels, project examples and language menus.');
  } finally {
    server.close();
    server.closeAllConnections();
    await rm(profile, {recursive:true, force:true, maxRetries:3});
  }
}
