import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parse} from 'parse5';
const locales=['en','fr','de','es','nl','pt','it','zh','ja','ar'];
const messages=JSON.parse(fs.readFileSync('src/i18n/messages/translations.json','utf8'));
const projects=JSON.parse(fs.readFileSync('src/data/content/projects.json','utf8'));
const routes=['','about/','contact/','work/','logos/',...projects.filter(p=>p.routeEnabled).map(p=>`work/${p.slug}/`)];
const nodes=(n)=>[n,...(n.childNodes??[]).flatMap(nodes)];
const attrs=n=>Object.fromEntries((n.attrs??[]).map(a=>[a.name,a.value]));
test('every dictionary entry covers the nine additional languages',()=>{for(const [source,translations] of Object.entries(messages))for(const locale of locales.slice(1))assert.ok(translations[locale]?.trim(),`${locale}: ${source}`)});
test('all equivalent pages have locale HTML, canonical and reciprocal alternates',()=>{
 for(const locale of locales)for(const route of routes){
  const pathname=`/${locale==='en'?'':locale+'/'}${route}`;
  const document=nodes(parse(fs.readFileSync(`dist${pathname}index.html`,'utf8')));
  const html=attrs(document.find(n=>n.tagName==='html'));
  assert.equal(html.lang,locale==='zh'?'zh-Hans':locale);assert.equal(html.dir,locale==='ar'?'rtl':'ltr');
  const links=document.filter(n=>n.tagName==='link').map(attrs);
  assert.equal(links.find(a=>a.rel==='canonical').href,`https://therandomorder.com${pathname}`);
  const alternates=links.filter(a=>a.rel==='alternate');assert.equal(alternates.length,11);
  for(const other of locales)assert.ok(alternates.some(a=>a.hreflang===(other==='zh'?'zh-Hans':other)&&a.href===`https://therandomorder.com/${other==='en'?'':other+'/'}${route}`));
  const switches=document.filter(n=>n.tagName==='a'&&attrs(n)['data-language']);assert.equal(switches.length,20);
  for(const link of switches){const a=attrs(link);assert.equal(a.href,`/${a['data-language']==='en'?'':a['data-language']+'/'}${route}`);}
  if(locale!=='en')for(const n of document.filter(n=>n.tagName==='a'&&!attrs(n)['data-language'])){const href=attrs(n).href;if(href?.startsWith('/')&&!href.startsWith('//')&&!/\.[a-z0-9]+$/i.test(href))assert.ok(href.startsWith(`/${locale}/`),`${pathname}: ${href}`);}
 }
});
test('long content and interactive messages are translated in static HTML',()=>{
 for(const locale of locales.slice(1)){
  const home=fs.readFileSync(`dist/${locale}/index.html`,'utf8');
  assert.ok(home.includes(messages['Good branding isn’t decoration applied at the end: it’s the thinking made visible. We build brands from the strategy up, so every visual decision has a reason behind it.']?.[locale])===false);
  assert.ok(home.includes(messages['Identity, strategy, and systems for founders who want their brand to feel inevitable, not interchangeable.'][locale]));
  const contact=nodes(parse(fs.readFileSync(`dist/${locale}/contact/index.html`,'utf8')));
  const runtime=contact.find(n=>attrs(n).id==='i18n-runtime');const values=JSON.parse(runtime.childNodes[0].value);
  assert.equal(values['Sending…'],messages['Sending…'][locale]);
 }
});
test('editorial narrative, quotes, media labels and discovery controls use each locale',()=>{
 const examples = {
  'work/index.html': ['Filter', 'Industry filters'],
  'work/muso/index.html': ['The Brief', '“Look at me. I am the captain now.”', 'MUSO Flash 1, an animated identity film with flashes'],
  'work/hallys/index.html': ['The Approach', 'Hand-drawn illustration of a pigeon'],
  'about/index.html': ['Provisional answer. The studio response is being prepared.'],
 };
 for(const locale of locales.slice(1))for(const [route,keys] of Object.entries(examples)){
  const markup=nodes(parse(fs.readFileSync(`dist/${locale}/${route}`,'utf8')));
  const strings=new Set(markup.flatMap(n=>[n.value?.trim(),attrs(n).alt,attrs(n)['aria-label']]));
  for(const key of keys)assert.ok(strings.has(messages[key][locale]),`${locale} ${route}: ${key}`);
 }
});
test('About localises the complete paired heading while keeping its editorial emphasis',()=>{
 for(const locale of locales.slice(1)){
  const markup=nodes(parse(fs.readFileSync(`dist/${locale}/about/index.html`,'utf8')));
  const heading=markup.find(n=>attrs(n).id==='about-title');
  const contents=nodes(heading);
  assert.ok(contents.some(n=>n.tagName==='br'&&attrs(n).class==='about-hero-desktop-break'));
  assert.ok(contents.some(n=>n.tagName==='em'));
  const copy=contents.map(n=>n.value??'').join('');
  assert.doesNotMatch(copy,/one idea|A studio built/i);
  if(locale==='zh'||locale==='ja') {
    const emphasis=contents.find(n=>n.tagName==='em').childNodes[0].value;
    assert.equal(copy.split(emphasis).length,2);
  }
 }
});
test('404 routes link back to every equivalent language, including English',()=>{
 for(const locale of locales){
  const path=locale==='en'?'/404.html':`/${locale}/404/`;
  const html=nodes(parse(fs.readFileSync(`dist${path}${locale==='en'?'':'index.html'}`,'utf8')));
  const links=html.filter(n=>n.tagName==='link').map(attrs);
  assert.equal(links.find(a=>a.rel==='canonical').href,`https://therandomorder.com${path}`);
  assert.equal(links.filter(a=>a.rel==='alternate').length,11);
  assert.ok(html.some(n=>attrs(n)['data-language']==='en'&&attrs(n).href==='/404.html'));
 }
});
