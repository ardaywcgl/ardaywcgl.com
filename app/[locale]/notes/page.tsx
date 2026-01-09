import { useTranslations, useLocale } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

// Mock blog posts data - in a real app, these would be loaded from markdown files
const posts = [
  {
    id: "1",
    slug: "rest-api-tasarimi",
    title: {
      tr: "REST API Tasarımı: Temel Prensipler ve En İyi Uygulamalar",
      en: "REST API Design: Core Principles and Best Practices",
    },
    excerpt: {
      tr: "RESTful API tasarımını öğrenme sürecim. Temel prensipleri, HTTP metodlarını ve iyi API tasarımı için önemli noktaları öğrendiklerim.",
      en: "My journey learning RESTful API design. What I learned about core principles, HTTP methods, and important points for good API design.",
    },
    date: "2024-12-15",
    readTime: { tr: "8 dk", en: "8 min" },
    category: { tr: "Backend", en: "Backend" },
  },
  {
    id: "2",
    slug: "veritabani-indeksleme",
    title: {
      tr: "Veritabanı İndeksleme: Ne Zaman ve Nasıl Optimize Edilir",
      en: "Database Indexing: When and How to Optimize",
    },
    excerpt: {
      tr: "Veritabanı sorguları neden bazen yavaş çalışır ve uygun indeksleme performansı nasıl dramatik şekilde iyileştirebilir. Gerçek projelerden pratik örnekler.",
      en: "Why database queries sometimes run slow and how proper indexing can dramatically improve performance. Practical examples from real projects.",
    },
    date: "2024-12-10",
    readTime: { tr: "12 dk", en: "12 min" },
    category: { tr: "Backend", en: "Backend" },
  },
  {
    id: "3",
    slug: "ilk-api-projesi",
    title: {
      tr: "İlk RESTful API Projem: Öğrendiklerim",
      en: "My First RESTful API Project: Lessons Learned",
    },
    excerpt: {
      tr: "İlk production-ready API'mi geliştirme sürecindeki düşünceler. Yaptığım hatalar, öğrendiklerim ve şimdi nasıl farklı yapardım.",
      en: "Reflections on building my first production-ready API. The mistakes I made, what I learned, and how I'd do it differently now.",
    },
    date: "2024-11-28",
    readTime: { tr: "10 dk", en: "10 min" },
    category: { tr: "Backend", en: "Backend" },
  },
  {
    id: "4",
    slug: "nodejs-express-ogrenme",
    title: {
      tr: "Node.js ve Express Öğrenme Yolculuğum",
      en: "My Journey Learning Node.js and Express",
    },
    excerpt: {
      tr: "Node.js ve Express ile backend geliştirmeyi öğrenirken karşılaştığım zorluklar ve çözümler. Pratik projelerle öğrendiklerim.",
      en: "Challenges and solutions I encountered while learning backend development with Node.js and Express. What I learned through practical projects.",
    },
    date: "2024-11-20",
    readTime: { tr: "6 dk", en: "6 min" },
    category: { tr: "Backend", en: "Backend" },
  },
  {
    id: "5",
    slug: "postgresql-ogrenme",
    title: {
      tr: "PostgreSQL Öğrenme Notlarım",
      en: "My PostgreSQL Learning Notes",
    },
    excerpt: {
      tr: "PostgreSQL'i öğrenirken tuttuğum notlar. Temel sorgular, ilişkiler ve optimizasyon konularında öğrendiklerim.",
      en: "Notes I kept while learning PostgreSQL. What I learned about basic queries, relationships, and optimization.",
    },
    date: "2024-11-10",
    readTime: { tr: "5 dk", en: "5 min" },
    category: { tr: "Database", en: "Database" },
  },
  {
    id: "6",
    slug: "git-workflow-ipuclari",
    title: {
      tr: "Git Workflow İpuçları: Çalışma Şeklimi Değiştiren Alışkanlıklar",
      en: "Git Workflow Tips That Changed How I Work",
    },
    excerpt: {
      tr: "Küçük Git alışkanlıkları büyük fark yarattı: daha iyi commit mesajları, branch stratejileri ve işbirlikçi geliştirmede yaygın tuzaklardan kaçınma.",
      en: "Small Git habits that made a big difference: better commit messages, branch strategies, and avoiding common pitfalls in collaborative development.",
    },
    date: "2024-10-25",
    readTime: { tr: "7 dk", en: "7 min" },
    category: { tr: "Tools", en: "Tools" },
  },
];

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });

  return {
    title: t('notes.title'),
    description: t('notes.subtitle'),
  };
}

export default async function NotesPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations();
  const isTR = locale === 'tr';

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {t('notes.title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {t('notes.subtitle')}
          </p>
        </div>
      </section>

      {/* Posts List */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group border-b border-gray-200 dark:border-gray-800 pb-8 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {isTR ? post.category.tr : post.category.en}
                  </span>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{isTR ? post.readTime.tr : post.readTime.en} {t('notes.readTime')}</span>
                    </div>
                  </div>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <Link href={`/${locale}/notes/${post.slug}`}>
                    {isTR ? post.title.tr : post.title.en}
                  </Link>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {isTR ? post.excerpt.tr : post.excerpt.en}
                </p>
                <Link
                  href={`/${locale}/notes/${post.slug}`}
                  className="inline-flex items-center text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  {t('common.readMore')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
