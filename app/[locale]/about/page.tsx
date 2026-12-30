import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageAlternates } from '@/lib/site';
import { GraduationCap, Code, Target, Heart, Lightbulb, Users, Calendar } from 'lucide-react';
import { FadeIn } from '@/components/ui/fade-in';
import { SpotlightCard } from '@/components/ui/spotlight-card';

const timeline = [
  {
    year: "2020",
    title: { tr: "İlk Kod Satırım & Keşif", en: "First Line of Code & Exploration" },
    description: { tr: "Pandemi sırasında Python ve temel programlama mantığını keşfettim. İlk veri işleme scriptlerimi yazarak yazılım tutkusunu yakaladım.", en: "Started exploring Python and core programming principles during the pandemic. Built simple data scripts and fell in love with coding." },
  },
  {
    year: "2021",
    title: { tr: "Web Mimarileri & Algoritmalar", en: "Web Architectures & Algorithms" },
    description: { tr: "HTML, CSS ve JavaScript keşfettim. Algoritmik düşünme yapısını geliştirerek ilk interaktif web projelerimi inşa ettim.", en: "Discovered HTML, CSS, and modern JavaScript. Honed algorithmic problem-solving and built my first interactive web demos." },
  },
  {
    year: "2022",
    title: { tr: "Fırat Üniversitesi Yazılım Mühendisliği", en: "Fırat University Software Engineering" },
    description: { tr: "Fırat Üniversitesi Yazılım Mühendisliği bölümüne başladım. Veri yapıları, nesneye yönelik programlama ve sistem temellerinde akademik derinlik kazandım.", en: "Enrolled in Software Engineering at Fırat University. Gained deep academic foundations in data structures, OOP, and system design." },
  },
  {
    year: "2023",
    title: { tr: "C# / .NET & Backend Sistemleri", en: "C# / .NET & Backend Engineering" },
    description: { tr: "C#, .NET mimarisi, DevExpress kurumsal araçları ve ilişkisel veritabanları (MySQL/PostgreSQL) ile tam teşekküllü masaüstü ve servis projeleri geliştirdim.", en: "Dived deep into C#, .NET ecosystems, DevExpress desktop components, and relational databases (MySQL/PostgreSQL)." },
  },
  {
    year: "2024",
    title: { tr: "Yapay Zeka, Bilgisayarlı Görü & Full Stack", en: "AI, Computer Vision & Full-Stack" },
    description: { tr: "OpenCV ile yüz tespiti, Python makine öğrenimi modelleri (Smart Parking ML) ve Node/Express RESTful servisleri geliştirdim.", en: "Constructed OpenCV face detection apps, machine learning parking prediction models, and Node/Express RESTful APIs." },
  },
  {
    year: "2025 - 2026",
    title: { tr: "Modern Web, LLM & Ölçeklenebilirlik", en: "Modern Web, LLMs & Production Scalability" },
    description: { tr: "Next.js 14, TypeScript, LLM tabanlı chatbotlar ve modern bulut mimarileri üzerine yoğunlaşarak production-ready açık kaynak projeler üretiyorum.", en: "Focusing on Next.js 14, TypeScript, LLM integration, and building battle-tested open-source applications." },
  },
];

