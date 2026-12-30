import type { Metadata } from 'next';
import { Overpass } from 'next/font/google';
import './globals.css';

const overpass = Overpass({ subsets: ['latin', 'latin-ext'], display: 'swap' });

export const metadata: Metadata = { title: '404 | Yasir Arda Ayvacıoğlu' };

/** Dili bilinmeyen adreslerde de açıldığı için iki dilde yazılır. */
export default function NotFound() {
  const link = 'font-extrabold underline decoration-erguvan decoration-2 underline-offset-4 hover:text-erguvan';
  return (
    <html lang="tr">
      <body className={overpass.className}>
        <main className="mx-auto max-w-[65ch] px-5 py-24 text-lg leading-relaxed">
          <h1 className="text-5xl font-black leading-none tracking-tight">Bu sayfa yok</h1>
          <p className="mt-5">Adres yanlış yazılmış ya da sayfa taşınmış olabilir.</p>
          <p className="mt-2"><a href="/" className={link}>Ana sayfaya git</a></p>
          <div lang="en" className="mt-12 border-t border-line pt-8">
            <h2 className="text-2xl font-black tracking-tight">This page doesn&apos;t exist</h2>
            <p className="mt-2">The address may be mistyped, or the page may have moved.</p>
            <p className="mt-2"><a href="/en" className={link}>Go to the home page</a></p>
          </div>
        </main>
      </body>
    </html>
  );
}
