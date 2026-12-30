'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { match } = require('../../scripts/brand-home/grc-engine.js');

const day = '2026-07-01';
const sample = [
  { id: 'E1', title: 'Access control policy', section: '4.2', text: 'All administrator accounts must use multi-factor authentication.', validUntil: '2027-01-31' },
  { id: 'E2', title: 'Independent assessment', section: 'Summary', text: 'An external penetration test was completed on 14 March 2025.', validUntil: '2026-03-14' },
  { id: 'E3', title: 'Continuity policy', section: '6.1', text: 'Backup restoration tests are performed quarterly.', validUntil: '2027-01-31' },
  { id: 'E4', title: 'Recovery runbook', section: '2.3', text: 'Backup restoration tests are performed annually.', validUntil: '2027-01-31' }
].map(Object.freeze);
const mfa = 'Is multi-factor authentication required for all administrator accounts?';
const retention = 'How long are customer records retained?';
const pentest = 'When was the most recent external penetration test completed?';
const restore = 'How often are backup restoration tests performed?';
function excerpt(text, id = 'x', validUntil = day) {
  return { id, title: 'Example', section: '2', text, validUntil };
}
function check(question, sources, status, refs, when = day) {
  const result = match(question, sources, when);
  assert.equal(result.status, status, JSON.stringify({ question, result }));
  assert.ok(result.reason.trim());
  if (refs) assert.deepEqual(result.refs, refs);
  if (status === 'review') {
    assert.equal(result.refs.length, 1);
    assert.ok(result.draft.length);
    assert.equal(result.draft, sources.find(s => s.id === result.refs[0]).text);
  } else {
    assert.equal(result.draft, '');
  }
  return result;
}

test('demo covers all four outcomes and exact source IDs', () => {
  check(mfa, sample, 'review', ['E1']);
  check(retention, sample, 'gap', []);
  check(pentest, sample, 'expired', ['E2']);
  check(restore, sample, 'conflict', ['E3', 'E4']);
});

test('excerpts are returned unchanged with one reference', () => {
  const text = '  MFA is mandatory for ALL admins.\n';
  check(mfa, [excerpt(text, 7)], 'review', [7]);
  check('Is MFA required for every admin?', sample, 'review', ['E1']);
  check('Is MFA required for all admins?', [excerpt('MFA is not required for all admins.')], 'review', ['x']);
});

test('an admin policy never establishes broader coverage or actual use', () => {
  for (const q of ['Is MFA required?', 'Is MFA required for all users?', 'Is MFA required for all accounts?',
    'Do all administrators use MFA?', 'Is MFA required for all privileged administrator accounts?']) {
    check(q, sample, 'gap');
  }
  for (const text of ['Some administrators must use MFA.', 'All external admins must use MFA.',
    'All administrators will be required to use MFA.', 'All admins must use MFA except contractors.',
    'All administrators must use MFA?', 'All administrators use MFA.']) {
    check(mfa, [excerpt(text)], 'gap');
  }
});

test('scope is checked independently of the source title and section', () => {
  check(mfa, [{ ...sample[0], title: mfa, section: mfa, text: 'Approved.' }], 'gap', []);
  const encrypted = [excerpt('Backups are encrypted at rest.')];
  check('Are backups encrypted at rest?', encrypted, 'review', ['x']);
  check('Are backups encrypted in transit?', encrypted, 'gap');
  check('Are all backups encrypted at rest?', encrypted, 'gap');
});

test('fresh evidence supersedes expired evidence and expiry is inclusive', () => {
  check(pentest, sample, 'review', ['E2'], '2026-03-14');
  check(pentest, sample, 'expired', ['E2'], '2026-03-15');
  check(restore, [{ ...sample[2], validUntil: '2026-06-30' }, sample[3]], 'review', ['E4']);
  check(mfa, sample, 'expired', ['E1'], '2027-02-01');
});

