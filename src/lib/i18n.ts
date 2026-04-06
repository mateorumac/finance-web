export const LOCALES = ['en', 'hr', 'de', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

export function getStaticLocalePaths() {
  return LOCALES.map((locale) => ({ params: { locale } }));
}

export function assertLocale(locale: string | undefined): Locale {
  if (!locale || !(LOCALES as readonly string[]).includes(locale)) {
    throw new Error(`Invalid locale: ${locale}`);
  }
  return locale as Locale;
}
