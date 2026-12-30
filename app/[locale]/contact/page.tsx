import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageAlternates } from '@/lib/site';
import ContactView from './contact-view';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });

  return {
    title: t('common.contact'),
    description: t('contact.subtitle'),
    alternates: pageAlternates(locale, '/contact'),
  };
}

export default function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  return <ContactView />;
}
