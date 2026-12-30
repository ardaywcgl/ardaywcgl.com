import { unstable_setRequestLocale } from 'next-intl/server';
import { SiteHeader } from '@/components/site-header';

interface Props {
  children: React.ReactNode;
  params: { locale: string };
}

export default function SiteLayout({ children, params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  return (
    <div className="mx-auto max-w-[65ch] px-5 pb-24 pt-5 text-lg leading-relaxed">
      <SiteHeader />
      <main>{children}</main>
    </div>
  );
}
