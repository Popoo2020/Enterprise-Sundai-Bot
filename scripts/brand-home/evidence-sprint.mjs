import {renderFrameworkStrip} from "./framework-strip.mjs";
import {htmlEscape as escape} from '../seo-render.mjs';
import {testimonials} from '../testimonials.mjs';
import {reportUrl} from './access-report.mjs';

const action = 'Request a 10-minute call';
const cta = position => `<a class="fr-action" href="#call" data-call="${position}">${action}</a>`;
const rows = entries => entries.map(([label, text]) =>
  `<div><dt>${label}</dt><dd>${text}</dd></div>`).join('');

export function renderSprint() {
  const client = testimonials.find(item => item.id === 'easq');
  const excerpt = client.quote.split('. ')[1] + '.';
  if (!client.quote.includes(excerpt)) throw new Error('Review the approved testimonial excerpt');
  return `<!doctype html>
<html lang="en" dir="ltr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>NIS2 Supplier Evidence Sprint | SundAI</title>
<meta name="description" content="A reusable security questionnaire answer pack for Scandinavian software and IT suppliers in 14 days. Start with a €149 review credited towards your sprint.">
<link rel="stylesheet" href="/assets/brand-home/shell.css">
<link rel="stylesheet" href="/assets/brand-home/frame.css">
<link rel="stylesheet" href="/assets/brand-home/evidence-sprint.css">
<script defer src="/assets/upgrade-forms.js"></script>
</head><body class="sprint">
<a class="fr-skip" href="#main">Skip to content</a>
<header class="fr-header"><div class="wrap">
<a class="fr-brand" href="/" aria-label="SundAI home"><img src="/assets/sundai-wordmark-dark.svg" width="500" height="117" alt="SundAI"></a>
<span>Compliance first. AI second.</span></div></header>
<main id="main">
<section class="fr-landing wrap">
<div class="pitch">
<p class="fr-principle">For Scandinavian software &amp; IT suppliers</p>
<h1 class="fr-title">NIS2 Supplier <span>Evidence Sprint</span></h1>
<p class="lead">One reusable answer pack for customer security questionnaires, ready in 14 days.</p>
<p class="offer"><strong>€2,450</strong> each · January pilot for 2</p>
${cta('hero')}
</div>
<aside aria-label="Evidence from previous SundAI work">
<p class="source">Access simulation · <a href="${reportUrl}">Test report (PDF)</a></p>
<div class="numbers"><div><strong>7</strong>access tests</div><div><strong>2 of 2</strong>cross-client requests blocked</div></div>

<figure><blockquote>“${escape(excerpt)}”</blockquote>
<figcaption>${escape(client.name)}, ${escape(client.role)}, EASQ<br>Decision Review feedback</figcaption></figure>
</aside></section>
<div class="wrap">
<section class="split">
<div><p class="fr-principle">The next customer questionnaire</p><h2>Answer once. Keep the evidence with the answer.</h2>
<p>For teams of 20–200 selling to regulated businesses or public bodies. When a buyer asks the same question in different words, your team can find the approved answer, check its scope and trace it to the source.</p></div>
<div class="sample"><h3>Example · Administrator access</h3><dl>${rows([
['Buyer question','Do all administrators use multi-factor authentication?'],
['Source','Access policy. The current settings have yet to be checked.'],
['Draft answer','Our policy requires MFA for administrators. We still need to verify enforcement on every account.'],
['Next step','IT checks the settings before you claim full coverage.']
])}</dl></div></section>
<section class="split"><div><p class="fr-principle">What you receive</p><h2>One pack your team can maintain</h2></div>
<dl>${rows([
['Questionnaire answers','A completed response to the agreed questionnaire and a reusable set of answers with sources, scope and open questions.'],
['AI annex','Where you use AI, what data reaches each tool, who reviews outputs and which supplier terms support your answers.'],
['Prioritised gaps','Missing evidence ranked by customer impact, with a suggested owner and next action for each gap.'],
['Response time, before and after','We time a comparable set of questions with and without the pack, including review time, and report the measured difference.']
])}</dl></section>
<section class="split"><div><p class="fr-principle">The 14-day plan</p><h2>SundAI prepares.<br>You approve once.</h2>
<p>We start when you provide the agreed questionnaire and supporting material. Choose one person to approve the content in a single review. You decide what to send to each buyer.</p></div>
<dl>${rows([
['Days 1–2 · Scope and baseline','Select a customer questionnaire, agree the systems in scope and measure how long answers take today.'],
['Days 3–7 · Draft and verify','We map questions to your policies, settings and records. Unsupported claims go on the gap list.'],
['Days 8–11 · Review together','We prepare the AI annex and bring the full draft, sources and exceptions to your approver for one review.'],
['Days 12–14 · Handover','We incorporate your decisions, repeat the timing exercise and deliver the pack with its prioritised gap list.']
])}</dl></section>
<section class="split"><div><p class="fr-principle">Pricing in euros</p><h2>Start with one questionnaire</h2>
<p>On the call, tell us which customer question is holding you up. Keep confidential files out of the form.</p>${cta('pricing')}</div>
<dl class="prices">${rows([
['First questionnaire review <b>€149</b>','We review up to 20 questions from your first questionnaire. The full €149 is credited towards the sprint if you proceed.'],
['Founding pilot <b>€2,450</b>','Two suppliers can each book the full sprint for €2,450 in January 2027 in exchange for honest feedback. No public endorsement required.'],
['Standard sprint <b>€3,900</b>','The full 14-day engagement at the regular price.'],
['Readiness Review <b>€1,950</b>','A separate assessment of how your AI controls work together. Choose this if you need an assessment rather than a completed answer pack.']
])}</dl></section>
<section class="split"><h2>Questions about scope</h2><div>${[
['Does this guarantee NIS2 compliance?', 'No. The sprint documents what you can substantiate for a buyer. It does not determine whether NIS2 applies to you or guarantee legal compliance.'],
['Will we receive ISO certification?', 'No. The pack can organise supporting records, but we do not issue ISO certificates.'],
['Is this legal advice?', 'No. Ask your legal adviser to interpret legal duties and contractual terms.'],
['Will this secure cyber insurance?', 'No. Insurers make their own decisions on eligibility, coverage and terms.'],
['Can we reuse every answer unchanged?', 'Only when the scope and evidence still match. Check for changes to systems, suppliers and buyer requirements before reuse.']
].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="split" id="call" tabindex="-1"><div><p class="fr-principle">10 minutes with SundAI</p><h2>Tell us who to contact</h2><p>We’ll email you to agree a time. A request does not reserve a slot or commit you to a purchase.</p></div>
<form data-upgrade-form data-kind="booking" data-booking-minutes="10" data-lang="en" action="/api/contact" method="post" data-accepted-copy="Request accepted. We’ll email you to agree a time.">
<label>Name<input required name="name" minlength="2" maxlength="100" autocomplete="name"></label>
<label>Company<input required name="organisation" pattern=".*\\S.*" maxlength="150" autocomplete="organization"></label>
<label>Work email<input required type="email" name="email" maxlength="200" autocomplete="email"></label>
<input type="hidden" name="message" value="Please arrange a 10-minute call about the NIS2 Supplier Evidence Sprint.">
<div data-turnstile></div><button type="submit" class="fr-action" data-call="form">${action}</button>
<p role="status" aria-live="polite" data-form-status></p>
<small>We use these details to respond to your request. <a href="/privacy.html">Privacy notice</a></small></form></section>
</div></main><footer class="fr-footer"><div class="wrap">${renderFrameworkStrip("en")}SundAI · RIIMON HOLDINGS LTD</div></footer></body></html>`;
}
