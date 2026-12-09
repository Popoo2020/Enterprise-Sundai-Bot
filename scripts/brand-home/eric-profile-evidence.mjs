import { htmlEscape as esc } from '../seo-render.mjs';
import { backgroundUrl } from './founder-background.mjs';

const projectGuide = 'https://github.com/Popoo2020/Popoo2020/blob/main/career-portfolio/README.md';

const certificates = [
  ['Helsinki & Linköping', 'Elements of AI', 'https://certificates.mooc.fi/validate/i38tdbu7so'],
  ['Johns Hopkins University', 'AI for Cybersecurity Specialization', 'https://coursera.org/verify/specialization/6QYARVK4C9L8'],
  ['Microsoft', 'Azure Security Engineer Professional Certificate', 'https://coursera.org/verify/professional-cert/FEVLO405RYWW'],
  ['BSI', 'AI System Impact Assessment Guidance', 'https://coursera.org/verify/EJRZ6JYOOE6U'],
  ['BSI', 'ISO/IEC 22989: Fundamentals of AI', 'https://coursera.org/verify/J8QCVQB3O9OK'],
  ['Infosec', 'Advanced Python Scripting for Cybersecurity', 'https://coursera.org/verify/specialization/7ZLVP69YSUSS']
];

const labels = {
  en: {
    summary: 'Selected certificates and training',
    certificates: 'View the certificates',
    training: 'Other training',
    achievement: 'EC-Council issued Certificates of Achievement for my CEH v13 AI, CTIA and E|CDE v2 courses in ethical hacking, threat intelligence and secure software development.',
    courses: 'I also completed the ISO/IEC 27001:2022 Lead Implementer course and Microsoft exam preparation courses for AZ-104 and AI-900.',
    moreProjects: 'Browse more of my projects on GitHub'
  },
  he: {
    summary: 'תעודות והכשרות נבחרות',
    certificates: 'קישורים לתעודות',
    training: 'הכשרות נוספות',
    achievement: 'קיבלתי מ־EC-Council תעודות הישג על שלושה קורסים: CEH v13 AI בהאקינג אתי, CTIA במודיעין איומים ו־E|CDE v2 בפיתוח תוכנה מאובטח.',
    courses: 'השלמתי גם קורס להובלת יישום תקן ISO/IEC 27001:2022 וקורסי הכנה של Microsoft לבחינות AZ-104 ו־AI-900.',
    moreProjects: 'לפרויקטים נוספים שלי ב־GitHub'
  },
  sv: {
    summary: 'Utvalda kursintyg och utbildningar',
    certificates: 'Se kursintygen',
    training: 'Övrig utbildning',
    achievement: 'Jag fick kursintyg från EC-Council för CEH v13 AI i etisk hackning, CTIA i hotunderrättelser och E|CDE v2 i säker systemutveckling.',
    courses: 'Jag har också gått kursen ISO/IEC 27001:2022 Lead Implementer och Microsofts förberedande kurser inför proven AZ-104 och AI-900.',
    moreProjects: 'Se fler av mina projekt på GitHub'
  },
  da: {
    summary: 'Udvalgte kursusbeviser og uddannelsesforløb',
    certificates: 'Se kursusbeviserne',
    training: 'Andre kurser',
    achievement: 'Jeg fik kursusbeviser fra EC-Council for CEH v13 AI i etisk hacking, CTIA i trusselsefterretning og E|CDE v2 i sikker softwareudvikling.',
    courses: 'Jeg har også gennemført kurset ISO/IEC 27001:2022 Lead Implementer og Microsofts forberedelseskurser til prøverne AZ-104 og AI-900.',
    moreProjects: 'Se flere af mine projekter på GitHub'
  }
};

export function profileCredentials(lang, fullListLabel) {
  const c = labels[lang];
  const links = certificates.map(([issuer, title, url]) => `<li><bdi lang="en">${esc(issuer)}</bdi><a class="eric-evidence" href="${esc(url)}" lang="en" dir="ltr">${esc(title)}</a></li>`).join('');
  return `<details class="eric-credentials">
    <summary>${esc(c.summary)}</summary>
    <h3>${esc(c.certificates)}</h3>
    <ul>${links}</ul>
    <h3>${esc(c.training)}</h3>
    <p>${esc(c.achievement)}</p><p>${esc(c.courses)}</p>
    <a class="eric-evidence" href="${esc(backgroundUrl)}" hreflang="en">${esc(fullListLabel)}</a>
  </details>`;
}

export function moreProfileProjects(lang) {
  return `<a class="eric-evidence eric-more-projects" href="${projectGuide}" hreflang="en">${esc(labels[lang].moreProjects)}</a>`;
}
