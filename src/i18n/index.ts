// i18n utility functions
import * as pt from './pt.ts';
import * as en from './en.ts';

export const translations = {
  pt: pt.default,
  en: en.default,
} as const;

export type Locale = keyof typeof translations;
export type TranslationKeys = typeof translations.pt;

export function getTranslation(locale: Locale): TranslationKeys {
  return translations[locale] || translations.pt;
}

export function getLocaleFromUrl(url: string): Locale {
  const match = url.match(/^\/(pt|en)(\/|$)/);
  if (match) {
    return match[1] as Locale;
  }
  return 'pt';
}

// Export translations object directly for client-side use (Astro will serialize it in script tags)
export const clientTranslations = translations;