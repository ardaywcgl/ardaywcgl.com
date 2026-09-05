import { Project } from "@/components/project-card";

export const projects: Project[] = [
  {
    id: "budget-tracker",
    name: {
      tr: "BudgetTracker - Full-Stack Bütçe & Finans Takip Sistemi",
      en: "BudgetTracker - Full-Stack Budget & Financial Management",
    },
    description: {
      tr: "Kullanıcıların gelir-gider takibi, çoklu cüzdan yönetimi ve borç takibi yapabileceği full-stack web uygulaması. Monorepo yapısında budget-api (Backend) ve modern frontend ile geliştirildi.",
      en: "A full-stack financial management web application for income/expense tracking, wallet management, and debt monitoring. Built with a monorepo architecture featuring budget-api backend and responsive frontend.",
    },
    problem: {
      tr: "Kişisel finans yönetiminde harcamaların ve borçların dağınık tutulması kontrolü zorlaştırıyordu. Güvenli, kategorize edilmiş ve canlı özetler sunan merkezi bir sisteme ihtiyaç vardı.",
      en: "Managing personal income, expenses, and debts across multiple channels was disorganized and prone to errors. A secure, centralized platform with real-time analytics was needed.",
    },
    solution: {
      tr: "Node.js ve Express ile RESTful budget-api servisi kuruldu. JWT kimlik doğrulama, cüzdan bakiyesi hesaplamaları ve kategori bazlı analitik harcama takibi eklendi.",
      en: "Built a RESTful budget-api using Node.js and Express. Implemented JWT authentication, dynamic wallet balance calculation, and category-based financial analytics.",
    },
    outcome: {
      tr: "Kullanıcıların harcama alışkanlıklarını grafiklerle görebildiği, borç vadelerini takip edebildiği yüksek performanslı ve modüler bir full-stack çözüm üretildi.",
      en: "Delivered a high-performance modular solution allowing users to analyze spending trends and track debts effectively with sub-150ms API responses.",
    },
    technologies: ["JavaScript", "Node.js", "Express", "REST API", "JWT", "Monorepo"],
    githubUrl: "https://github.com/ardaywcgl/BudgetTracker",
    category: "Full Stack",
    featured: true,
    learned: {
      tr: "Monorepo mimarisi, RESTful API tasarımı, finansal veri modelleme ve güvenli authentication akışları konusunda derin tecrübe edindim.",
      en: "Gained deep experience in monorepo architecture, RESTful API design, financial data modeling, and secure authentication flows.",
    },
  },
  {
    id: "smart-parking-ml",
    name: {
      tr: "Smart Parking ML System - Akıllı Otopark Doluluk Tespiti",
      en: "Smart Parking ML System - Intelligent Occupancy Detection",
    },
    description: {
      tr: "Kamera ve görüntü analitiği ile otoparklardaki boş ve dolu park yerlerini gerçek zamanlı olarak tespit eden Makine Öğrenimi (ML) ve Bilgisayarlı Görü sistemi.",
      en: "A Machine Learning and Computer Vision system that detects vacant and occupied parking slots in real time using video analytics.",
    },
    problem: {
      tr: "Yoğun otoparklarda boş yer aramak zaman kaybına, gereksiz yakıt tüketimine ve park içi trafiğine yol açıyordu.",
      en: "Searching for empty spots in crowded parking lots causes time loss, unnecessary fuel consumption, and traffic congestion.",
    },
    solution: {
      tr: "Görüntü işleme ve sınıflandırma modelleri eğitilerek her park slotundaki araç varlığı anlık analiz edildi; sonuçlar web arayüzünde görselleştirildi.",
      en: "Trained computer vision models to analyze slot occupancy in real time and visualized the live availability on a responsive web dashboard.",
    },
    outcome: {
      tr: "Yüksek doğruluk oranıyla boş park alanlarını anlık tespit eden ve sürücüleri yönlendiren akıllı şehir prototipi başarıyla tamamlandı.",
      en: "Successfully created an intelligent smart-city prototype with high detection accuracy and instantaneous slot status updates.",
    },
    technologies: ["Python", "Machine Learning", "Computer Vision", "OpenCV", "HTML5", "CSS3"],
    githubUrl: "https://github.com/ardaywcgl/smartparkingmlsystem",
    category: "AI & ML",
    featured: true,
    learned: {
      tr: "Görüntü matrisleri, sınıflandırma modelleri, görüntü filtreleri ve model çıktılarının web arayüzüne canlı aktarımı konularını öğrendim.",
      en: "Learned computer vision matrices, classification models, image filtering, and real-time streaming to web interfaces.",
    },
  },
  {
    id: "istanbul-transportation-assistant",
    name: {
      tr: "İstanbul Ulaşım Asistanı (ITA)",
      en: "Istanbul Transportation Assistant",
    },
    description: {
      tr: "DevExpress ve MySQL kullanılarak geliştirilen kapsamlı masaüstü ulaşım sistemi. Hat-durak sorgulama, sefer saatleri, nereden-nereye rota bulma ve İstanbulkart bakiye/cüzdan simülasyonu içerir.",
      en: "Comprehensive desktop transit assistant built with C#, DevExpress, and MySQL. Features route finding, timetable lookups, stop queries, and an Istanbulkart wallet balance simulation.",
    },
    problem: {
      tr: "İstanbul'un yoğun toplu ulaşım ağında hatlar, aktarmalar ve bakiye takibinin tek ve anlaşılır bir masaüstü arayüzünde toplanması gerekiyordu.",
      en: "Navigating Istanbul's complex public transportation network, timetables, and wallet balance required a unified, robust desktop system.",
    },
    solution: {
      tr: "Nesneye Yönelik Programlama (OOP) ve N-Katmanlı mimari prensipleriyle C# ve DevExpress bileşenleri kullanıldı; MySQL veritabanında hat, durak, aktarma ve kart işlem ilişkileri modellendi.",
      en: "Utilized OOP and N-Tier architecture principles with C# and DevExpress. Designed normalized MySQL schemas for lines, stops, schedules, and card transaction history.",
    },
    outcome: {
      tr: "Hızlı sorgulama yapan, rota önerileri sunan ve kart harcama/dolum simülasyonunu hatasız yürüten kurumsal düzeyde bir asistan tamamlandı.",
      en: "Delivered an enterprise-grade desktop tool that calculates optimal routes and manages card wallet transactions reliably.",
    },
    technologies: ["C#", ".NET", "DevExpress", "MySQL", "OOP", "SQL Optimization"],
    githubUrl: "https://github.com/ardaywcgl/istanbultransportationassistant",
    category: "Backend",
    featured: true,
    learned: {
      tr: "DevExpress kurumsal UI bileşenleri, N-katmanlı yazılım mimarisi, SQL ilişkisel tasarımı ve rota algoritmaları üzerinde uzmanlaştım.",
      en: "Mastered DevExpress UI controls, N-tier software architecture, relational database design, and routing algorithms.",
    },
  },
  {
    id: "jarv-s",
    name: {
      tr: "JaRv-s - Yapay Zeka Destekli Sesli Asistan",
      en: "JaRv-s - AI Voice & Task Automation Assistant",
    },
    description: {
      tr: "JavaScript ve Web Speech API mimarisiyle geliştirilen; sesli komutları algılayan, sistem görevlerini otomatize eden ve akıllı yanıtlar sunan kişisel asistan sistemi.",
      en: "A personal automation assistant built with JavaScript and Web Speech API. Recognizes voice commands, automates tasks, and delivers interactive spoken feedback.",
    },
    problem: {
      tr: "Rutin bilgisayar işlemlerini hızlandıracak ve klavye kullanmadan eller serbest işlem yapmayı sağlayacak hafif bir akıllı asistan ihtiyacı vardı.",
      en: "Repetitive daily computer tasks needed a lightweight, hands-free intelligent voice assistant for instant automation.",
    },
    solution: {
      tr: "Web Speech Recognition ve Speech Synthesis API'leri entegre edildi. Doğal komut ayrıştırma mekanizması ile arama, hatırlatıcı ve uygulama çalıştırma özellikleri kodlandı.",
      en: "Integrated Web Speech Recognition and Synthesis APIs. Implemented command parsing algorithms to handle web searches, task automation, and status queries.",
    },
    outcome: {
      tr: "Kullanıcı komutlarını anında sesli ve görsel olarak yanıtlayan, modüler komut mimarisine sahip eğlenceli ve verimli bir asistan geliştirildi.",
      en: "Built a responsive and extensible voice assistant with real-time feedback and modular intent handling.",
    },
    technologies: ["JavaScript", "Web Speech API", "AI Automation", "Event-Driven", "CSS3"],
    githubUrl: "https://github.com/ardaywcgl/JaRv-s",
    category: "AI & ML",
    featured: true,
    learned: {
      tr: "Tarayıcı konuşma tanıma/sentezleme API'leri, intent parsing, asenkron olay döngüsü ve interaktif kullanıcı deneyimi geliştirme.",
      en: "Learned speech synthesis and recognition APIs, natural intent parsing, asynchronous event handling, and conversational UI.",
    },
  },
  {
    id: "allgaming",
    name: {
      tr: "AllGaming - Modern Oyun & Topluluk Platformu",
      en: "AllGaming - Modern Gaming Hub & Discovery Platform",
    },
    description: {
      tr: "Oyuncular için oyun keşfi, filtreleme, platform uyumluluğu ve oyun detaylarını sunan TypeScript tabanlı modern web platformu.",
      en: "A modern gaming discovery and hub platform built with TypeScript, featuring category filtering, detailed game metadata, and interactive game listings.",
    },
    problem: {
      tr: "Oyuncuların farklı platformlardaki oyunları hızla filtreleyip inceleyebileceği sade, estetik ve yüksek performanslı bir hub eksikliği.",
      en: "Gamers needed a sleek, responsive platform to discover, filter, and review games across platforms without clutter.",
    },
    solution: {
      tr: "TypeScript ile tip güvenli bir mimari kuruldu; modern UI bileşenleri, oyun kategorilendirme filtreleri ve dinamik arama özellikleri eklendi.",
      en: "Constructed a type-safe frontend with TypeScript, incorporating dynamic filtering, modern card components, and fluid responsive design.",
    },
    outcome: {
      tr: "Hızlı sayfa yükleme sürelerine sahip, akıcı animasyonlarla zenginleştirilmiş oyuncu odaklı şık bir web platformu tamamlandı.",
      en: "Delivered an ultra-responsive gaming portal with engaging aesthetics and smooth micro-interactions.",
    },
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "REST API"],
    githubUrl: "https://github.com/ardaywcgl/allgaming",
    category: "Full Stack",
    featured: true,
    learned: {
      tr: "TypeScript tip sisteminin pratik kullanımı, responsive kart tasarımları ve modern frontend state yönetimi.",
      en: "Practiced advanced TypeScript typing, responsive design patterns, and modern frontend state management.",
    },
  },
  {
    id: "llm-chatbot",
    name: {
      tr: "LLM Chatbot - Akıllı Dil Modeli İstemcisi",
      en: "LLM Chatbot - Intelligent Language Model Client",
    },
    description: {
      tr: "C# ile geliştirilmiş, Büyük Dil Modelleri (LLM) ile sohbet, prompt konfigürasyonu ve oturum geçmişi yönetimi sunan masaüstü yapay zeka asistanı.",
      en: "A desktop AI assistant built in C# featuring Large Language Model (LLM) integration, prompt configuration, and session history management.",
    },
    problem: {
      tr: "Yapay zeka modelleriyle doğrudan ve yerel ortamda hızlıca iletişim kurabilen, prompt parametrelerini ayarlayabilen özel bir arayüz ihtiyacı vardı.",
      en: "Developers and users needed a dedicated native client to interact directly with LLM endpoints with customizable system prompts and latency metrics.",
    },
    solution: {
      tr: "RESTful HTTP client mimarisi optimize edildi, streaming token yanıtları ve oturum bazlı mesaj kuyruğu yönetimi sağlandı.",
      en: "Implemented an optimized asynchronous HTTP client pipeline in C#, handling token streaming, message serialization, and persistent chat sessions.",
    },
    outcome: {
      tr: "Düşük gecikmeyle yanıt veren, model parametrelerini (temperature, tokens) esnekçe ayarlayabilen fonksiyonel bir masaüstü chatbotu tamamlandı.",
      en: "Completed a reliable desktop AI client capable of real-time multi-turn conversation with configurable model parameters.",
    },
    technologies: ["C#", ".NET", "LLM APIs", "JSON Serialization", "Async/Await"],
    githubUrl: "https://github.com/ardaywcgl/LlmChatbot",
    category: "AI & ML",
    featured: true,
    learned: {
      tr: "LLM API entegrasyonu, streaming veri akışı, prompt mühendisliği ve asenkron ağ istekleri mimarisi.",
      en: "Learned LLM API integration, streaming responses, prompt engineering, and asynchronous C# network architectures.",
    },
  },
  {
    id: "opencv-face-recognition",
    name: {
      tr: "OpenCV Yüz Tanıma & Biyometrik Tespit",
      en: "OpenCV Face Recognition & Biometric Detection",
    },
    description: {
      tr: "C# ve OpenCV kütüphanesiyle geliştirilen; kamera görüntüsünden canlı yüz tespiti, ölçeklendirme ve kişi tanıma gerçekleştiren bilgisayarlı görü projesi.",
      en: "A computer vision application in C# utilizing OpenCV for real-time face detection, preprocessing, and biometric classification from camera feeds.",
    },
    problem: {
      tr: "Canlı video akışında farklı ışık ve açılarda yüzlerin düşük gecikmeyle tespit edilmesi ve doğrulanması gerekiyordu.",
      en: "Detecting and identifying faces in real-time camera streams despite varying lighting and angles with minimal computational overhead.",
    },
    solution: {
      tr: "Haar Cascade sınıflandırıcıları ve görüntü işleme algoritmaları kullanılarak yüz bölgeleri ayrıştırıldı ve eğitilmiş modellerle eşleştirildi.",
      en: "Applied Haar Cascade classifiers and image normalization algorithms to extract facial features and match against known training sets.",
    },
    outcome: {
      tr: "Canlı kamera akışında yüzleri gerçek zamanlı takip eden ve eşleştiren kararlı bir biyometrik prototip geliştirildi.",
      en: "Delivered a stable face detection and tracking application running smoothly on standard webcams.",
    },
    technologies: ["C#", ".NET", "OpenCV", "Haar Cascades", "Computer Vision"],
    githubUrl: "https://github.com/ardaywcgl/OpenCvYuzTanima",
    category: "AI & ML",
    featured: false,
    learned: {
      tr: "Görüntü işleme filtreleri, kaskad sınıflandırıcılar ve kare başı işlem optimizasyonu.",
      en: "Learned image processing pipelines, cascade classifiers, and frame-rate optimization.",
    },
  },
  {
    id: "virus-antivirus",
    name: {
      tr: "Virus & Antivirus Simülasyonu & Güvenlik Analizi",
      en: "Virus & Antivirus Simulation System",
    },
    description: {
      tr: "C# ile geliştirilen, zararlı yazılım davranışlarını ve imza tabanlı (signature-based) antivirüs tespit mekanizmalarını inceleyen siber güvenlik eğitim yazılımı.",
      en: "A cybersecurity simulation tool in C# illustrating malware behaviors and signature-based antivirus detection mechanisms in an isolated environment.",
    },
    problem: {
      tr: "Zararlı yazılımların dosya yapısına etkilerini ve antivirüs motorlarının imza taramalarını uygulamalı olarak test etme gereksinimi.",
      en: "Needed an experimental sandbox to demonstrate file infection signatures and how heuristic scanning identifies anomalous binary sequences.",
    },
    solution: {
      tr: "Güvenli simülasyon modelleri, hash karşılaştırma algoritmaları (MD5/SHA256) ve karantinaya alma mekanizması kodlandı.",
      en: "Programmed controlled payload simulations, cryptographic hash comparison engines, and quarantine workflows.",
    },
    outcome: {
      tr: "Zararlı yazılım tespit mantığını ve antivirüs temizleme döngüsünü somutlaştıran başarılı bir güvenlik projesi oluşturuldu.",
      en: "Produced an educational cybersecurity application clarifying signature-based malware detection.",
    },
    technologies: ["C#", ".NET", "Cryptography", "File System Security", "Hashing"],
    githubUrl: "https://github.com/ardaywcgl/virus-antivirus",
    category: "Backend",
    featured: false,
    learned: {
      tr: "Dosya I/O güvenliği, kriptografik özet fonksiyonları ve imza tarama mantığı.",
      en: "Learned file I/O security patterns, cryptographic hash functions, and signature scanning algorithms.",
    },
  },
  {
    id: "ml-math-image-process",
    name: {
      tr: "ML Math Image Process - Matematiksel Görüntü İşleme",
      en: "ML Math Image Processing Tool",
    },
    description: {
      tr: "Görüntü matrisleri üzerinde konvolüsyon matrisleri, kenar bulma (Sobel/Laplace) ve yapay zeka önişleme adımlarını gerçekleştiren C# yazılımı.",
      en: "A mathematical image processing laboratory in C# executing convolution kernels, edge detection (Sobel/Laplace), and ML feature extraction.",
    },
    problem: {
      tr: "Makine öğrenimi modellerine beslenecek ham görüntülerin gürültülerden arındırılması ve özniteliklerinin çıkarılması ihtiyacı.",
      en: "Raw images required mathematical filtering, edge extraction, and normalization before feeding into machine learning pipelines.",
    },
    solution: {
      tr: "Sobel, Laplacian, Gauss filtreleri ve özel matris dönüşüm algoritmaları doğrudan piksel matematiğiyle uygulandı.",
      en: "Implemented direct pixel matrix arithmetic for Sobel, Gaussian, and Laplacian convolution kernels without external heavy dependencies.",
    },
    outcome: {
      tr: "Görüntüleri analiz eden, kenarları netleştiren ve normalizasyon uygulayan güçlü bir masaüstü analitik aracı ortaya çıktı.",
      en: "Created an efficient desktop utility for experimenting with visual convolution mathematics.",
    },
    technologies: ["C#", ".NET", "Matrix Mathematics", "Image Filters", "Machine Learning Prep"],
    githubUrl: "https://github.com/ardaywcgl/MLmathimageprocess",
    category: "AI & ML",
    featured: false,
    learned: {
      tr: "Konvolüsyon filtreleri, piksel matris dönüşümleri ve makine öğrenimi önişleme adımları.",
      en: "Acquired hands-on experience in convolution filters, 2D matrix transformation, and feature extraction.",
    },
  },
  {
    id: "chatbot-supported-socket",
    name: {
      tr: "Socket Tabanlı Canlı Mesajlaşma & Chatbot",
      en: "Socket-Supported Real-time Chat with Bot",
    },
    description: {
      tr: "C# TCP/IP Socket mimarisiyle çoklu istemcileri (multi-client) yöneten ve sohbet odasına otomatik yanıt veren bir chatbot entegre eden gerçek zamanlı ağ uygulaması.",
      en: "A real-time networking client-server application in C# utilizing TCP/IP sockets for multi-client chat rooms with integrated automated bot responses.",
    },
    problem: {
      tr: "Merkezi bir sunucu üzerinde birden fazla eş zamanlı istemci bağlantısını kopmadan yönetmek ve otomatik cevap veren bot mekanizması entegre etmek.",
      en: "Managing concurrent client connections reliably over raw sockets while maintaining synchronized room state and automated reply triggers.",
    },
    solution: {
      tr: "Multi-threading ve asenkron socket dinleyicisi kuruldu. Gelen mesajlar kuyruğa alınıp kullanıcılara dağıtılırken bot komutları işletildi.",
      en: "Engineered a multi-threaded socket server with non-blocking I/O. Packets are parsed and dispatched with thread-safe queue handling.",
    },
    outcome: {
      tr: "Düşük gecikmeli, kesintisiz veri aktarımı sağlayan kararlı bir istemci-sunucu sohbet platformu oluşturuldu.",
      en: "Successfully deployed a fast, low-latency socket communication system with zero connection drops under concurrent testing.",
    },
    technologies: ["C#", ".NET", "TCP/IP Sockets", "Multi-threading", "Networking", "Chatbot"],
    githubUrl: "https://github.com/ardaywcgl/ChatbotSupportedSocket",
    category: "Backend",
    featured: false,
    learned: {
      tr: "Ağ programlama, TCP bağlantı döngüsü, paket ayrıştırma, multi-threading senkronizasyonu.",
      en: "Learned raw socket programming, TCP lifecycle, packet serialization, and multi-threaded synchronization.",
    },
  },
  {
    id: "multiple-translate",
    name: {
      tr: "Multiple Translate - Çoklu Çeviri Motoru",
      en: "Multiple Translate - Multi-Provider Translation Tool",
    },
    description: {
      tr: "Farklı çeviri API sağlayıcılarını tek bir arayüzde birleştiren, metinleri eş zamanlı karşılaştırmalı çeviren C# masaüstü uygulaması.",
      en: "A C# desktop translation utility consolidating multiple translation providers to compare translated outputs side-by-side in real time.",
    },
    problem: {
      tr: "Tek bir çeviri motoruna bağımlı kalmadan farklı servislerin sonuçlarını tek tuşla karşılaştırma gereksinimi.",
      en: "Translating technical documentation requires comparing multiple translation engine nuances simultaneously.",
    },
    solution: {
      tr: "Modüler servis adaptör yapısı kurularak çeviri istekleri asenkron olarak paralel yollandı ve sonuçlar yan yana sunuldu.",
      en: "Architected an adapter-based API client sending concurrent asynchronous requests and rendering comparisons side-by-side.",
    },
    outcome: {
      tr: "Zaman kazandıran, akıcı ve ergonomik bir çoklu çeviri konsolu tamamlandı.",
      en: "Delivered a lightweight, highly responsive desktop translation companion.",
    },
    technologies: ["C#", ".NET", "Async HTTP", "REST APIs", "JSON"],
    githubUrl: "https://github.com/ardaywcgl/multipletranslate",
    category: "Desktop & Tools",
    featured: false,
    learned: {
      tr: "Asenkron paralel HTTP istekleri, API adapter pattern ve UI thread yönetimi.",
      en: "Gained proficiency in parallel asynchronous HTTP requests, adapter pattern, and UI dispatching.",
    },
  },
  {
    id: "logger-lib",
    name: {
      tr: "Logger - Yüksek Performanslı Loglama Kütüphanesi",
      en: "Logger - High Performance Logging Library",
    },
    description: {
      tr: "C# projelerinde hata, bilgi ve uyarı kayıtlarını farklı hedeflere (Dosya, Konsol, DB) asenkron yazabilen modüler loglama motoru.",
      en: "A high-performance, extensible logging library in C# designed to output formatted diagnostics to files, consoles, and databases asynchronously.",
    },
    problem: {
      tr: "Harici ağır bağımlılıklar olmadan, uygulama performansını etkilemeden thread-safe log kaydı tutabilen bir altyapı ihtiyacı.",
      en: "Needed a zero-dependency, thread-safe logging engine that does not block critical application execution paths.",
    },
    solution: {
      tr: "Log seviyeleri (Info, Warn, Error, Fatal), thread-safe dosya yazımı ve konfigürasyon seçenekleriyle esnek bir yapı kodlandı.",
      en: "Implemented severity levels, thread-safe asynchronous file streams, and customizable output formatting.",
    },
    outcome: {
      tr: "Diğer tüm C# projelerinde güvenle kullanılabilen modüler ve yüksek hızlı bir log altyapısı elde edildi.",
      en: "Produced a battle-tested logging component integrated across multiple internal projects.",
    },
    technologies: ["C#", ".NET", "Logging", "File I/O", "Concurrency", "Design Patterns"],
    githubUrl: "https://github.com/ardaywcgl/Logger",
    category: "Backend",
    featured: false,
    learned: {
      tr: "Thread-safety, Singleton & Factory tasarım desenleri, I/O performans optimizasyonu.",
      en: "Learned thread concurrency patterns, Singleton & Factory design patterns, and asynchronous file buffering.",
    },
  },
  {
    id: "ardaywcgl-com",
    name: {
      tr: "ardaywcgl.com - Kişisel Portföy & Web Sitesi",
      en: "ardaywcgl.com - Personal Portfolio Website",
    },
    description: {
      tr: "Next.js 14, TypeScript, Tailwind CSS ve next-intl ile geliştirilmiş çok dilli (TR/EN), modern ve ölçeklenebilir kişisel portföy platformu.",
      en: "Modern personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and next-intl. Features bilingual support (TR/EN) and glassmorphism UI.",
    },
    problem: {
      tr: "Projeleri, teknik yetkinlikleri ve yazılım felsefesini modern dünya standartlarında, interaktif ve estetik bir arayüzle sergileme gereksinimi.",
      en: "A dynamic showcase was needed to display software projects, technical background, and interactive demos with first-class web performance.",
    },
    solution: {
      tr: "App Router mimarisi, Framer Motion animasyonları, glassmorphism, SEO için JSON-LD schema ve dinamik filtreleme yapısı kuruldu.",
      en: "Built using Next.js 14 App Router, Framer Motion transitions, dark/light themes, structured JSON-LD data, and responsive layout designs.",
    },
    outcome: {
      tr: "Hem masaüstünde hem mobilde yüksek Core Web Vitals performansına sahip şık ve modern bir web developer portföyü hayata geçirildi.",
      en: "Launched an engaging, high-performance portfolio celebrating modern web design and engineering standards.",
    },
    technologies: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "i18n", "SEO"],
    githubUrl: "https://github.com/ardaywcgl/ardaywcgl.com",
    demoUrl: "https://ardaywcgl.com",
    category: "Full Stack",
    featured: true,
    learned: {
      tr: "Next.js 14 App Router, i18n lokalizasyon, sunucu ve istemci bileşen optimizasyonu, modern web estetiği.",
      en: "Advanced Next.js 14 App Router, internationalization, component hydration optimization, and modern UI engineering.",
    },
  },
];

