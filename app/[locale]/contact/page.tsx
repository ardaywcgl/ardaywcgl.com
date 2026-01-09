import { unstable_setRequestLocale } from 'next-intl/server';
import ContactView from './contact-view';

export default function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  return <ContactView />;
}
