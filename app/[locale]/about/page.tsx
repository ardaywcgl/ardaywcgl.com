import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { GraduationCap, Code, Target, Heart, Lightbulb, Users } from 'lucide-react';

const timeline = [
  {
    year: "2020",
    title: { tr: "İlk Kod Satırım", en: "First Line of Code" },
    description: { tr: "Pandemi sırasında Python öğrenmeye başladım. İlk web scraper'ımı yaptım ve bağımlı oldum.", en: "Started learning Python during the pandemic. Built my first web scraper and was hooked." },
  },
  {
    year: "2021",
    title: { tr: "Web Geliştirme Yolculuğu", en: "Web Development Journey" },
    description: { tr: "HTML, CSS ve JavaScript keşfettim. İlk portfolio web sitemi ve birkaç küçük proje oluşturdum.", en: "Discovered HTML, CSS, and JavaScript. Created my first portfolio website and several small projects." },
  },
  {
    year: "2022",
    title: { tr: "Üniversite Başlangıcı", en: "University Begins" },
    description: { tr: "Yazılım Mühendisliği bölümüme başladım. Veri yapıları, algoritmalar ve sistem programlama öğrendim.", en: "Started my Software Engineering degree. Learned data structures, algorithms, and systems programming." },
  },
  {
    year: "2023",
    title: { tr: "Backend Derinleşmesi", en: "Backend Deep Dive" },
    description: { tr: "Node.js, Express ve veritabanları konusuna daldım. Authentication içeren ilk backend API'mi geliştirdim.", en: "Dove deep into Node.js, Express, and databases. Built my first backend API with authentication." },
  },
  {
    year: "2024",
    title: { tr: "API Tasarımı ve Optimizasyon", en: "API Design & Optimization" },
    description: { tr: "RESTful API tasarımı, veritabanı optimizasyonu ve sistem mimarisi üzerine projeler geliştirdim.", en: "Developed projects on RESTful API design, database optimization, and system architecture." },
  },
  {
    year: "2025",
    title: { tr: "Sürekli Gelişim", en: "Continuous Growth" },
    description: { tr: "Sistem tasarımı, gelişmiş algoritmalar ve production-ready uygulamalar geliştirmeye odaklanıyorum.", en: "Focusing on system design, advanced algorithms, and building production-ready applications." },
  },
];

const values = [
  {
    icon: Lightbulb,
    title: { tr: "Merak Önce", en: "Curiosity First" },
    description: { tr: "En iyi çözümlerin doğru soruları sormaktan ve gerçekten şeylerin nasıl çalıştığını merak etmekten geldiğine inanıyorum.", en: "I believe the best solutions come from asking the right questions and being genuinely curious about how things work." },
  },
  {
    icon: Code,
    title: { tr: "Temiz Kod", en: "Clean Code" },
    description: { tr: "Başkalarının okuyabileceği ve sürdürebileceği kod yazmak, kodun çalışması kadar önemlidir. Netlik ve basitliği önceliklendiriyorum.", en: "Writing code that others can read and maintain is as important as making it work. I prioritize clarity and simplicity." },
  },
  {
    icon: Target,
    title: { tr: "Tutarlılık", en: "Consistency" },
    description: { tr: "Her gün biraz ilerleme, haftalarca çalışmadan sonra büyük bir hamle yapmaktan daha değerli. Disiplinli ve tutarlı bir yaklaşımı tercih ediyorum.", en: "Making a little progress every day is more valuable than making a big move after weeks of work. I prefer a disciplined and consistent approach." },
  },
  {
    icon: Heart,
    title: { tr: "Sürekli Öğrenme", en: "Continuous Learning" },
    description: { tr: "Bu alan hızla değişiyor ve yeni teknolojiler ve yaklaşımlar öğrenmeye kararlıyım.", en: "The field changes fast, and I'm committed to learning new technologies and approaches." },
  },
  {
    icon: Users,
    title: { tr: "Otantik İş", en: "Authentic Work" },
    description: { tr: "Gerçek problemleri çözen veya anlamlı deneyimler yaratan projeler üzerinde çalışmak istiyorum.", en: "I want to work on projects that matter, whether that's solving real problems or creating meaningful experiences." },
  },
];

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });
  return {
    title: t('about.title'),
    description: t('about.subtitle'),
  };
}

export default async function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations();
  const isTR = locale === 'tr';

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            {t('about.title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      {/* Autobiographical Story */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-3xl space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {t('about.background.title')}
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>{t('about.background.content1')}</p>
              <p>{t('about.background.content2')}</p>
              <p>{t('about.background.content3')}</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {t('about.whySoftware.title')}
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>{t('about.whySoftware.content1')}</p>
              <p>{t('about.whySoftware.content2')}</p>
              <p>{t('about.whySoftware.content3')}</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {t('about.howILearn.title')}
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>{t('about.howILearn.content1')}</p>
              <p>{t('about.howILearn.content2')}</p>
              <p>{t('about.howILearn.content3')}</p>
              <p>{t('about.howILearn.content4')}</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {t('about.goals.title')}
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>{t('about.goals.content1')}</p>
              <p>{t('about.goals.content2')}</p>
              <p>{t('about.goals.content3')}</p>
              <p>{t('about.goals.content4')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-12">
            {t('timeline.title')}
          </h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700"></div>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-start">
                  <div className="absolute left-3 w-2 h-2 rounded-full bg-gray-900 dark:bg-gray-100 mt-2"></div>
                  <div className="ml-12">
                    <div className="flex items-baseline gap-4 mb-2">
                      <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">{item.year}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      {isTR ? item.title.tr : item.title.en}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {isTR ? item.description.tr : item.description.en}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Personal Values */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4 text-center">
            {t('values.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 text-center max-w-2xl mx-auto">
            {t('values.subtitle')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:shadow-lg transition-shadow"
                >
                  <Icon className="h-8 w-8 text-gray-900 dark:text-gray-100 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
                    {isTR ? value.title.tr : value.title.en}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {isTR ? value.description.tr : value.description.en}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
