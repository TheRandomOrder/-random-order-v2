/** Only interaction messages are shipped to the browser, not the content dictionaries. */
export function clientText(key: string): string {
  const element = document.getElementById('i18n-runtime');
  if (!element) return key;
  try { return JSON.parse(element.textContent ?? '{}')[key] ?? key; } catch { return key; }
}
