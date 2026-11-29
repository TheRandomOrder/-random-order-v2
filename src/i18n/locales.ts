export const defaultLocale = 'en';
export const locales = {
  en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español',
  nl: 'Nederlands', pt: 'Português', it: 'Italiano',
  zh: '简体中文', ja: '日本語', ar: 'العربية',
} as const;
export type Locale = keyof typeof locales;
export const localeCodes = Object.keys(locales) as Locale[];
export const languageTag = (locale: Locale) => locale === 'zh' ? 'zh-Hans' : locale;
export const direction = (locale: Locale) => locale === 'ar' ? 'rtl' : 'ltr';
export function localeFromPath(path: string): Locale {
  const segment = path.split('/')[1];
  return localeCodes.includes(segment as Locale) ? segment as Locale : defaultLocale;
}
export function unlocalize(path: string): string {
  const locale = localeFromPath(path);
  return locale !== 'en' ? path.replace(new RegExp(`^/${locale}(?=/|$)`), '') || '/' : path;
}
export function localizedPath(path: string, locale: Locale): string {
  const bare = unlocalize(path);
  return locale === 'en' ? bare : `/${locale}${bare.startsWith('/') ? bare : '/' + bare}`;
}
