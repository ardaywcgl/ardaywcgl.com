import { unstable_setRequestLocale } from 'next-intl/server';
import { AboutSheet } from '@/components/world/about-sheet';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/contact';
import { SITE_URL, pageAlternates } from '@/lib/site';

type Props = { params: { locale: string } };

export function generateMetadata({ params: { locale } }: Props) {
  return { alternates: pageAlternates(locale) };
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yasir Arda Ayvacıoğlu',
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  sameAs: [GITHUB_URL, LINKEDIN_URL],
  email: `mailto:${EMAIL}`,
  jobTitle: 'Software Engineering Student',
};

export default function AboutPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <AboutSheet />
    </>
  );
}
