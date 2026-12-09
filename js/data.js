/* =========================================================
   tbalci.dev — site content
   Change texts, links and lists here. Pages read from this file.
   Nothing in this file is secret: everything here is visible to visitors anyway.
   ========================================================= */
window.SITE = {
  name: "Tunahan Balcı",
  role: "Front-end geliştirici",
  city: "İstanbul",
  school: "Acunmedya Akademi",

  // Shown on the site. Set up Cloudflare Email Routing first (see README), otherwise mail to it bounces.
  email: "hello@tbalci.dev",

  // FiveM store. Set storeOpen to true once store.tbalci.dev is live.
  storeUrl: "https://store.tbalci.dev",
  storeOpen: false,

  // Contact form
  contactEndpoint: "/api/contact",   // Cloudflare Pages Function (functions/api/contact.js)
  turnstileSiteKey: "",              // Turnstile SITE key (public by design). Leave empty to skip the captcha.

  socials: [
    { name: "GitHub", handle: "@tunahqnncode", url: "https://github.com/tunahqnncode", icon: "github" },
    { name: "LinkedIn", handle: "@tunahqnncode", url: "https://www.linkedin.com/in/tunahqnncode/", icon: "linkedin" },
    { name: "Instagram", handle: "@tunahqnncode", url: "https://www.instagram.com/tunahqnncode/", icon: "instagram" }
  ],

  nav: [
    { id: "home", label: "Anasayfa", href: "index.html" },
    { id: "career", label: "Kariyer", href: "kariyer.html" },
    { id: "services", label: "Hizmetler", href: "hizmetler.html" },
    { id: "projects", label: "Projeler", href: "projeler.html" },
    { id: "contact", label: "İletişim", href: "iletisim.html" }
  ]
};

/* ---------------------------------------------------------
   Projects
   featured: true → also shown on the home page (first three)
   demo:   live link, "" if there is none
   github: code link, "" if the code is private
   image:  screenshot in assets/projects/, "" shows a simple preview with the address instead
   --------------------------------------------------------- */
window.PROJECTS = [
  {
    title: "Acunmedya Akademi TaskFlow",
    description: "Acunmedya Akademi için 4 frontend ve 8 backend geliştiriciden oluşan bir ekiple geliştirdiğimiz görev yönetimi uygulaması. Ekip üyeleri birbirine görev atıyor, görevler Yapılacaklar, Devam Edenler, İncelemede ve Tamamlandı kolonlarında takip ediliyor, değişiklikler bildirim olarak geliyor. Projede frontend tarafında yer aldım.",
    tags: ["Frontend", "Takım projesi", "Kanban", "Bildirimler"],
    kind: "Takım projesi",
    image: "assets/projects/taskflow.jpg",
    imageAlt: "TaskFlow proje ekranı: görev kolonları ve açık bildirim paneli",
    github: "",
    demo: "https://dreamteam.acunmedyaakademi.com/login",
    featured: true
  },
  {
    title: "IP Address Tracker",
    description: "Girilen IP adresinin ya da alan adının konum bilgilerini bulup harita üzerinde gösteren uygulama.",
    tags: ["HTML", "CSS", "JavaScript", "API"],
    kind: "JavaScript projesi",
    image: "",
    github: "https://github.com/tunahqnncode/ip-address-tracker",
    demo: "https://tunahqnncode.github.io/ip-address-tracker/",
    featured: true
  },
  {
    title: "Product List with Cart",
    description: "Ürünleri listeleyen; sepete ekleme, adet güncelleme ve toplam tutarı hesaplama yapabilen sepet arayüzü.",
    tags: ["HTML", "CSS", "JavaScript"],
    kind: "JavaScript projesi",
    image: "",
    github: "https://github.com/tunahqnncode/product-list-with-cart",
    demo: "https://tunahqnncode.github.io/product-list-with-cart/",
    featured: true
  },
  {
    title: "Calculator App",
    description: "Temel aritmetik işlemleri yapan, sade ve her ekrana uyumlu bir hesap makinesi.",
    tags: ["HTML", "CSS", "JavaScript"],
    kind: "JavaScript projesi",
    image: "",
    github: "https://github.com/tunahqnncode/calculator-app",
    demo: "https://tunahqnncode.github.io/calculator-app/",
    featured: false
  },
  {
    title: "tbalci.dev",
    description: "Şu an gezdiğin kişisel sitem. Kendimi, hizmetlerimi ve projelerimi tanıtıyorum. İletişim formu Cloudflare üzerinde çalışan bir fonksiyonla güvenli şekilde mail gönderiyor.",
    tags: ["HTML", "CSS", "JavaScript", "Cloudflare"],
    kind: "Kişisel portfolyo",
    image: "",
    github: "https://github.com/tunahqnncode/my-portfolio",
    demo: "https://tbalci.dev",
    featured: false
  }
];

/* ---------------------------------------------------------
   Services
   status: "active" or "soon"
   topic:  pre-selects the subject on the contact form
   --------------------------------------------------------- */
window.SERVICES = [
  {
    id: "frontend", status: "active", icon: "layout", topic: "web",
    name: "Frontend geliştirme",
    short: "Kişisel ve kurumsal web siteleri, landing page'ler ve arayüzler.",
    text: "Tasarımın varsa onu birebir koda dökerim, yoksa birlikte sade ve anlaşılır bir tasarım çıkarırız. Siteler telefonda, tablette ve bilgisayarda aynı düzgünlükte çalışır.",
    points: ["Her ekrana uyumlu sayfalar", "Hızlı açılan, temiz kod", "Temel SEO ayarları", "Yayına alma ve alan adı bağlama"]
  },
  {
    id: "fullstack", status: "active", icon: "layers", topic: "fullstack",
    name: "Full-stack geliştirme",
    short: "Formu, veritabanı ve yönetim paneli olan web projeleri.",
    text: "Sadece görünen kısmı değil, arkasında çalışan sistemi de kurarım: form gönderimleri, kullanıcı girişi, veritabanı ve içerikleri yönetebileceğin bir panel.",
    points: ["Form ve e-posta altyapısı", "Veritabanı ve kullanıcı girişi", "Yönetim paneli", "Güvenli yayına alma"]
  },
  {
    id: "fivem", status: "active", icon: "terminal", topic: "fivem", store: true,
    name: "FiveM scriptleri",
    short: "Roleplay sunucuları için hazır scriptler ve özel geliştirme.",
    text: "Hazır scriptler kendi adresinde, store.tbalci.dev'de toplanıyor. Sunucuna özel bir script istiyorsan iletişim formundan yazman yeterli.",
    points: ["Hazır scriptler", "Sunucuya özel geliştirme", "Kurulum rehberleri"]
  },
  {
    id: "mobile", status: "soon", icon: "phone",
    name: "Mobil uygulama",
    short: "iOS ve Android uygulamaları."
  },
  {
    id: "game", status: "soon", icon: "gamepad",
    name: "Oyun geliştirme",
    short: "Mobil ve bilgisayar için oyunlar."
  }
];

/* ---------------------------------------------------------
   Career: skills and timeline
   --------------------------------------------------------- */
window.SKILLS = {
  using: [
    { name: "HTML", level: "Temel seviye" },
    { name: "CSS", level: "Temel seviye" },
    { name: "JavaScript", level: "Öğrenme aşamasında" }
  ],
  next: [
    { name: "React", level: "Sırada" },
    { name: "TypeScript", level: "Sırada" },
    { name: "Next.js", level: "Sırada" }
  ]
};
