import messages from './messages/translations.json';
import { localeFromPath, type Locale } from './locales';
export { localeFromPath } from './locales';
export const normalize = (text: string) => text.trim().replace(/\s+/g, ' ');
const dictionaries = messages as Record<string, Partial<Record<Locale, string>>>;
const caseAliases = new Map(Object.entries(dictionaries).map(([key, values]) => [key.toLowerCase(), values]));
/** English source strings are stable dictionary keys. Never translate identifiers or artwork. */
export function translate(text: string, locale: Locale): string {
  if (locale === 'en') return text;
  const key = normalize(text);
  const exact = (dictionaries[key] ?? caseAliases.get(key.toLowerCase()))?.[locale];
  if (exact !== undefined) return text.replace(text.trim(), exact);
  if (key.startsWith('— ')) return text.replace(text.trim(), `— ${translate(key.slice(2), locale)}`);
  if (key.endsWith(' / placeholder')) {
    const label = translate(key.slice(0, -14), locale);
    return text.replace(text.trim(), `${label} / ${translate('Placeholder', locale)}`);
  }
  const study = key.match(/^(Template study|Template pending|Next template study) for (.+)$/);
  if (study) return (dictionaries['{status} for {name}']?.[locale] ?? '{status} for {name}').replace('{status}', translate(study[1], locale)).replace('{name}', study[2]);
  // Repeated metadata, accessible labels and discipline lists keep proper names intact.
  for (const [prefix, template] of [['View ', 'View {name} project'], ['Show testimonial from ', 'Show testimonial from {name}'], ['Portrait of ', 'Portrait of {name}']] as const) {
    if (key.startsWith(prefix) && (prefix !== 'View ' || key.endsWith(' project'))) {
      const name = key.slice(prefix.length, prefix === 'View ' ? -8 : undefined);
      return (dictionaries[template]?.[locale] ?? template).replace('{name}', name);
    }
  }
  if (key.startsWith('Media placeholder, desktop reference height ')) return (dictionaries['Media placeholder ({height}px)']?.[locale] ?? 'Media placeholder ({height}px)').replace('{height}', key.match(/\d+/)?.[0] ?? '');
  if (/^0[1-4] /.test(key)) return key.slice(0, 3) + translate(key.slice(3), locale);
  for (const separator of [' · ', ' / ', ', ', ' — ']) {
    if (key.includes(separator)) return key.split(separator).map(part => translate(part, locale)).join(separator);
  }
  return text;
}
export const translator = (path: string) => (text: string) => translate(text, localeFromPath(path));
