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
