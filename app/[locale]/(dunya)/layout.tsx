import { unstable_setRequestLocale } from 'next-intl/server';
import { WorldShell } from '@/components/world/world-shell';

// Ana sayfa ve /projects bu düzeni paylaşır; 3B sahne burada durduğu için sayfa geçişinde kapanmaz.
export default function WorldLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  return <WorldShell>{children}</WorldShell>;
}
