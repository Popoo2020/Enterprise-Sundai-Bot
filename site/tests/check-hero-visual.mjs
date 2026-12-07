import {readFile} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {renderHome} from '../../scripts/brand-home/render.mjs';
const root=path.resolve(import.meta.dirname,'..');
for(const [page,lang,prefix]of [['index.html','en',''],['da/index.html','da','da/'],['sv/index.html','sv','sv/']]){
 const html=await readFile(path.join(root,page),'utf8');
 for(const token of [`<html lang="${lang}"`,'data-page-kind="home"','class="container hero-grid"','data-workflow-demo','class="hero-subtitle"',`href="/${prefix}book/"`,`href="/${prefix}pricing/"`,`href="/${prefix}join/"`,'/assets/upgrade.css','/assets/upgrade-mobile.css','/assets/eu-flag.svg'])if(!html.includes(token))throw Error(`${page}: missing ${token}`);
 const hero=html.match(/<section class="hero">([\s\S]*?)<\/section>/)?.[1];
 if(!hero)throw Error(`${page}: semantic hero missing`);
 if((hero.match(/<h1\b/g)||[]).length!==1)throw Error(`${page}: one static hero H1 required`);
 const heading=hero.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,'');
 if(!heading||heading.length>120)throw Error(`${page}: brief, readable hero heading required`);
 if(/\bserious\b|\btop security\b/i.test(hero))throw Error(`${page}: removed wording or unsupported superlative remains`);
 const demo=hero.match(/<aside class="workflow-demo"[\s\S]*?<\/aside>/)?.[0];
 if(!demo||(demo.match(/data-demo-panel=/g)||[]).length!==2)throw Error(`${page}: both illustrative examples must exist in HTML`);
 if((demo.match(/class="demo-step(?: [^"]*)?"/g)||[]).length<4)throw Error(`${page}: visible workflow steps required`);
 if(!demo.includes('data-demo-replay')||!demo.includes('demoNote')&&!/sample data|eksempeldata|exempeldata/.test(demo))throw Error(`${page}: demo label and replay required`);
 if(/<canvas|<video|<iframe/.test(hero))throw Error(`${page}: heavyweight or inaccessible hero replacement`);
 const sheets=[...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
 if(JSON.stringify(sheets)!==JSON.stringify(['/assets/upgrade.css','/assets/upgrade-mobile.css','/assets/home-story.css']))throw Error(`${page}: coherent base and mobile design required`);
}
for (const lang of ['en', 'he', 'sv', 'da']) {
  const home = renderHome(lang);
  const governance = home.slice(home.indexOf('id="sd-demo-governance"'), home.indexOf('id="sd-demo-assistant"'));
  assert.match(governance, /class="sd-character sd-gov-mark" aria-hidden="true" data-motion="\/brand\/crew\/v2\/mark-motion\.webp"/);
  assert.match(home, /id="sd-hero-art"[^>]*data-scene="1"/);
  assert.match(home, /id="sd-demo-school"[^>]*\bhidden\b/);
  assert.match(home, /id="sd-demo-assistant"[^>]*\bhidden\b/);
  assert.doesNotMatch(governance, /^id="sd-demo-governance"[^>]*\bhidden\b/);
  assert.match(governance, /<img src="\/brand\/crew\/v2\/mark\.webp"[^>]+fetchpriority="high"[^>]+alt=""/);
  assert.match(governance, /<button[^>]* data-governance>/);
  assert.doesNotMatch(home, /\bsrc="[^"]*-motion\.webp"/, lang + ' animations must wait for motion preferences');
  assert.doesNotMatch(home.slice(home.indexOf('id="sd-demo-assistant"'), home.indexOf('</section>', home.indexOf('id="sd-demo-assistant"'))), /\bsrc="[^"]*(?:mark|bot)\.webp"/, lang + ' inactive assistant portraits wait for interaction');
}
console.log('Static hero QA passed for the legacy homepage and the governance demonstration in all four brand-site languages.');
