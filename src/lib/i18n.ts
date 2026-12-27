import { ACTIVE_LOCALES } from './locales.mjs';

/** Every language there is text for. `LOCALES` are the ones that get built. */
export type Locale = 'en' | 'hr' | 'de' | 'es';

export const LOCALES = ACTIVE_LOCALES as Locale[];

export function getStaticLocalePaths() {
  return LOCALES.map((locale) => ({ params: { locale } }));
}

export function assertLocale(locale: string | undefined): Locale {
  if (!locale || !(LOCALES as string[]).includes(locale)) {
    throw new Error(`Invalid locale: ${locale}`);
  }
  return locale as Locale;
}

/** The app, opened in the language of the page that links to it. */
export function appUrl(locale: Locale): string {
  return `https://app.easeful.mateorumac.com/?lang=${locale}`;
}
