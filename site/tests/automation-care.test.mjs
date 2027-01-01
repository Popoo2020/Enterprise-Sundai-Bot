import assert from 'node:assert/strict';
import test from 'node:test';
import {renderService} from '../../scripts/brand-home/services.mjs';
import {renderSales} from '../../scripts/brand-home/sales.mjs';

const terms = {
  en: {
    launch: /7 business days.*14 days/,
    cover: /30 calendar days.*same root cause.*agreed test.*no extra cost.*No subscription.*monthly allowance.*in writing/,
    care: /one agreed scenario.*error logs.*connections.*summary.*30 minutes.*two business days.*resolution time/
  },
  he: {
    launch: /7 ימי עסקים.*14 יום/,
    cover: /30 ימים קלנדריים.*מאותה סיבה.*הבדיקה שסיכמנו.*ללא חיוב נוסף.*בלי מנוי.*מהמכסה החודשית.*בכתב/,
    care: /תרחיש מוסכם אחד.*יומני השגיאות.*החיבורים.*סיכום קצר.*30 דקות.*שני ימי עסקים.*זמן פתרון/
  },
  sv: {
    launch: /7 arbetsdagar.*14 dagar/,
    cover: /30 kalenderdagar.*samma orsak.*avtalade testet.*utan extra kostnad.*utan abonnemang.*månadskvot.*skriftligen/,
    care: /ett överenskommet scenario.*felloggar.*anslutningar.*sammanfattning.*30 minuter.*två arbetsdagar.*när felet är löst/
  },
  da: {
    launch: /7 arbejdsdage.*14 dage/,
    cover: /30 kalenderdage.*samme årsag.*aftalte test.*uden ekstra omkostninger.*uden abonnement.*månedlige kvote.*på skrift/,
    care: /ét aftalt scenarie.*fejllogfiler.*forbindelser.*oversigt.*30 minutter.*to arbejdsdage.*hvornår fejlen er løst/
  }
};

for (const [lang, copy] of Object.entries(terms)) {
  test(`Automation keeps launch, fix cover and monthly care separate (${lang})`, () => {
    const page = renderService(lang, 'secure-ai-automation', true);
    assert.match(page, /href="#aftercare">30 /);
    const pricing = page.match(/<section[^>]+id="plans"[^>]*>([\s\S]*?)<\/section>/)[1];
    const [plans, aftercare] = pricing.split('id="aftercare"');
    assert.match(plans, copy.launch);
    assert.deepEqual(plans.match(/€[\d,]+/g), ['€995','€195','€2,190','€345','€4,500','€650']);
    assert.doesNotMatch(aftercare, /\shidden\b|<details\b/);
    const [cover, care] = aftercare.split('</div>').map(s => s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' '));
    assert.match(cover, copy.cover);
    assert.match(care, /€195/);
    assert.equal(aftercare.match(/<li>/g).length, 4);
    assert.match(care, copy.care);
    assert.doesNotMatch(renderSales(lang, true), /#aftercare|id="aftercare"/);
  });
}