test('malformed dates, missing dates and ambiguous IDs fail closed', () => {
  for (const invalid of [undefined, null, '', 'not-a-date', '2026-02-29', '2026-2-2', '2026-04-31', '2026-07-01T10:00:00Z']) {
    check(mfa, [{ ...sample[0], validUntil: invalid }], 'gap');
    assert.equal(match(mfa, sample, invalid).status, 'gap');
  }
  check(mfa, [{ ...sample[0], validUntil: '2028-02-29' }], 'review');
  check(mfa, [sample[0], sample[0]], 'gap');
  check(mfa, [{ ...sample[0], id: '' }], 'gap');
  check(mfa, [{ ...sample[0], id: 1 }, { ...sample[0], id: '1' }], 'gap');
});

test('a date question requires an actual event date no later than the review', () => {
  for (const date of ['2026-06-30', 'June 30, 2026', '30 June 2026']) {
    check(pentest, [excerpt('The external pen test was completed on ' + date + '.')], 'review');
  }
  for (const date of ['2026-07-02', 'February 31, 2026', 'schedule']) {
    check(pentest, [excerpt('The external penetration test was completed on ' + date + '.')], 'gap');
  }
});

test('current excerpts that differ on obligation or frequency require resolution', () => {
  const optional = excerpt('MFA is optional for all administrators.');
  check(mfa, [sample[0], optional], 'conflict', ['E1', 'x']);
  check(mfa, [optional, sample[0]], 'conflict', ['x', 'E1']);
  check(restore, [sample[2], excerpt('Backup restore tests are performed every 3 months.')], 'review', ['E3']);
  check(restore, [excerpt('Backup restore tests are performed.')], 'gap');
  check('Are backup restoration tests performed quarterly?', [sample[3]], 'gap');
  check('Are backup restoration tests performed quarterly?', sample, 'conflict');
});

test('a retention period is required and conflicting periods are not combined', () => {
  const kept = excerpt('Customer records are retained for 90 days.');
  check(retention, [kept], 'review');
  check(retention, [excerpt('Customer records are retained securely.')], 'gap');
  check(retention, [kept, excerpt('Customer records are retained for 365 days.', 'y')], 'conflict');
  check('Are customer records retained for 90 days?', [kept], 'review');
  check('Are customer records retained for 30 days?', [kept], 'gap');
});

test('empty, compound and unsupported requests do not receive drafts', () => {
  for (const q of ['', null, false, '   ', 'What?', 'Are you secure?', 'Is it mandatory?',
    'Is MFA required for admins and are backups encrypted?', mfa + ' ' + restore,
    'Is MFA not required for all admins?', 'Who uses MFA?']) {
    check(q, sample, 'gap');
  }
  for (const sources of [null, [], [null, {}], [excerpt('')]]) check(mfa, sources, 'gap');
});

test('the browser build runs offline and agrees with CommonJS', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(require.resolve('../../scripts/brand-home/grc-engine.js'), 'utf8'), context);
  for (const q of [mfa, retention, pentest, restore]) {
    const result = context.window.GRC.match(q, sample, day);
    assert.deepEqual(JSON.parse(JSON.stringify(result)), match(q, sample, day));
  }
});

test('a narrower exception can challenge, but cannot prove, general coverage', () => {
  const special = excerpt('MFA is optional for external admins.');
  check(mfa, [special], 'gap');
  check(mfa, [sample[0], special], 'conflict', ['E1', 'x']);
  check(mfa, [sample[0], { ...special, validUntil: '2025-11-01' }], 'review', ['E1']);
});

test('one question must be backed by a single unambiguous assertion', () => {
  check(mfa, [excerpt('All administrators must use passwords. MFA is available.')], 'gap');
  check(mfa, [excerpt('All administrators must use two-factor authentication.')], 'gap');
  check('Is 2FA required for all admins?', [excerpt('All admins must use two-factor authentication.')], 'review');
  check('MFA?', [excerpt('MFA')], 'gap');
  const earlier = excerpt('An external penetration test was completed on 14 May 2026.');
  const later = excerpt('An external penetration test was completed on 2026-06-02.', 'y');
  check(pentest, [earlier], 'review');
  check(pentest, [earlier, later], 'gap', ['x', 'y']);
});

test('incompatible numeric and named intervals require review', () => {
  check(restore, [sample[2], excerpt('Backup restore tests are performed every 7 days.')], 'conflict');
});
