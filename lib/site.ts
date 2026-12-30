import { routing } from './routing';

export const SITE_URL = 'https://ardayvcglcom.vercel.app';

/** Varsayılan dil öneksiz yayınlanır: /projects (tr), /en/projects (en). */
export function localizedUrl(locale: string, path = '') {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  return `${SITE_URL}${prefix}${path}`;
}

export function pageAlternates(locale: string, path = '') {
  return {
    canonical: localizedUrl(locale, path),
    languages: {
      tr: localizedUrl('tr', path),
      en: localizedUrl('en', path),
    },
  };
}
