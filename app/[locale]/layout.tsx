import { NextIntlClientProvider } from 'next-intl';
import { getMessages, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';
import { Inter } from 'next/font/google';
import '../globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({ params: { locale } }: Props) {
  const messages = await getMessages({ locale }) as {
    common: {
      name: string;
      role: string;
      tagline: string;
    };
  };

  return {
    metadataBase: new URL('https://yasirayvacioglu.com'),
    title: {
      default: `${messages.common.name} | ${messages.common.role}`,
      template: `%s | ${messages.common.name}`,
    },
    description: locale === 'tr'
      ? 'Yazılım mühendisliği öğrencisi. Gerçek problemler için backend ağırlıklı çözümler geliştiriyorum.'
      : 'Software engineering student focused on backend-driven solutions for real-world problems.',
    keywords: ['software engineering', 'web development', 'portfolio', 'student', 'backend', 'yazılım mühendisliği', 'Node.js', 'React', 'Next.js', 'TypeScript'],
    authors: [{ name: 'Yasir Arda Ayvacıoğlu' }],
    creator: 'Yasir Arda Ayvacıoğlu',
    openGraph: {
      type: 'website',
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      url: 'https://yasirayvacioglu.com',
      siteName: 'Yasir Arda Ayvacıoğlu',
      title: `${messages.common.name} | ${messages.common.role}`,
      description: messages.common.tagline,
      images: [
        {
          url: '/og-image.jpg', // Make sure this exists or generate one
          width: 1200,
          height: 630,
          alt: messages.common.name,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${messages.common.name} | ${messages.common.role}`,
      description: messages.common.tagline,
      images: ['/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `https://yasirayvacioglu.com/${locale}`,
      languages: {
        'en': 'https://yasirayvacioglu.com/en',
        'tr': 'https://yasirayvacioglu.com/tr',
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: Props) {
  unstable_setRequestLocale(locale);
  if (!locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1 pt-16 sm:pt-20">{children}</main>
              <Footer />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
