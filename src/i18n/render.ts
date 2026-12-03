import { richCopy } from './rich';
import { parseFragment } from 'parse5';
import { translate } from './index';
import { localizedPath, unlocalize, type Locale } from './locales';
import { projects } from '../data/projects';
export const publicPaths = ['/', '/about/', '/contact/', '/work/', '/logos/', '/404/', ...projects.filter(p => p.routeEnabled).map(p => `/work/${p.slug}/`)];
const publicSet = new Set(publicPaths);
export const hasLocalizedRoute = (pathname: string) =>
  publicSet.has(unlocalize(pathname).replace(/^\/404(?:\.html)?\/?$/, '/404/'));
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Render adapter for the existing editorial components. Runs only on the server/build;
 * source offsets preserve scripts, animation hooks, media and component markup verbatim. */
export function localizeMarkup(html: string, locale: Locale): string {
  if (locale === 'en') return html;
  const edits: {start: number; end: number; text: string}[] = [];
  const walk = (node: any) => {
    const attrs: {name: string; value: string}[] = node.attrs ?? [];
    if (['script', 'style', 'svg'].includes(node.tagName) || attrs.some(a => a.name === 'data-no-translate' || a.name === 'translate' && a.value === 'no')) return;
    const loc = node.sourceCodeLocation;
    const phrase = (n: any): string => n.nodeName === '#text' ? n.value : (n.childNodes ?? []).map(phrase).join(' ');
    const rich = node.tagName === 'h1' ? richCopy[phrase(node).trim().replace(/\s+/g, ' ')]?.[locale] : undefined;
    if (rich && loc?.startTag && loc?.endTag) {
      edits.push({start:loc.startTag.endOffset, end:loc.endTag.startOffset, text:rich});
      return;
    }
    if (node.nodeName === '#text' && loc) {
      const text = translate(node.value, locale);
      if (text !== node.value) edits.push({start: loc.startOffset, end: loc.endOffset, text: escape(text)});
    }
    for (const attr of attrs) {
      let value = attr.value;
      if (['alt', 'aria-label', 'aria-description', 'aria-roledescription', 'aria-valuetext', 'title', 'placeholder'].includes(attr.name)) value = translate(value, locale);
      if (attr.name === 'href' && value.startsWith('/') && !value.startsWith('//')) {
        const url = new URL(value, 'https://therandomorder.com');
        if (hasLocalizedRoute(url.pathname)) value = localizedPath(url.pathname, locale) + url.search + url.hash;
      }
      const position = loc?.attrs?.[attr.name];
      if (value !== attr.value && position) edits.push({start: position.startOffset, end: position.endOffset, text: `${attr.name}="${escape(value)}"`});
    }
    for (const child of node.childNodes ?? []) walk(child);
  };
  walk(parseFragment(html, {sourceCodeLocationInfo: true}));
  return edits.sort((a,b) => b.start-a.start).reduce((out,e) => out.slice(0,e.start)+e.text+out.slice(e.end), html);
}
