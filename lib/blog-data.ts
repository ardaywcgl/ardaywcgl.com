export interface BlogPost {
  id: string;
  slug: string;
  title: { tr: string; en: string };
  excerpt: { tr: string; en: string };
  date: string;
  readTime: { tr: string; en: string };
  category: { tr: string; en: string };
  content: { tr: string; en: string };
}

const restApiContentTR = `# REST API Tasarımı

RESTful API tasarımını öğrenme sürecim beni çok şey öğretti. Callback'ler ve nested promise'lerle boğuştuktan sonra, sonunda nasıl çalıştığını anladığımı hissediyorum. İşte öğrendiklerim.

## REST Prensipleri

REST (Representational State Transfer) bir mimari stil, bir protokol değil. Bu önemli bir ayrım çünkü REST kurallarına uymak, API'nizin daha tutarlı ve öngörülebilir olmasını sağlar.

RESTful API tasarımının temel prensipleri:
- Resource-based URLs
- HTTP metodlarını doğru kullanma
- Stateless tasarım
- JSON/XML gibi standart formatlar kullanma

## HTTP Metodları

HTTP metodları REST API tasarımında kritik bir role sahip. GET, POST, PUT, DELETE metodlarını doğru kullanmak, API'nin anlaşılabilirliğini artırır.

GET: Veri okuma için kullanılır. Side effect olmamalıdır.
POST: Yeni kayıt oluşturma için kullanılır.
PUT: Mevcut kaydı güncelleme için kullanılır (tam güncelleme).
DELETE: Kayıt silme için kullanılır.

## Yaygın Hatalar

En büyük hatam, endpoint isimlerini tutarsız kullanmaktı. Bazen \`/users\`, bazen \`/get-users\` gibi. Tutarlılık çok önemli.

Başka bir hata: POST ve PUT metodlarını karıştırmak. POST yeni kayıt oluştururken, PUT mevcut kaydı günceller.`;

const restApiContentEN = `# REST API Design

Learning RESTful API design taught me a lot. After wrestling with callbacks and nested promises, I finally feel like I understand how it works. Here's what I learned.

## REST Principles

REST (Representational State Transfer) is an architectural style, not a protocol. This is an important distinction because following REST rules makes your API more consistent and predictable.

Core principles of RESTful API design:
- Resource-based URLs
- Proper use of HTTP methods
- Stateless design
- Using standard formats like JSON/XML

## HTTP Methods

HTTP methods play a critical role in REST API design. Properly using GET, POST, PUT, DELETE methods increases the API's understandability.

GET: Used for reading data. Should have no side effects.
POST: Used for creating new records.
PUT: Used for updating existing records (full update).
DELETE: Used for deleting records.

## Common Mistakes

My biggest mistake was inconsistent endpoint naming. Sometimes \`/users\`, sometimes \`/get-users\`. Consistency is very important.

Another mistake: Confusing POST and PUT methods. POST creates new records while PUT updates existing records.`;

const dbIndexingContentTR = `# Veritabanı İndeksleme

Yavaş sorgular her geliştiricinin baş belası. İlk production veritabanımı optimize ederken saatler harcadıktan sonra, uygun indekslemenin sorgu performansında saniyeler ile milisaniyeler arasındaki fark olduğunu öğrendim.

## İndeks Nedir?

İndeks, veritabanınız için bir katalog gibidir. Her satırı taramak (full table scan) yerine, veritabanı ihtiyacınız olan veriye doğrudan atlayabilir. Bu bir trade-off: indeksler okumaları hızlandırır ama yazmaları biraz yavaşlatır ve yer kaplar.

## Ne Zaman İndekslenir?

Her sütunun indekse ihtiyacı yok. Daha fazla indeks = daha iyi performans diye düşünüyordum, ama bu doğru değil. Şu sütunları indeksle:
- WHERE cümlelerinde sık kullanılanlar
- JOIN'lerde kullanılanlar
- Sık sıralanan veya gruplandırılanlar

Sık değişen, düşük kardinaliteye sahip (az benzersiz değer) veya nadiren sorgulanan sütunları indeksleme.

## Composite İndeksler

Composite indeksler güçlüdür ama sütun sırasını anlamayı gerektirir. Veritabanı, en soldaki sütunlarla eşleşen sorgular için composite indeks kullanabilir. Sırayı yanlış yapmak, indeksin kullanılmaması anlamına gelir.`;

const dbIndexingContentEN = `# Database Indexing

Slow queries are the bane of every developer's existence. After spending hours optimizing my first production database, I learned that proper indexing is often the difference between seconds and milliseconds in query performance.

## What Are Indexes?

An index is like a table of contents for your database. Instead of scanning every row (full table scan), the database can jump directly to the data you need. It's a trade-off: indexes make reads faster but writes slightly slower and take up space.

## When to Index

Not every column needs an index. I used to think more indexes = better performance, but that's not true. Index columns that:
- Appear frequently in WHERE clauses
- Are used for JOINs
- Are frequently sorted or grouped by

Avoid indexing columns that change frequently, have low cardinality (few unique values), or are rarely queried.

## Composite Indexes

Composite indexes are powerful but require understanding column order. The database can use a composite index for queries that match the leftmost columns. Getting the order wrong means the index won't be used.`;

