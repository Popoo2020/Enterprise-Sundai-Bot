/*
 * Offline matching for short, single-control English excerpts.
 * Never infer implementation from a policy or combine passages into a claim.
 * Every returned draft is a single, verbatim excerpt for human review.
 */
(function () {
  'use strict';

  const words = s => new Set(s.split(/\s+/));
  const stop = words('a an the do does did have has had is are was were be been being for by of on to with at in from during as per your you our we its it their they company organization please how often frequently long when what most recent last latest');
  const topics = words('mfa 2fa sso pentest retain backup encrypt review scan incident training patch log password firewall');
  const qualifiers = words('admin privileged user employee customer account contractor staff workforce vendor partner production development staging internal external remote cloud physical local rest transit personal sensitive financial confidential public system application endpoint device server network database laptop mobile service thirdparty vpn support sandbox testbed temporary selected specific certain');
  const cadences = words('hourly daily weekly monthly quarterly semiannually annually biennially');
  const months = 'january february march april may june july august september october november december'.split(' ');

  // The text alone must contain the match. A heading is never evidence.
  function normalize(s) {
    return s.normalize('NFKC').toLowerCase()
      .replace(/[\u2010-\u2015-]/g, ' ')
      .replace(/n['’]t\b/g, ' not')
      .replace(/\bmulti\s*factor authentication\b/g, 'mfa')
      .replace(/\b(?:two|2)\s*factor authentication\b/g, '2fa')
      .replace(/\bsingle sign on\b/g, 'sso')
      .replace(/\b(?:penetration|pen)\s*test(?:s|ing|ed)?\b/g, 'pentest')
      .replace(/\bthird part(?:y|ies)\b/g, 'thirdparty')
      .replace(/\bback ups?\b/g, 'backup')
      .replace(/\b(?:(?:every|each) (?:year|12 months)|once (?:a|per) year|yearly)\b/g, 'annually')
      .replace(/\b(?:every 3 months|every quarter|once (?:a|per) quarter)\b/g, 'quarterly')
      .replace(/\b(?:twice (?:a|per) year|every 6 months|semi annually)\b/g, 'semiannually')
      .replace(/\b(?:each|every|once (?:a|per)) month\b/g, 'monthly')
      .replace(/\b(?:each|every|once (?:a|per)) week\b/g, 'weekly')
      .replace(/\b(?:each|every|once (?:a|per)) day\b/g, 'daily')
      .replace(/\b(?:every|each)\b(?!\s+\d)/g, 'all')
      .replace(/\b(?:admin(?:istrator|istrative)?s?)\b/g, 'admin')
      .replace(/\badmin accounts?\b/g, 'admin')
      .replace(/\b(?:restor(?:e|ed|ing|ation))\b/g, 'restore')
      .replace(/\b(?:retain(?:s|ed|ing)?|retention)\b/g, 'retain')
      .replace(/\b(?:encrypt(?:s|ion|ed|ing)?)\b/g, 'encrypt')
      .replace(/\b(?:require(?:s|d|ment)?|must|mandatory|enforc(?:e|ed|es|ement)|compulsory)\b/g, 'require')
      .replace(/\b(?:complete[ds]?|(?:perform|conduct)(?:ed|s)?|carried out|done)\b/g, 'perform')
      .replace(/\b(?:use[sd]?|using)\b/g, 'use')
      .replace(/\b(?:enable[ds]?|implement(?:ed|s)?)\b/g, 'enable')
      .replace(/\b(?:test|review|scan|patch|log)(?:ing|ed)\b/g, m => m.replace(/ing$|ed$/, ''))
      .replace(/\b(account|user|employee|customer|contractor|vendor|partner|backup|test|review|scan|record|system|application|endpoint|device|server|network|database|laptop|service|incident|log|password|hour|day|week|month|year|quarter)s\b/g, '$1')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(value + 'T00:00:00Z');
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }

  function eventDates(text) {
    const dates = text.match(/\b\d{4}-\d{2}-\d{2}\b/g) || [];
    const named = /\b(?:(\d{1,2})\s+([a-z]+)|([a-z]+)\s+(\d{1,2})),?\s+(\d{4})\b/gi;
    for (const [,d1,m1,m2,d2,y] of text.matchAll(named)) {
      const name = (m1 || m2).toLowerCase();
      const month = months.findIndex(m => name === m || name === m.slice(0,3)) + 1;
      if (month) dates.push([y, String(month).padStart(2,'0'), (d1 || d2).padStart(2,'0')].join('-'));
    }
    return dates.filter(validDate);
  }

  function facts(text) {
    const normalized = normalize(text);
    const tokens = words(normalized);
    const durations = normalized.match(/\b\d+ (?:hour|day|week|month|year|quarter)\b/g) || [];
    const frequencies = [...tokens].filter(t => cadences.has(t));
    const negative = /\b(?:not|never|no|optional|disabled|prohibited|without|unnecessary|unavailable)\b/.test(normalized);
    const qualified = /\b(?:some|only|except|unless|excluding|excluded|exempt|planned|planning|proposed|will|may(?! \d)|should|might|could|intend|intends|pending|draft|if|recommended|recommend|can|pilot|typically|usually|aim|aims|future|scheduled)\b/.test(normalized);
    return { tokens, durations, frequencies, negative, qualified };
  }

  function match(question, sources, asOfDateISO) {
    function result(status, reason, items = [], draft = '') {
      return { status, draft, refs: items.map(item => item.source.id), reason };
    }
    function gap(reason, items) { return result('gap', reason, items); }
    if (!validDate(asOfDateISO)) return gap('Set a valid review date in YYYY-MM-DD format.');
    if (typeof question !== 'string' || !question.trim()) return gap('Enter a single question in English.');
    if (!Array.isArray(sources) || !sources.length) return gap('Add authorized evidence for this question.');

    const q = facts(question);
    const terms = [...q.tokens].filter(t => !stop.has(t));
    if (terms.length < 2 || !terms.some(t => topics.has(t)) || q.negative || q.qualified ||
        /\b(?:and|or|who|why|where|which|describe|explain|provide|list)\b/i.test(question) ||
        /\?[\s\S]/.test(question.trim())) {
      return gap('This question needs manual assessment. Ask about one control at a time.');
    }
    const frequency = /\bhow (?:often|frequently)\b/i.test(question) || q.frequencies.length > 0;
    const duration = /\bhow long\b/i.test(question) || q.durations.length > 0;
    const date = /\bwhen\b/i.test(question);
    const requirement = q.tokens.has('require');
    // Keep contradictory values in the candidate pool until after checking for conflicts.
    const intervalTerms = new Set(q.durations.flatMap(value => value.split(' ')));
    const expected = terms.filter(t => t !== 'require' && !cadences.has(t) && !intervalTerms.has(t));

    const ids = new Set();
    const matches = [];
    const narrower = [];
    for (const source of sources) {
      if (!source || typeof source.text !== 'string' || !source.text.trim()) continue;
      if (!['string','number'].includes(typeof source.id) || !String(source.id).trim() || ids.has(String(source.id))) {
        return gap('Each excerpt needs a unique source ID.');
      }
      ids.add(String(source.id));
      const f = facts(source.text);
      if (!expected.every(t => t === 'all' || f.tokens.has(t))) continue;
      if (requirement && !f.tokens.has('require') && !f.tokens.has('optional')) continue;
      if (!requirement && f.tokens.has('require')) continue;
      if (frequency && !f.frequencies.length && !f.durations.length) continue;
      if (duration && !f.durations.length) continue;
      const dates = date ? eventDates(source.text) : [];
      if (date && !dates.some(d => d <= asOfDateISO)) continue;
      const limited = (q.tokens.has('all') && !f.tokens.has('all')) ||
        [...f.tokens].some(t => qualifiers.has(t) && !q.tokens.has(t));
      (limited ? narrower : matches).push({ source, dates, ...f });
    }
    if (!matches.length) return gap(narrower.length
      ? 'The available excerpt does not establish the requested scope. Check the population and any exceptions.'
      : 'No excerpt directly supports the requested control and details. Obtain evidence or review manually.');
    const undated = matches.filter(m => !validDate(m.source.validUntil));
    if (undated.length) return gap('Verify missing or invalid evidence expiry dates before drafting.', undated);
    const current = matches.filter(m => m.source.validUntil >= asOfDateISO);
    if (!current.length) return result('expired', 'All matching excerpts have expired. Request updated evidence.', matches);

    // Narrower evidence cannot prove general coverage, but may expose exceptions.
    const comparable = current.concat(narrower.filter(m => validDate(m.source.validUntil) &&
      m.source.validUntil >= asOfDateISO));
    const frequencies = new Set(comparable.flatMap(m => m.frequencies));
    const durations = new Set(comparable.flatMap(m => m.durations));
    if (new Set(comparable.map(m => m.negative)).size > 1 || frequencies.size > 1 || durations.size > 1 ||
        (frequency && frequencies.size && durations.size)) {
      return result('conflict', 'Current excerpts may disagree on the control, frequency or duration. Resolve the difference before drafting.', comparable);
    }
    if (date && new Set(current.flatMap(m => m.dates)).size > 1) {
      return gap('Several event dates appear. Confirm which one answers the question.', current);
    }
    if (current.some(m => m.qualified || /\?|[.!;]\s+\S/.test(m.source.text))) {
      return gap('The evidence contains a condition, exception or uncertain statement. Check it manually.', current);
    }
    if (q.frequencies.some(v => !current[0].frequencies.includes(v)) ||
        q.durations.some(v => !current[0].durations.includes(v))) {
      return gap('The requested interval is not supported by the excerpt. Review the stated value.', current);
    }
    return result('review', 'Verbatim excerpt. Verify its scope, applicability and accuracy before approval.',
      [current[0]], current[0].source.text);
  }

  const api = Object.freeze({ match });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.GRC = api;
})();
