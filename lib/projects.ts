export type Text = { tr: string; en: string };

export interface Project {
  id: string;
  /** Adadaki etikette ve kartta görünen kısa ad */
  shortName: Text;
  name: Text;
  description: Text;
  problem: Text;
  solution: Text;
  outcome: Text;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  category: "Backend" | "Frontend" | "Full Stack" | "AI & ML" | "Desktop & Tools" | "Mobile" | "School" | "Personal";
  featured?: boolean;
  learned?: Text;
}

export const projects: Project[] = [
  {
    id: "budget-tracker",
    shortName: { tr: "BudgetTracker", en: "BudgetTracker" },
    name: {
      tr: "BudgetTracker - Full-Stack Bütçe & Finans Takip Sistemi",
      en: "BudgetTracker - Full-Stack Budget & Financial Management"
    },
    description: {
      tr: "Gelir-gider, çoklu cüzdan ve borç takibi yapılan full-stack web uygulaması. React arayüzü (budget-web) ve Express + Prisma API'sinden (budget-api) oluşur.",
      en: "A full-stack web app for tracking income, expenses, multiple wallets and debts. It consists of a React interface (budget-web) and an Express + Prisma API (budget-api)."
    },
    problem: {
      tr: "Kişisel finans yönetiminde harcamaların ve borçların dağınık tutulması kontrolü zorlaştırıyordu. Güvenli, kategorize edilmiş ve canlı özetler sunan merkezi bir sisteme ihtiyaç vardı.",
      en: "Managing personal income, expenses, and debts across multiple channels was disorganized and prone to errors. A secure, centralized platform with real-time analytics was needed."
    },
    solution: {
      tr: "Node.js ve Express ile RESTful budget-api servisi kuruldu. JWT kimlik doğrulama, cüzdan bakiyesi hesaplamaları ve kategori bazlı analitik harcama takibi eklendi.",
      en: "Built a RESTful budget-api using Node.js and Express. Implemented JWT authentication, dynamic wallet balance calculation, and category-based financial analytics."
    },
    outcome: {
      tr: "Harcamaların özetlendiği, borçların farklı ödeme tutarlarına göre kapanış süresinin ve toplam faizinin simüle edildiği, API testleri GitHub Actions'ta çalışan bir uygulama ortaya çıktı.",
      en: "The app summarises spending and simulates how different monthly payments change a debt's payoff time and total interest. API tests run on GitHub Actions."
    },
    technologies: [
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "Prisma",
      "SQLite",
      "JWT"
    ],
    githubUrl: "https://github.com/ardaywcgl/BudgetTracker",
    category: "Full Stack",
    featured: true,
    learned: {
      tr: "REST API tasarımı, Prisma ile veri modelleme, JWT ile kimlik doğrulama ve sürekli entegrasyon.",
      en: "REST API design, data modelling with Prisma, JWT authentication and continuous integration."
    }
  },
  {
    id: "smart-parking-ml",
    shortName: { tr: "Smart Parking", en: "Smart Parking" },
    name: {
      tr: "Smart Parking - Otopark Doluluk Tahmini",
      en: "Smart Parking - Occupancy Prediction"
    },
    description: {
      tr: "Geçmiş doluluk verilerinden otopark doluluk oranını tahmin eden, Random Forest modeli kullanan Flask tabanlı web uygulaması.",
      en: "A Flask web application that predicts parking occupancy from historical data using a Random Forest model."
    },
    problem: {
      tr: "Bir otoparkın ilerleyen saatlerde ne kadar dolu olacağını önceden bilmek zordur; maç ve konser gibi etkinlikler tahmini daha da güçleştirir.",
      en: "It is hard to know in advance how full a car park will be, and events such as matches and concerts make it harder."
    },
    solution: {
      tr: "Saat, gün ve geçmiş doluluk özellikleriyle bir Random Forest modeli eğitildi. Etkinliklerin etkisi Gauss eğrisiyle eklendi, anlık doluluk farkı üstel sönümlemeyle tahmine yansıtıldı.",
      en: "Trained a Random Forest model on hour, day and past-occupancy features. Event impact is added with a Gaussian curve, and the gap from live occupancy is applied with exponential decay."
    },
    outcome: {
      tr: "Kullanıcı paneli, etkinlik ve doluluk yönetimi ekranı ile tahmin API'si içeren çalışan bir prototip hazırlandı. Veri kaynağı Birmingham şehrinin açık otopark veri setidir.",
      en: "Built a working prototype with a user dashboard, an admin screen for events and occupancy, and a prediction API. It uses the public Birmingham parking dataset."
    },
    technologies: [
      "Python",
      "Flask",
      "scikit-learn",
      "Pandas",
      "Random Forest",
      "HTML5",
      "CSS3"
    ],
    githubUrl: "https://github.com/ardaywcgl/smartparkingmlsystem",
    category: "AI & ML",
    featured: true,
    learned: {
      tr: "Zaman serisinden özellik çıkarma, regresyon modeli eğitme, ortalama mutlak hatayla değerlendirme ve modeli bir web API'sine bağlama.",
      en: "Feature engineering from time series, training a regression model, evaluating it with mean absolute error and serving it through a web API."
    }
  },
  {
    id: "istanbul-transportation-assistant",
    shortName: { tr: "İstanbul Ulaşım Asistanı", en: "Istanbul Transit Assistant" },
    name: {
      tr: "İstanbul Ulaşım Asistanı (ITA)",
      en: "Istanbul Transportation Assistant"
    },
    description: {
      tr: "C#, DevExpress ve MySQL ile geliştirilen masaüstü ulaşım asistanı. Hat ve durak sorgulama, sefer saatleri, iki durak arasında ortak hat bulma ve İstanbulkart cüzdan simülasyonu içerir.",
      en: "A desktop transit assistant built with C#, DevExpress and MySQL. It covers line and stop lookup, timetables, finding direct lines between two stops and an Istanbulkart wallet simulation."
    },
    problem: {
      tr: "İstanbul'un yoğun toplu ulaşım ağında hatlar, aktarmalar ve bakiye takibinin tek ve anlaşılır bir masaüstü arayüzünde toplanması gerekiyordu.",
      en: "Navigating Istanbul's complex public transportation network, timetables, and wallet balance required a unified, robust desktop system."
    },
    solution: {
      tr: "Arayüz DevExpress bileşenleriyle, veri erişimi ADO.NET ile yazıldı. Hat, durak, sefer, kart ve işlem kayıtları MySQL'de tutuldu; kullanıcı parolaları tuzlanıp özetlenerek saklandı.",
      en: "Built the interface with DevExpress controls and data access with ADO.NET. Lines, stops, trips, cards and transactions are stored in MySQL, and user passwords are salted and hashed."
    },
    outcome: {
      tr: "Nesne Tabanlı Programlama dersinin dönem sonu projesi olarak tamamlandı.",
      en: "Completed as the final project of the Object-Oriented Programming course."
    },
    technologies: [
      "C#",
      ".NET Framework",
      "WinForms",
      "DevExpress",
      "MySQL",
      "ADO.NET"
    ],
    githubUrl: "https://github.com/ardaywcgl/istanbultransportationassistant",
    category: "Backend",
    featured: true,
    learned: {
      tr: "DevExpress arayüz bileşenleri, ilişkisel veritabanı tasarımı, SQL sorguları ve nesne tabanlı programlama.",
      en: "DevExpress UI controls, relational database design, SQL queries and object-oriented programming."
    }
  },
  {
    id: "allgaming",
    shortName: { tr: "AllGaming", en: "AllGaming" },
    name: {
      tr: "AllGaming - Oyun Donanımı Fiyat Karşılaştırma",
      en: "AllGaming - Gaming Hardware Price Comparison"
    },
    description: {
      tr: "Oyun donanımları için ürün arama, karşılaştırma ve fiyat geçmişi sunan full-stack web projesi. Geliştirme aşamasında.",
      en: "A full-stack web project for searching and comparing gaming hardware and viewing price history. Work in progress."
    },
    problem: {
      tr: "Aynı oyun donanımının fiyatını farklı mağazalarda takip etmek zaman alıyor.",
      en: "Tracking the price of the same gaming hardware across stores takes time."
    },
    solution: {
      tr: "Next.js arayüzü, FastAPI ve PostgreSQL tabanlı API ile Celery ve Playwright kullanan fiyat toplama servisi ayrı bileşenler olarak yazıldı; hepsi Docker Compose ile çalışacak şekilde yapılandırıldı.",
      en: "Wrote the Next.js interface, a FastAPI and PostgreSQL API, and a price collection service using Celery and Playwright as separate components, configured to run with Docker Compose."
    },
    outcome: {
      tr: "Arama, kategori ve marka sayfaları, ürün karşılaştırma, kural tabanlı sohbet asistanı ve yönetim paneli hazırlandı. Şu an tek fiyat kaynağı için veri toplayıcı bulunuyor.",
      en: "Search, category and brand pages, product comparison, a rule-based chat assistant and an admin panel are in place. There is currently a collector for one price source."
    },
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Docker"
    ],
    githubUrl: "https://github.com/ardaywcgl/allgaming",
    category: "Full Stack",
    featured: true,
    learned: {
      tr: "Next.js ile sunucu tarafında veri çekme, FastAPI ile asenkron API geliştirme ve birden fazla servisi Docker Compose ile yönetme.",
      en: "Server-side data fetching with Next.js, building async APIs with FastAPI and running several services with Docker Compose."
    }
  },
  {
    id: "llm-chatbot",
    shortName: { tr: "LLM Chatbot", en: "LLM Chatbot" },
    name: {
      tr: "LLM Chatbot - Gemini Masaüstü İstemcisi",
      en: "LLM Chatbot - Gemini Desktop Client"
    },
    description: {
      tr: "Google Gemini API'sini kullanan C# Windows Forms sohbet uygulaması. Konuşma geçmişi, sistem rolü seçimi ve sohbeti dışa aktarma içerir.",
      en: "A C# Windows Forms chat app using the Google Gemini API, with conversation history, selectable system roles and chat export."
    },
    problem: {
      tr: "Dil modelleriyle tarayıcı açmadan, farklı rol ve modeller seçerek konuşulabilecek basit bir masaüstü arayüzü gerekiyordu.",
      en: "A simple desktop interface was needed to chat with language models without a browser, choosing different roles and models."
    },
    solution: {
      tr: "Gemini REST API'sine asenkron istek gönderen bir servis sınıfı yazıldı; önceki mesajlar her istekte gönderilerek çok turlu sohbet sağlandı.",
      en: "Wrote a service class that calls the Gemini REST API asynchronously and sends previous messages with each request to support multi-turn chat."
    },
    outcome: {
      tr: "Model ve sistem rolü seçilebilen, çok turlu sohbeti destekleyen bir masaüstü uygulaması tamamlandı.",
      en: "Completed a desktop app with selectable models and system roles that supports multi-turn conversation."
    },
    technologies: [
      "C#",
      ".NET Framework",
      "WinForms",
      "Gemini API",
      "Async/Await"
    ],
    githubUrl: "https://github.com/ardaywcgl/LlmChatbot",
    category: "AI & ML",
    featured: true,
    learned: {
      tr: "REST API entegrasyonu, asenkron istekler, istek iptali ve sistem rolleriyle model davranışını yönlendirme.",
      en: "REST API integration, asynchronous requests, request cancellation and steering model behaviour with system roles."
    }
  },
  {
    id: "opencv-face-recognition",
    shortName: { tr: "FaceVision", en: "FaceVision" },
    name: {
      tr: "FaceVision - Yüz ve Göz Tespiti",
      en: "FaceVision - Face and Eye Detection"
    },
    description: {
      tr: "Kamera görüntüsünde gerçek zamanlı yüz ve göz tespiti yapan, görüntü filtreleri içeren C# masaüstü uygulaması. Kimlik tanıma yapmaz.",
      en: "A C# desktop app that detects faces and eyes in a live camera feed and includes image filters. It does not identify people."
    },
    problem: {
      tr: "Canlı kamera görüntüsünde yüzleri düşük gecikmeyle tespit etmek ve sonucu anlık göstermek gerekiyordu.",
      en: "Faces had to be detected in a live camera feed with low latency and shown immediately."
    },
    solution: {
      tr: "OpenCvSharp ile hazır Haar Cascade modelleri kullanıldı; gözler, tespit edilen yüz bölgesi içinde arandı. Gri tonlama, Canny, bulanıklaştırma ve sepya filtreleri eklendi.",
      en: "Used pre-trained Haar Cascade models through OpenCvSharp and searched for eyes inside detected face regions. Added grayscale, Canny, blur and sepia filters."
    },
    outcome: {
      tr: "FPS, yüz ve göz sayısı gibi bilgileri gösteren, ekran görüntüsü kaydedebilen bir uygulama geliştirildi.",
      en: "Built an app that shows FPS and face and eye counts, and can save snapshots."
    },
    technologies: [
      "C#",
      ".NET 9",
      "OpenCvSharp",
      "Haar Cascades",
      "WinForms"
    ],
    githubUrl: "https://github.com/ardaywcgl/OpenCvYuzTanima",
    category: "AI & ML",
    featured: false,
    learned: {
      tr: "Görüntü işleme filtreleri, kaskad sınıflandırıcılar ve kare başı işlem optimizasyonu.",
      en: "Learned image processing pipelines, cascade classifiers, and frame-rate optimization."
    }
  },
  {
    id: "virus-antivirus",
    shortName: { tr: "Virüs Simülasyonu", en: "Virus Simulation" },
    name: {
      tr: "Virüs ve Antivirüs Simülasyonu",
      en: "Virus and Antivirus Simulation"
    },
    description: {
      tr: "Dosyaları gizleyen zararsız bir virüs simülasyonu ile onları geri getiren antivirüs modülünü gösteren, eğitim amaçlı C# uygulaması.",
      en: "An educational C# app with a harmless virus simulation that hides files and an antivirus module that restores them."
    },
    problem: {
      tr: "Zararlı yazılımların erişilebilirliğe etkisini kalıcı hasar vermeden göstermek gerekiyordu.",
      en: "The effect of malware on availability had to be shown without causing permanent damage."
    },
    solution: {
      tr: "Seçilen klasördeki dosyaların gizli özniteliği değiştirildi; antivirüs modülü gizlenen dosyaları bulup eski hâline döndürdü. Ayrıca basit bir steganografi modülü eklendi.",
      en: "The simulation sets the hidden attribute on files in a chosen folder, and the antivirus module finds and restores them. A simple steganography module is also included."
    },
    outcome: {
      tr: "Dosya öznitelikleri ve veri gizleme kavramlarını uygulamalı gösteren bir eğitim projesi tamamlandı.",
      en: "Completed an educational project demonstrating file attributes and data hiding."
    },
    technologies: [
      "C#",
      ".NET Framework",
      "WinForms",
      "File I/O",
      "Steganography"
    ],
    category: "Backend",
    featured: false,
    learned: {
      tr: "Dosya öznitelikleri, ikili dosya işlemleri ve steganografinin temelleri.",
      en: "File attributes, binary file handling and the basics of steganography."
    }
  },
  {
    id: "ml-math-image-process",
    shortName: { tr: "Nesne Tanıma", en: "Object Recognition" },
    name: {
      tr: "Görüntüden Nesne Tanıma",
      en: "Image Object Recognition"
    },
    description: {
      tr: "Seçilen resimdeki nesneyi hazır eğitilmiş GoogLeNet modeliyle sınıflandıran C# masaüstü uygulaması.",
      en: "A C# desktop app that classifies the object in a chosen image using a pre-trained GoogLeNet model."
    },
    problem: {
      tr: "Hazır bir derin öğrenme modelinin C# masaüstü uygulamasında nasıl kullanılacağını denemek.",
      en: "To try out how a pre-trained deep learning model can be used in a C# desktop app."
    },
    solution: {
      tr: "Emgu CV'nin DNN modülüyle Caffe modeli yüklendi; resim modelin beklediği boyuta getirilip en olası sınıf bulundu.",
      en: "Loaded the Caffe model with Emgu CV's DNN module, resized the image to the expected input and picked the most likely class."
    },
    outcome: {
      tr: "Tahmin edilen nesneyi ve güven oranını resmin üzerine yazan bir uygulama tamamlandı.",
      en: "Completed an app that writes the predicted object and its confidence onto the image."
    },
    technologies: [
      "C#",
      ".NET Framework",
      "WinForms",
      "Emgu CV",
      "GoogLeNet"
    ],
    category: "AI & ML",
    featured: false,
    learned: {
      tr: "Hazır modelle tahmin yapma, görüntüyü modele hazırlama ve Emgu CV kullanımı.",
      en: "Running inference with a pre-trained model, preparing images for it and using Emgu CV."
    }
  },
  {
    id: "chatbot-supported-socket",
    shortName: { tr: "Soket Sohbeti", en: "Socket Chat" },
    name: {
      tr: "Socket Tabanlı Canlı Mesajlaşma & Chatbot",
      en: "Socket-Supported Real-time Chat with Bot"
    },
    description: {
      tr: "TCP soketleri üzerinden birden fazla istemciyi destekleyen, kural tabanlı otomatik cevap botu içeren C# sohbet uygulaması.",
      en: "A C# chat app that supports multiple clients over TCP sockets and includes a rule-based auto-reply bot."
    },
    problem: {
      tr: "Merkezi bir sunucu üzerinde birden fazla eş zamanlı istemci bağlantısını kopmadan yönetmek ve otomatik cevap veren bot mekanizması entegre etmek.",
      en: "Managing concurrent client connections reliably over raw sockets while maintaining synchronized room state and automated reply triggers."
    },
    solution: {
      tr: "Sunucuda her istemci için ayrı bir thread açıldı ve kullanıcı listesi kilitle korundu. Mesajlar odaya yayınlanırken bot, anahtar kelimelere göre cevap verdi.",
      en: "The server runs one thread per client and protects the user list with a lock. Messages are broadcast to the room while the bot replies based on keywords."
    },
    outcome: {
      tr: "Konsol sunucusu ve Windows Forms istemcisinden oluşan çalışan bir sohbet uygulaması tamamlandı.",
      en: "Completed a working chat app with a console server and a Windows Forms client."
    },
    technologies: [
      "C#",
      ".NET",
      "TCP/IP Sockets",
      "Multi-threading",
      "Networking",
      "Chatbot"
    ],
    githubUrl: "https://github.com/ardaywcgl/ChatbotSupportedSocket",
    category: "Backend",
    featured: false,
    learned: {
      tr: "Soket programlama, TCP bağlantı döngüsü ve thread senkronizasyonu.",
      en: "Socket programming, the TCP connection lifecycle and thread synchronisation."
    }
  },
  {
    id: "multiple-translate",
    shortName: { tr: "Çoklu Dil Çeviri", en: "Multi-language Translator" },
    name: {
      tr: "Çoklu Dil Çeviri Uygulaması",
      en: "Multi-Language Translation App"
    },
    description: {
      tr: "GTranslate kütüphanesiyle altı dil arasında çeviri yapan, kaynak dili otomatik algılayan C# masaüstü uygulaması.",
      en: "A C# desktop app that translates between six languages with the GTranslate library and detects the source language automatically."
    },
    problem: {
      tr: "API anahtarı gerektirmeden hızlıca çeviri yapılabilecek basit bir masaüstü aracı gerekiyordu.",
      en: "A simple desktop tool was needed for quick translations without an API key."
    },
    solution: {
      tr: "GTranslate kütüphanesi asenkron olarak çağrıldı; böylece çeviri sürerken arayüz donmadı.",
      en: "Called the GTranslate library asynchronously so the interface stays responsive while translating."
    },
    outcome: {
      tr: "Hedef dili seçip çeviriyi ayrı bir panelde gösteren sade bir uygulama tamamlandı.",
      en: "Completed a simple app that lets the user pick a target language and shows the translation in a separate panel."
    },
    technologies: [
      "C#",
      ".NET",
      "WinForms",
      "GTranslate",
      "Async/Await"
    ],
    category: "Desktop & Tools",
    featured: false,
    learned: {
      tr: "Asenkron programlama, NuGet kütüphanesi kullanma ve arayüz akışı.",
      en: "Asynchronous programming, using a NuGet library and interface flow."
    }
  },
  {
    id: "ardaywcgl-com",
    shortName: { tr: "Kişisel site", en: "Personal site" },
    name: {
      tr: "ardaywcgl.com - Kişisel Portföy & Web Sitesi",
      en: "ardaywcgl.com - Personal Portfolio Website"
    },
    description: {
      tr: "Next.js 14, TypeScript, Tailwind CSS ve next-intl ile geliştirilmiş çok dilli (TR/EN), modern ve ölçeklenebilir kişisel portföy platformu.",
      en: "Modern personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and next-intl. Features bilingual support (TR/EN) and glassmorphism UI."
    },
    problem: {
      tr: "Projeleri, teknik yetkinlikleri ve yazılım felsefesini modern dünya standartlarında, interaktif ve estetik bir arayüzle sergileme gereksinimi.",
      en: "A dynamic showcase was needed to display software projects, technical background, and interactive demos with first-class web performance."
    },
    solution: {
      tr: "App Router mimarisi, Framer Motion animasyonları, glassmorphism, SEO için JSON-LD schema ve dinamik filtreleme yapısı kuruldu.",
      en: "Built using Next.js 14 App Router, Framer Motion transitions, dark/light themes, structured JSON-LD data, and responsive layout designs."
    },
    outcome: {
      tr: "Türkçe ve İngilizce yayınlanan, açık ve koyu tema destekli kişisel portföy sitesi yayına alındı.",
      en: "Launched a personal portfolio site in Turkish and English with light and dark themes."
    },
    technologies: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "i18n",
      "SEO"
    ],
    githubUrl: "https://github.com/ardaywcgl/ardaywcgl.com",
    demoUrl: "https://ardayvcglcom.vercel.app",
    category: "Full Stack",
    featured: true,
    learned: {
      tr: "Next.js 14 App Router, i18n lokalizasyon, sunucu ve istemci bileşen optimizasyonu, modern web estetiği.",
      en: "Advanced Next.js 14 App Router, internationalization, component hydration optimization, and modern UI engineering."
    }
  }
];