const firstApiContentTR = `# İlk RESTful API Projem: Öğrendiklerim

İlk production-ready API'mi geliştirirken yaşadığım deneyimler, teorik bilginin pratikle nasıl farklılaştığını gösterdi.

## Başlangıç Zorlukları

Projeye başlarken en büyük zorluk, doğru proje yapısını kurmaktı. Controller, service, repository katmanlarını nasıl ayıracağımı belirlemek zaman aldı.

## Hata Yönetimi

Başlangıçta her hatayı try-catch bloklarıyla sarmalamaya çalışıyordum. Sonradan global error handling middleware kullanmanın ne kadar önemli olduğunu anladım. Bu, kod tekrarını azalttı ve hataların tutarlı bir şekilde istemciye dönmesini sağladı.

## Doğrulama (Validation)

Request body doğrulamasını manuel yapmak yerine Joi veya Zod gibi kütüphaneler kullanmanın gerekliliğini öğrendim. Bu, güvenliği artırdı ve kodun okunabilirliğini iyileştirdi.`;

const firstApiContentEN = `# My First RESTful API Project: Lessons Learned

My experience developing my first production-ready API showed me how theoretical knowledge differs from practice.

## Initial Challenges

The biggest challenge when starting the project was setting up the correct project structure. Determining how to separate Controller, service, and repository layers took time.

## Error Handling

Initially, I tried to wrap every error in try-catch blocks. Later, I realized how important it is to use global error handling middleware. This reduced code duplication and ensured consistent error responses to the client.

## Validation

I learned the necessity of using libraries like Joi or Zod instead of manual request body validation. This increased security and improved code readability.`;

const nodejsContentTR = `# Node.js ve Express Öğrenme Yolculuğum

Backend geliştirmeye Node.js ile başlamak, JavaScript bilgimi sunucu tarafına taşımamı sağladı.

## Asenkron Programlama

Node.js'in non-blocking I/O modelini anlamak kritikti. Event loop'un nasıl çalıştığını ve asenkron işlemlerin yönetimi (Promise, async/await) konusundaki hakimiyetim arttı.

## Express Middleware

Express'in middleware yapısı, request-response döngüsünü yönetmek için çok esnek bir yapı sunuyor. Kendi middleware'lerimi yazarak logging, authentication gibi işlemleri modüler hale getirdim.`;

const nodejsContentEN = `# My Journey Learning Node.js and Express

Starting backend development with Node.js allowed me to transfer my JavaScript knowledge to the server side.

## Asynchronous Programming

Understanding Node.js's non-blocking I/O model was critical. My mastery of how the event loop works and managing asynchronous operations (Promise, async/await) increased.

## Express Middleware

Express's middleware structure offers a very flexible structure for managing the request-response cycle. I modularized operations like logging and authentication by writing my own middlewares.`;

const postgresContentTR = `# PostgreSQL Öğrenme Notlarım

İlişkisel veritabanı dünyasına PostgreSQL ile adım attım ve güçlü özelliklerini keşfettim.

## SQL Sorguları

Temel SELECT sorgularından karmaşık JOIN ve subquery yapılarına geçiş yaptım. Veri ilişkilerini (One-to-One, One-to-Many, Many-to-Many) modellemeyi öğrendim.

## Transaction Yönetimi

Veri bütünlüğünü sağlamak için transaction (ACID prensipleri) kullanımının önemini kavradım. Özellikle finansal işlemlerde rollback mekanizmasının hayati olduğunu gördüm.`;

const postgresContentEN = `# My PostgreSQL Learning Notes

I stepped into the relational database world with PostgreSQL and discovered its powerful features.

## SQL Queries

I moved from basic SELECT queries to complex JOIN and subquery structures. I learned to model data relationships (One-to-One, One-to-Many, Many-to-Many).

## Transaction Management

I understood the importance of using transactions (ACID principles) to ensure data integrity. I saw that the rollback mechanism is vital, especially in financial transactions.`;

const gitContentTR = `# Git Workflow İpuçları

Etkili bir versiyon kontrol sistemi kullanımı, takım çalışması ve proje yönetimi için vazgeçilmezdir.

## Anlamlı Commit Mesajları

"Bug fix" veya "Update" gibi belirsiz mesajlar yerine, neyin ve neden değiştiğini açıklayan "fix: resolve login timeout issue" gibi konvansiyonel commit mesajları kullanmaya başladım.

## Branch Stratejileri

Git flow veya feature branch workflow gibi stratejileri uygulayarak, ana dalı (main/master) her zaman production-ready tutmayı öğrendim. Pull request (PR) incelemeleri ile kod kalitesini artırdık.`;

const gitContentEN = `# Git Workflow Tips

Effective use of a version control system is indispensable for teamwork and project management.

## Meaningful Commit Messages

Instead of vague messages like "Bug fix" or "Update", I started using conventional commit messages like "fix: resolve login timeout issue" that explain what changed and why.

## Branch Strategies

By applying strategies like Git flow or feature branch workflow, I learned to keep the main branch (main/master) always production-ready. We improved code quality with Pull Request (PR) reviews.`;

export const posts: BlogPost[] = [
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
    content: {
      tr: restApiContentTR,
      en: restApiContentEN,
    },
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
    content: {
      tr: dbIndexingContentTR,
      en: dbIndexingContentEN,
    },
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
    content: {
      tr: firstApiContentTR,
      en: firstApiContentEN,
    },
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
    content: {
      tr: nodejsContentTR,
      en: nodejsContentEN,
    },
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
    content: {
      tr: postgresContentTR,
      en: postgresContentEN,
    },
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
    content: {
      tr: gitContentTR,
      en: gitContentEN,
    },
  },
];

export const postsBySlug: Record<string, BlogPost> = posts.reduce((acc, post) => {
  acc[post.slug] = post;
  return acc;
}, {} as Record<string, BlogPost>);
