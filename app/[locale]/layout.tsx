import { NextIntlClientProvider } from 'next-intl';
import { getMessages, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';
import { Inter } from 'next/font/google';
import '../globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: { locale: string };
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
    title: {
      default: `${messages.common.name} | ${messages.common.role}`,
      template: `%s | ${messages.common.name}`,
    },
    description: locale === 'tr'
      ? 'Yazılım mühendisliği öğrencisi. Gerçek problemler için backend ağırlıklı çözümler geliştiriyorum.'
      : 'Software engineering student focused on backend-driven solutions for real-world problems.',
    keywords: ['software engineering', 'web development', 'portfolio', 'student', 'backend', 'yazılım mühendisliği'],
    authors: [{ name: 'Yasir Arda Ayvacıoğlu' }],
    creator: 'Yasir Arda Ayvacıoğlu',
    openGraph: {
      type: 'website',
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      url: 'https://yasirayvacioglu.com',
      siteName: 'Yasir Arda Ayvacıoğlu',
      title: `${messages.common.name} | ${messages.common.role}`,
      description: messages.common.tagline,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${messages.common.name} | ${messages.common.role}`,
      description: messages.common.tagline,
    },
    robots: {
      index: true,
      follow: true,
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
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
