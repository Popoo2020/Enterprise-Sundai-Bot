export const contractGuide = {
  slug: 'client-contract-chatgpt',
  published: '2026-12-17',
  category: 'governance',
  related: 'services/compliance-ai-governance/',
  sources: [
    {name:'European Commission · Principles of the GDPR',url:'https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en'},
    {name:'IMY · Generativ AI och personuppgiftsansvar',url:'https://www.imy.se/blogg/generativ-ai-och-personuppgiftsansvar/'}
  ],
  sectionSources: [[0,1],[],[],[]],
  text: {
    en: {
      title:'Can you upload a client contract to ChatGPT?',
      summary:'Try a 10-minute team exercise. Decide which clauses an AI assistant needs, protect client details and spot a costly error in a renewal summary.',
      intro:'A customer asks how much notice they need to stop a renewal. The contract is 28 pages long. Before you upload it, can you name the two lines that would change your answer?',
      alt:'A red pencil points to a marked clause among obscured lines on a document.',
      caption:'AI illustration. The example below uses fictional data.',
      sections:[
        ['First two minutes · Check the account and the task',[
          'Hold the file until you know that your organisation permits this type of information in this specific workspace and that the client agreement allows the intended use. If you are unsure, use the original document internally and ask the contract owner. Removing a name alone does not settle confidentiality.',
          'Where the GDPR applies, personal data must be limited to what the task requires. A negotiated discount can also be confidential even if it says nothing about a person. Check comments, tracked changes and attachments before copying any text. A black rectangle on a PDF may still leave selectable text underneath.'
        ]],
        ['Minutes 3–5 · Build the shortest useful extract','For this exercise only, the approved workspace may process the relevant terms from a fictional agreement. The client asks about the initial pilot. Select every line you need to explain how to prevent automatic renewal. Leave everything else out.'],
        ['Minutes 6–8 · Check the answer against the original',[
          'Try this prompt with the fictional clauses. “Explain how to prevent renewal during the initial pilot. Quote the clause for each condition. Identify any missing dates. Do not calculate a deadline.”',
          'Suppose the answer is “Email us 30 days before renewal.” It sounds useful. It misses the pilot exception and invents an accepted delivery channel. An accurate draft says the client must give written notice at least 60 days before the pilot ends. The extract does not establish whether email counts or when the pilot ends.',
          'The account manager should check the signed version and any amendments. Ask the contract owner to resolve the notice method and end date before anyone sends advice to the customer.'
        ]],
        ['Last two minutes · Agree a stopping rule','Ask a colleague to find the exception in the original. If they cannot point to it, hold the reply. Decide who will check amendments and who may release the answer. If a real document went into an unapproved tool, stop sharing and promptly follow the internal incident process.']
      ],
      exercise:'Change one fact. The pilot ended last month. Can your team identify the current terms and the next renewal date? Try it with a fictional agreement in a staff workshop.',
      call:'Discuss a team workshop · Free 20-minute call',
      ui:['Fictional contract · Select what to keep','Check my choices','Try again','Keep','Leave out','Correct choices','This exercise runs on this page. No upload is needed.'],
      rows:[
        ['Contact · Lina Holm, lina@example.org','The name and email add nothing to the notice period.'],
        ['§ 4 · Written notice is required at least 30 days before renewal, subject to § 9.','This gives the form of notice and points to the exception.'],
        ['§ 6 · Commercial discount of 18% on the first invoice.','The discount is commercially sensitive and irrelevant here.'],
        ['§ 9 · For the initial pilot, the period in § 4 changes to at least 60 days before the pilot ends.','This changes the period. The written notice requirement still applies.'],
        ['Internal note · The only clinic on a small island, opening in March.','Even without a name, this description could reveal the client.']
      ]
    },
    he: {
      title:'האם מותר להעלות חוזה של לקוח ל־ChatGPT?',
      summary:'תרגיל של עשר דקות לצוות. בחרו אילו סעיפים דרושים לסיכום חוזה, אילו פרטים להשאיר בחוץ ואיזו טעות עלולה לגרום ללקוח לפספס את מועד הביטול.',
      intro:'לקוח שואל כמה זמן מראש צריך להודיע על הפסקת ההתקשרות כדי שהחוזה לא יתחדש אוטומטית. לפניכם 28 עמודים. לפני שמעלים את הקובץ, אילו שתי שורות ישנו את התשובה?',
      alt:'עיפרון אדום מצביע על סעיף מסומן במסמך שחלק מהשורות בו הושחרו.',
      caption:'איור שנוצר בבינה מלאכותית. כל הפרטים בתרגיל בדויים.',
      sections:[
        ['שתי הדקות הראשונות · למי מותר לעבד את החוזה?',[
          'לפני ההעלאה בדקו שהארגון אישר לעבד מידע כזה בסביבת העבודה שבה אתם משתמשים, ושההסכם עם הלקוח מאפשר את השימוש המתוכנן. אם אין תשובה ברורה, עיינו בחוזה במערכת הפנימית ופנו למי שאחראי עליו. גם אחרי מחיקת השם עשויים להישאר פרטים חסויים.',
          'כשתקנות ה־GDPR חלות, יש לצמצם את המידע האישי למה שנחוץ למטרה. גם שיעור ההנחה שסיכמתם עם לקוח עשוי להיות סוד מסחרי, אפילו כשהוא אינו מזהה אדם. בדקו גם הערות, שינויים מסומנים ונספחים. לפעמים עדיין אפשר להעתיק טקסט שכוסה במלבן שחור בקובץ PDF.'
        ]],
        ['דקות 3–5 · אילו שורות הייתם מעבירים לכלי?', 'לצורך התרגיל נניח שהארגון אישר לעבד בסביבה הזו את סעיפי החוזה הבדוי שנחוצים למשימה. הלקוח נמצא בתקופת הפיילוט הראשונה. סמנו רק את השורות שנחוצות כדי להסביר לו איך למנוע חידוש אוטומטי.'],
        ['דקות 6–8 · איפה נפלה הטעות?',[
          'נסו את ההנחיה הבאה עם הסעיפים הבדויים. ״הסבר איך למנוע חידוש אוטומטי בתקופת הפיילוט הראשונה. צטט את הסעיף שעליו מבוסס כל תנאי וציין אילו תאריכים חסרים. אל תחשב מועד אחרון״.',
          'נניח שקיבלתם את התשובה ״שלחו לנו מייל 30 יום לפני החידוש״. הסיכום מתעלם מהחריג שחל על הפיילוט ומניח שאפשר להודיע במייל. לפי הסעיפים שלפניכם, נדרשת הודעה בכתב לפחות 60 יום לפני סיום הפיילוט. לא כתוב כאן אם מייל מספיק או מתי הפיילוט מסתיים.',
          'מנהל הלקוח יבדוק את הנוסח החתום ואת התוספות לחוזה. לפני שעונים ללקוח, מי שאחראי על החוזה צריך לאשר מהו מועד הסיום ואיך מוסרים הודעה תקפה.'
        ]],
        ['שתי דקות לסיום · מתי עוצרים?', 'בקשו מעמית להצביע על החריג בחוזה המקורי. אם הוא לא מוצא אותו, עוצרים את המענה. קבעו מי בודק עדכונים לחוזה ומי רשאי לאשר שליחה. אם מסמך אמיתי כבר הועלה לכלי שלא אושר, הפסיקו לשתף אותו ודווחו בהקדם לפי נוהל הארגון.']
      ],
      exercise:'שנו פרט אחד בתרחיש. הפיילוט הסתיים בחודש שעבר. האם הצוות יודע לאתר את התנאים שחלים כעת ואת מועד החידוש הבא? נסו את התרגיל בסדנת צוות עם חוזה בדוי.',
      call:'לתכנון סדנה לצוות · שיחת היכרות חינמית של 20 דקות',
      ui:['חוזה לדוגמה · סמנו מה להשאיר','בדיקת הבחירות שלי','ניסיון נוסף','להשאיר','להשמיט','בחירות נכונות','התרגיל פועל בעמוד הזה. אין צורך להעלות קובץ.'],
      rows:[
        ['אשת קשר · לינה הולם, lina@example.org','השם וכתובת המייל אינם נחוצים כדי לקבוע כמה זמן מראש יש להודיע.'],
        ['סעיף 4 · יש להודיע בכתב לפחות 30 יום לפני החידוש, בכפוף לסעיף 9.','כאן מופיעה הדרישה להודעה בכתב, לצד ההפניה לחריג.'],
        ['סעיף 6 · הנחה של 18% בחשבונית הראשונה.','זהו פרט מסחרי רגיש שאין לו השפעה על מועד ההודעה.'],
        ['סעיף 9 · בתקופת הפיילוט הראשונה, פרק הזמן שבסעיף 4 משתנה ל־60 יום לפחות לפני סיום הפיילוט.','החריג משנה את פרק הזמן. הדרישה להודעה בכתב עדיין חלה.'],
        ['הערה פנימית · המרפאה היחידה באי קטן, שתיפתח במרץ.','התיאור עלול לחשוף את זהות הלקוח גם בלי לציין את שמו.']
      ]
    },
    sv: {
      title:'Får du ladda upp ett kundavtal i ChatGPT?',
      summary:'En övning på tio minuter för dig och dina kollegor. Välj ut rätt avtalsvillkor, skydda kunduppgifter och upptäck ett fel i en AI-sammanfattning.',
      intro:'Kunden undrar hur långt i förväg avtalet måste sägas upp för att det inte ska förlängas automatiskt. Avtalet är på 28 sidor. Vilka två rader behöver du för att kunna svara?',
      alt:'En röd penna pekar på ett markerat villkor bland överstrukna rader i ett dokument.',
      caption:'AI-genererad illustration. Alla uppgifter i övningen är påhittade.',
      sections:[
        ['De första två minuterna · Kontrollera vad som är tillåtet',[
          'Vänta med att ladda upp filen tills du vet att arbetsgivaren tillåter den här typen av uppgifter i just den arbetsyta du använder. Kontrollera också vad kundavtalet medger. Är du osäker, läs avtalet i det interna systemet och fråga den avtalsansvariga. Även ett avtal där namnen har strukits kan innehålla konfidentiella uppgifter.',
          'När GDPR gäller ska personuppgifterna begränsas till det som behövs för ändamålet. En förhandlad rabatt kan vara affärskänslig även om den inte säger något om en person. Granska kommentarer, spårade ändringar och bilagor. Text under en svart ruta i en pdf kan gå att kopiera.'
        ]],
        ['Minut 3–5 · Vilka rader behöver du?', 'I övningen har arbetsgivaren godkänt att relevanta delar av ett fiktivt avtal behandlas i arbetsytan. Kunden befinner sig i den första pilotperioden. Markera bara de rader som behövs för att förklara hur kunden kan undvika automatisk förlängning.'],
        ['Minut 6–8 · Hitta två fel i svaret',[
          'Prova följande instruktion med de påhittade villkoren. ”Förklara hur kunden kan undvika förlängning under den första pilotperioden. Citera varje villkor som stöder svaret. Ange vilka datum som saknas. Räkna inte ut sista uppsägningsdag.”',
          'Tänk dig att svaret blir ”Mejla oss 30 dagar före förlängningen.” Här har AI missat undantaget för piloten och tagit för givet att mejl godtas. Kunden behöver säga upp avtalet skriftligen minst 60 dagar innan pilotperioden löper ut. Utdraget anger varken om mejl räcker eller när piloten slutar.',
          'Den kundansvariga jämför svaret med det undertecknade avtalet och eventuella tillägg. Låt den avtalsansvariga bekräfta slutdatum och hur uppsägningen ska lämnas innan ni svarar kunden.'
        ]],
        ['De sista två minuterna · När ska ni avvakta?', 'Be en kollega visa var undantaget står i originalet. Hittar ni inte villkoret får svaret vänta. Bestäm vem som granskar tillägg och vem som godkänner svaret. Om ett riktigt avtal redan hamnat i ett verktyg som inte är godkänt, avbryt delningen och följ genast era rutiner för incidentrapportering.']
      ],
      exercise:'Ändra en sak i exemplet. Piloten avslutades förra månaden. Kan ni hitta de villkor som gäller nu och nästa förlängningsdatum? Prova med ett fiktivt avtal på nästa arbetsplatsträff.',
      call:'Planera en workshop för teamet · 20 minuters kostnadsfritt samtal',
      ui:['Fiktivt avtal · Markera det du vill behålla','Kontrollera mina val','Försök igen','Behåll','Utelämna','Rätt val','Övningen körs på sidan. Du behöver inte ladda upp någon fil.'],
      rows:[
        ['Kontaktperson · Lina Holm, lina@example.org','Namn och mejladress påverkar inte uppsägningstiden.'],
        ['§ 4 · Uppsägning ska ske skriftligen minst 30 dagar före förlängning, med det undantag som anges i § 9.','Här finns kravet på skriftlig uppsägning och hänvisningen till undantaget.'],
        ['§ 6 · Kunden får 18 procents rabatt på första fakturan.','Rabatten är affärskänslig och saknar betydelse för uppsägningen.'],
        ['§ 9 · För den första pilotperioden ändras fristen i § 4 till minst 60 dagar före pilotperiodens slut.','Tidsfristen ändras. Kravet på skriftlig uppsägning gäller fortfarande.'],
        ['Intern anteckning · Den enda kliniken på en liten ö, öppnar i mars.','Beskrivningen kan avslöja vilken kund det gäller även om namnet är borttaget.']
      ]
    },
    da: {
      title:'Må du uploade en kundeaftale til ChatGPT?',
      summary:'En øvelse på ti minutter for medarbejdere. Vælg de nødvendige vilkår, beskyt kundens oplysninger, og find to fejl i et AI-resumé af en aftale.',
      intro:'En kunde vil undgå, at aftalen bliver forlænget automatisk. Hvor lang tid i forvejen skal kunden sige op? Aftalen fylder 28 sider. Hvilke to linjer skal du bruge for at svare?',
      alt:'En rød blyant peger på et markeret vilkår i et dokument med overstregede linjer.',
      caption:'AI-genereret illustration. Alle oplysninger i øvelsen er opdigtede.',
      sections:[
        ['De første to minutter · Tjek, hvad du må dele',[
          'Vent med at uploade filen, indtil du ved, at arbejdspladsen har godkendt den konkrete AI-konto, du bruger, til denne type oplysninger. Tjek også, om kundeaftalen tillader brugen. Er du i tvivl, så læs aftalen i det interne system, og spørg den aftaleansvarlige. Der kan stadig stå fortrolige oplysninger i teksten, selv om du fjerner navnene.',
          'Når GDPR gælder, skal du begrænse personoplysningerne til det, der er nødvendigt for formålet. En forhandlet rabat kan være fortrolig, selv om den ikke siger noget om en person. Tjek kommentarer, registrerede ændringer og bilag. Tekst under en sort firkant i en PDF kan stadig være mulig at kopiere.'
        ]],
        ['Minut 3–5 · Hvilke linjer skal med?', 'I øvelsen må du bruge de relevante vilkår fra en fiktiv aftale i et godkendt AI-værktøj. Kunden er i den første pilotperiode. Markér kun det, du skal bruge for at forklare, hvordan kunden undgår automatisk forlængelse.'],
        ['Minut 6–8 · Find to fejl i svaret',[
          'Prøv denne instruktion med de opdigtede vilkår. ”Forklar, hvordan kunden undgår forlængelse i den første pilotperiode. Citér de vilkår, du bygger svaret på. Angiv, hvilke datoer der mangler. Undlad at beregne sidste frist for opsigelse.”',
          'Forestil dig, at svaret lyder ”Send os en mail 30 dage før forlængelsen.” Her overser AI undtagelsen for piloten og går ud fra, at en mail er nok. Kunden skal sige op skriftligt mindst 60 dage før pilotperiodens udløb. Uddraget fortæller hverken, om en mail er tilstrækkelig, eller hvornår piloten slutter.',
          'Den kundeansvarlige sammenholder svaret med den underskrevne aftale og eventuelle tillæg. Få den aftaleansvarlige til at bekræfte slutdatoen, og hvordan opsigelsen skal afleveres, før I svarer kunden.'
        ]],
        ['De sidste to minutter · Hvornår skal I vente?', 'Bed en kollega finde undtagelsen i den underskrevne aftale. Vent med at svare, hvis I ikke kan finde den. Aftal, hvem der tjekker tillæg, og hvem der må godkende svaret. Hvis en rigtig aftale allerede er delt i et værktøj, som ikke er godkendt, så stop delingen, og følg straks jeres procedure for at indberette hændelser.']
      ],
      exercise:'Ændr én ting i eksemplet. Piloten sluttede i sidste måned. Kan I finde de gældende vilkår og næste dato for forlængelse? Prøv med en fiktiv aftale på jeres næste teammøde.',
      call:'Tal med os om en workshop for teamet · 20 minutters gratis samtale',
      ui:['Fiktiv aftale · Markér det, du vil beholde','Tjek mine valg','Prøv igen','Tag med','Udelad','Rigtige valg','Øvelsen foregår på siden. Du skal ikke uploade en fil.'],
      rows:[
        ['Kontaktperson · Lina Holm, lina@example.org','Navn og mailadresse har ingen betydning for opsigelsesvarslet.'],
        ['§ 4 · Aftalen skal opsiges skriftligt mindst 30 dage før forlængelse, jf. dog § 9.','Her står kravet om skriftlig opsigelse og henvisningen til undtagelsen.'],
        ['§ 6 · Kunden får 18 % rabat på den første faktura.','Rabatten er fortrolig og uden betydning for opsigelsen.'],
        ['§ 9 · I den første pilotperiode ændres varslet i § 4 til mindst 60 dage før pilotperiodens udløb.','Fristen ændres. Kravet om skriftlig opsigelse gælder stadig.'],
        ['Internt notat · Den eneste klinik på en lille ø, åbner i marts.','Selv uden et navn kan beskrivelsen afsløre, hvem kunden er.']
      ]
    }
  }
};

export function renderContractCheck(a, escape) {
  const [legend, check, retry, keep, omit, label, note] = a.ui.map(escape);
  const rows = a.rows.map(([text, why], i) => {
    const needed = i === 1 || i === 3;
    return `<div data-keep="${needed}"><label><input type="checkbox"><span>${escape(text)}</span></label><small id="reason-${i}"><strong>${needed ? keep : omit}</strong> · ${escape(why)}</small></div>`;
  }).join('');
  return `<fieldset class="contract-check" data-contract-check><legend>${legend}</legend><p>${note}</p>${rows}<button hidden type="button" data-score>${check}</button> <button hidden type="button" data-retry>${retry}</button><p role="status" data-label="${label}"></p></fieldset>`;
}
