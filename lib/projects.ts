import { Project } from "@/components/project-card";

export const projects: Project[] = [
  {
    id: "1",
    name: {
      tr: "Görev Yönetim API",
      en: "Task Management API",
    },
    description: {
      tr: "Node.js ve PostgreSQL ile geliştirilmiş RESTful görev yönetim API'si. JWT kimlik doğrulama, rol tabanlı erişim kontrolü ve gerçek zamanlı bildirimler içerir.",
      en: "A RESTful task management API built with Node.js and PostgreSQL. Implements JWT authentication, role-based access control, and real-time notifications.",
    },
    problem: {
      tr: "Takım görevleri ve deadline'ları merkezi bir sistem olmadan kaotik hale gelmişti. İzin yönetimi ve gerçek zamanlı güncellemeleri işleyebilecek bir çözüme ihtiyaç vardı.",
      en: "Managing team tasks and deadlines became chaotic without a centralized system that could handle permissions and real-time updates.",
    },
    solution: {
      tr: "Kimlik doğrulama, rol yönetimi ve canlı güncellemeler için WebSocket entegrasyonu ile ölçeklenebilir bir API geliştirdim. Güvenilir veri kalıcılığı için PostgreSQL, önbellekleme için Redis kullandım.",
      en: "Built a scalable API with proper authentication, role management, and WebSocket integration for live updates. Used PostgreSQL for reliable data persistence and Redis for caching.",
    },
    outcome: {
      tr: "Görev koordinasyon süresini %60 azalttım ve takım verimliliğini artırdım. API şu anda günde 10.000+ isteği 200ms altında yanıt süreleriyle işliyor.",
      en: "Reduced task coordination time by 60% and improved team productivity. The API now handles 10,000+ requests per day with sub-200ms response times.",
    },
    technologies: ["Node.js", "Express", "PostgreSQL", "Redis", "WebSocket", "JWT"],
    githubUrl: "https://github.com/yasirayvacioglu/task-management-api",
    category: "Backend",
    featured: true,
    learned: {
      tr: "RESTful API tasarımı, JWT authentication implementasyonu, WebSocket kullanımı ve veritabanı optimizasyonu hakkında çok şey öğrendim. Ölçeklenebilirlik ve performans optimizasyonu konularında pratik deneyim kazandım.",
      en: "Learned a lot about RESTful API design, JWT authentication implementation, WebSocket usage, and database optimization. Gained practical experience in scalability and performance optimization.",
    },
  },
  {
    id: "2",
    name: {
      tr: "E-Ticaret Backend API",
      en: "E-Commerce Backend API",
    },
    description: {
      tr: "Ürün yönetimi, sepet işlemleri ve sipariş takibi için tam özellikli backend API. Java Spring Boot ve MySQL ile geliştirildi.",
      en: "Full-featured backend API for product management, cart operations, and order tracking. Built with Java Spring Boot and MySQL.",
    },
    problem: {
      tr: "Kurs projesi için bir e-ticaret backend'i gerekiyordu. Ürün yönetimi, kullanıcı hesapları ve sipariş işlemlerini yönetecek güvenli ve ölçeklenebilir bir sistem tasarlamak istedim.",
      en: "Needed an e-commerce backend for a course project. Wanted to design a secure and scalable system that could handle product management, user accounts, and order processing.",
    },
    solution: {
      tr: "Spring Boot kullanarak RESTful API geliştirdim. JWT tabanlı kimlik doğrulama, ürün kataloğu yönetimi, sepet API'si ve sipariş işleme sistemi implementasyonu yaptım. Veritabanı ilişkilerini doğru tasarlayarak veri bütünlüğünü sağladım.",
      en: "Developed a RESTful API using Spring Boot. Implemented JWT-based authentication, product catalog management, cart API, and order processing system. Ensured data integrity by properly designing database relationships.",
    },
    outcome: {
      tr: "Güvenli ve işlevsel bir backend API oluşturdum. Proje sırasında Spring Boot framework'ünü derinlemesine öğrendim ve veritabanı tasarımı konusunda deneyim kazandım.",
      en: "Created a secure and functional backend API. Deeply learned the Spring Boot framework during the project and gained experience in database design.",
    },
    technologies: ["Java", "Spring Boot", "MySQL", "JWT", "REST"],
    githubUrl: "https://github.com/yasirayvacioglu/ecommerce-backend",
    category: "Backend",
    featured: true,
    learned: {
      tr: "Spring Boot framework'ünün temellerini ve ileri seviye özelliklerini öğrendim. Veritabanı ilişkileri, transaction yönetimi ve API güvenliği konularında deneyim kazandım.",
      en: "Learned the fundamentals and advanced features of Spring Boot framework. Gained experience in database relationships, transaction management, and API security.",
    },
  },
  {
    id: "3",
    name: {
      tr: "Öğrenci Bilgi Sistemi API",
      en: "Student Information System API",
    },
    description: {
      tr: "Üniversite öğrencileri için ders kayıt, not takibi ve akademik bilgileri yöneten backend API. Node.js, Express ve PostgreSQL ile geliştirildi.",
      en: "Backend API for managing course registration, grade tracking, and academic information for university students. Built with Node.js, Express, and PostgreSQL.",
    },
    problem: {
      tr: "Okul projesi için bir öğrenci bilgi sistemi backend'i gerekiyordu. Karmaşık veritabanı ilişkileri ve business logic'i yönetebilecek bir sistem tasarlamak istedim.",
      en: "Needed a student information system backend for a school project. Wanted to design a system that could handle complex database relationships and business logic.",
    },
    solution: {
      tr: "Express.js ile RESTful API geliştirdim. Öğrenci, ders, not ve kayıt verilerini yönetmek için normalize edilmiş veritabanı şeması tasarladım. Role-based access control implementasyonu yaptım.",
      en: "Developed a RESTful API with Express.js. Designed a normalized database schema to manage student, course, grade, and registration data. Implemented role-based access control.",
    },
    outcome: {
      tr: "Fonksiyonel bir backend API tamamladım ve veritabanı tasarımı ile API endpoint'leri arasındaki ilişkiyi anladım. Proje sırasında PostgreSQL sorgu optimizasyonu konusunda deneyim kazandım.",
      en: "Completed a functional backend API and understood the relationship between database design and API endpoints. Gained experience in PostgreSQL query optimization during the project.",
    },
    technologies: ["Node.js", "Express", "PostgreSQL", "REST"],
    githubUrl: "https://github.com/yasirayvacioglu/student-info-api",
    category: "School",
    featured: true,
    learned: {
      tr: "Veritabanı normalizasyonu, REST API tasarımı ve role-based access control konularını öğrendim. PostgreSQL ile çalışma deneyimi kazandım.",
      en: "Learned about database normalization, REST API design, and role-based access control. Gained experience working with PostgreSQL.",
    },
  },
  {
    id: "4",
    name: {
      tr: "REST API Öğrenme Projesi",
      en: "REST API Learning Project",
    },
    description: {
      tr: "RESTful API tasarımını öğrenmek için basit bir blog backend'i. CRUD operasyonları, authentication ve error handling içerir.",
      en: "Simple blog backend to learn RESTful API design. Includes CRUD operations, authentication, and error handling.",
    },
    problem: {
      tr: "Backend geliştirmeye yeni başlıyordum ve RESTful API tasarımını anlamak istiyordum. Pratik yapmak için basit ama tam özellikli bir proje gerekiyordu.",
      en: "Was new to backend development and wanted to understand RESTful API design. Needed a simple but full-featured project to practice.",
    },
    solution: {
      tr: "Node.js ve Express kullanarak basit bir blog API'si geliştirdim. Post CRUD operasyonları, kullanıcı authentication ve hata yönetimi implementasyonu yaptım. RESTful prensiplere uygun endpoint tasarımı yaptım.",
      en: "Developed a simple blog API using Node.js and Express. Implemented post CRUD operations, user authentication, and error handling. Designed endpoints following RESTful principles.",
    },
    outcome: {
      tr: "RESTful API tasarımının temellerini öğrendim ve backend geliştirme sürecini anladım. Bu proje, daha karmaşık projeler için temel oluşturdu.",
      en: "Learned the fundamentals of RESTful API design and understood the backend development process. This project laid the foundation for more complex projects.",
    },
    technologies: ["Node.js", "Express", "PostgreSQL", "JWT"],
    githubUrl: "https://github.com/yasirayvacioglu/rest-api-learning",
    category: "Personal",
    featured: false,
    learned: {
      tr: "RESTful API tasarım prensipleri, HTTP metodları, status kodları ve error handling konularını öğrendim. Express.js framework'ünü kullanma deneyimi kazandım.",
      en: "Learned about RESTful API design principles, HTTP methods, status codes, and error handling. Gained experience using the Express.js framework.",
    },
  },
  {
    id: "5",
    name: {
      tr: "Full Stack Todo Uygulaması",
      en: "Full Stack Todo Application",
    },
    description: {
      tr: "React frontend ve Node.js backend ile geliştirilmiş tam stack todo uygulaması. Kullanıcı hesapları, görev yönetimi ve gerçek zamanlı senkronizasyon içerir.",
      en: "Full stack todo application built with React frontend and Node.js backend. Includes user accounts, task management, and real-time synchronization.",
    },
    problem: {
      tr: "Frontend ve backend'i birlikte çalıştırmayı öğrenmek istiyordum. Basit ama gerçekçi bir full stack proje yapmak istedim.",
      en: "Wanted to learn how to make frontend and backend work together. Wanted to build a simple but realistic full stack project.",
    },
    solution: {
      tr: "React ile frontend, Express ile backend API geliştirdim. CORS ayarları, API entegrasyonu ve state yönetimi konularını uyguladım. JWT authentication ile güvenli kullanıcı yönetimi ekledim.",
      en: "Developed frontend with React and backend API with Express. Applied CORS settings, API integration, and state management. Added secure user management with JWT authentication.",
    },
    outcome: {
      tr: "Full stack uygulama geliştirme sürecini öğrendim. Frontend-backend iletişimi, API entegrasyonu ve authentication flow'larını anladım.",
      en: "Learned the full stack application development process. Understood frontend-backend communication, API integration, and authentication flows.",
    },
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
    githubUrl: "https://github.com/yasirayvacioglu/fullstack-todo",
    category: "Full Stack",
    featured: true,
    learned: {
      tr: "Frontend ve backend entegrasyonu, CORS yapılandırması, JWT token yönetimi ve full stack development workflow'unu öğrendim.",
      en: "Learned frontend and backend integration, CORS configuration, JWT token management, and full stack development workflow.",
    },
  },
  {
    id: "6",
    name: {
      tr: "Veritabanı Tasarım Projesi",
      en: "Database Design Project",
    },
    description: {
      tr: "Üniversite veritabanı yönetimi dersi için kapsamlı veritabanı tasarımı. Normalizasyon, ilişkiler ve sorgu optimizasyonu içerir.",
      en: "Comprehensive database design for university database management course. Includes normalization, relationships, and query optimization.",
    },
    problem: {
      tr: "Veritabanı tasarımı ve normalizasyon konularını pratik yapmak istiyordum. Gerçekçi bir senaryo için veritabanı şeması tasarlamak gerekiyordu.",
      en: "Wanted to practice database design and normalization. Needed to design a database schema for a realistic scenario.",
    },
    solution: {
      tr: "Hastane yönetim sistemi için normalize edilmiş veritabanı şeması tasarladım. ER diyagramı oluşturdum, normalizasyon kurallarını uyguladım ve performanslı sorgular yazdım.",
      en: "Designed a normalized database schema for a hospital management system. Created ER diagrams, applied normalization rules, and wrote performant queries.",
    },
    outcome: {
      tr: "Veritabanı tasarım prensiplerini ve normalizasyonu öğrendim. PostgreSQL ile çalışma deneyimi kazandım ve sorgu optimizasyonu konusunda bilgi edindim.",
      en: "Learned database design principles and normalization. Gained experience working with PostgreSQL and learned about query optimization.",
    },
    technologies: ["PostgreSQL", "SQL", "Database Design"],
    githubUrl: "https://github.com/yasirayvacioglu/database-design",
    category: "School",
    featured: false,
    learned: {
      tr: "Veritabanı normalizasyonu, ER modelleme, SQL sorgu optimizasyonu ve veritabanı indeksleme konularını öğrendim.",
      en: "Learned about database normalization, ER modeling, SQL query optimization, and database indexing.",
    },
  },
];