const values = [
  {
    icon: Lightbulb,
    title: { tr: "Merak & Derinlemesine Anlama", en: "Curiosity & Deep Understanding" },
    description: { tr: "En iyi mühendislik çözümleri 'nasıl çalışır?' sorusunu sormaktan ve sistemin kalbine inmekten geçer.", en: "The best engineering solutions come from asking 'how does it work under the hood?' and genuinely digging deep." },
  },
  {
    icon: Code,
    title: { tr: "Temiz & Sürdürülebilir Kod", en: "Clean & Maintainable Code" },
    description: { tr: "Kod bir kere yazılır, yüzlerce kez okunur. Net isimlendirmeler, modüler yapı ve sağlam mimari en temel standardımdır.", en: "Code is read far more often than it is written. Clarity, modularity, and strong architectural patterns are non-negotiable." },
  },
  {
    icon: Target,
    title: { tr: "Tutarlılık & Sürekli İlerleme", en: "Consistency & Daily Progress" },
    description: { tr: "Her gün düzenli bir adım atmak, büyük sıçramalardan daha kalıcı ve etkilidir. Disiplinli ve sürekli öğrenmeyi benimserim.", en: "Small, relentless daily steps yield compound results. I prioritize discipline and continuous hands-on practice." },
  },
  {
    icon: Heart,
    title: { tr: "Açık Kaynak & Paylaşım", en: "Open Source & Contribution" },
    description: { tr: "Yazılım dünyasının gelişimi bilgi paylaşımıyla mümkündür. Kodlarımı açık kaynak olarak toplulukla paylaşmaktan mutluluk duyuyorum.", en: "Software advances through shared knowledge. I take pride in contributing transparently to open source." },
  },
  {
    icon: Users,
    title: { tr: "Gerçek Hayat Problemleri", en: "Real-World Impact" },
    description: { tr: "Sadece kod yazmak için değil; insanların hayatını kolaylaştıran, performansı artıran gerçek ürünler üretmeyi hedeflerim.", en: "I build software that genuinely solves bottlenecks, improves workflows, and creates tangible value." },
  },
];

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });
  return {
    title: t('about.title'),
    description: t('about.subtitle'),
    alternates: pageAlternates(locale, '/about'),
  };
}

export default async function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations();
  const isTR = locale === 'tr';

  return (
    <div className="flex flex-col bg-dot-pattern min-h-screen">
      {/* Page Header */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-16 pb-16 border-b border-border/60 dark:border-white/5 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-primary/10 blur-3xl rounded-full pointer-events-none -z-10" />
        <div className="mx-auto max-w-4xl">
          <FadeIn direction="down">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Fırat Üniversitesi • Yazılım Mühendisliği</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4">
              {t('about.title')}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t('about.subtitle')}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Autobiographical Story */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-border/80 dark:border-white/10 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              {t('about.background.title')}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>{t('about.background.content1')}</p>
              <p>{t('about.background.content2')}</p>
              <p>{t('about.background.content3')}</p>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-border/80 dark:border-white/10 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              {t('about.whySoftware.title')}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>{t('about.whySoftware.content1')}</p>
              <p>{t('about.whySoftware.content2')}</p>
              <p>{t('about.whySoftware.content3')}</p>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-border/80 dark:border-white/10 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              {t('about.howILearn.title')}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>{t('about.howILearn.content1')}</p>
              <p>{t('about.howILearn.content2')}</p>
              <p>{t('about.howILearn.content3')}</p>
              <p>{t('about.howILearn.content4')}</p>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-border/80 dark:border-white/10 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              {t('about.goals.title')}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>{t('about.goals.content1')}</p>
              <p>{t('about.goals.content2')}</p>
              <p>{t('about.goals.content3')}</p>
              <p>{t('about.goals.content4')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Timeline */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary/20 dark:bg-zinc-950/40 border-y border-border/60 dark:border-white/5">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-12 text-center">
            {t('timeline.title')}
          </h2>
          <div className="relative pl-6 sm:pl-8 border-l-2 border-primary/30 space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className="relative group">
                {/* Glowing Node Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-md group-hover:scale-125 transition-transform" />

                <div className="glass-panel p-6 rounded-2xl border border-border/80 dark:border-white/10 hover:border-primary/40 transition-colors">
                  <span className="px-2.5 py-0.5 rounded-md bg-primary/10 text-primary font-mono text-xs font-bold inline-block mb-2">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {isTR ? item.title.tr : item.title.en}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {isTR ? item.description.tr : item.description.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Values */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-4 text-center">
            {t('values.title')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-14 text-center max-w-2xl mx-auto">
            {t('values.subtitle')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <SpotlightCard
                  key={index}
                  className="p-6 rounded-2xl border-border/80 dark:border-white/10"
                >
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {isTR ? value.title.tr : value.title.en}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {isTR ? value.description.tr : value.description.en}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

