export const profile = {
  name: 'Rusdi Fadli Nuryuda',
  shortName: 'Rusdi',
  photo: '/rusdi-photo.webp',
  studio: 'Supernova Labs Studio',
  studioUrl: 'https://supernovalabs.studio',
  websiteUrl: 'https://portorusdi.vercel.app/',
  websiteDisplay: 'portorusdi.vercel.app',
  role: 'Fullstack Multiplatform, AI Computer Vision & IoT Engineer',
  specialties: [
    'Fullstack Multiplatform Developer',
    'AI Engineer · Computer Vision',
    'Internet of Things (IoT) Engineer',
  ],
  location: 'Indonesia',
  availability: 'Terbuka untuk Kemitraan Produk & Proyek Enterprise',
  email: 'rusdifn08@gmail.com',
  whatsapp: '6285174289548',
  whatsappDisplay: '0851 7428 9548',
  github: 'https://github.com/rusdifn08',
  githubHandle: '@rusdifn08',
  bioShort:
    'Merancang dan membangun arsitektur perangkat lunak yang skalabel, tangguh, dan siap produksi lintas Web, Desktop, dan Mobile.',
  bioExtended: [
    'Fullstack Multiplatform Developer, AI Engineer (Computer Vision), dan IoT Engineer, sekaligus pendiri Supernova Labs Studio. Berfokus membangun sistem terintegrasi yang presisi dan siap produksi—dari lantai manufaktur hingga produk komersial lintas perangkat.',
    'Menyatukan arsitektur Web, Desktop (Rust/Tauri), dan Mobile (Flutter) dengan inferensi Computer Vision di edge serta telemetri IoT industri (RFID, MQTT, dan sinkronisasi offline-first SQLite/PostgreSQL).',
  ],
  quote:
    'Rekayasa yang matang menyatukan perangkat lunak multiplatform, kecerdasan visual AI, dan sensor dunia nyata menjadi satu ekosistem yang cepat di layar, tangguh secara offline, dan terukur di produksi.',
  metrics: [
    { value: '12', label: 'Karya & Sistem Terpilih' },
    { value: '5', label: 'Domain Platform Inti' },
    { value: '2', label: 'Sistem Klien Enterprise' },
    { value: '100%', label: 'End-to-End Engineering' },
  ],
  principles: [
    {
      title: 'Arsitektur Sesuai Medan Operasional',
      detail:
        'Dari pabrik dengan koneksi fluktuatif hingga kasir POS offline-first, keandalan data lokal dan sinkronisasi deterministik selalu diprioritaskan.',
    },
    {
      title: 'Performa Terukur & Tanpa Beban Berlebih',
      detail:
        'Menggunakan Rust, SQLite WAL, dan WebGL teroptimasi agar aplikasi desktop maupun visualisasi 3D tetap berjalan mulus 60 FPS dengan jejak memori hemat.',
    },
    {
      title: 'Desain Antarmuka yang Disiplin',
      detail:
        'Setiap antarmuka dibangun dengan hierarki tipografi yang jelas, kontras yang teruji, dan alur kerja yang langsung dipahami operator maupun pengguna akhir.',
    },
  ],
  capabilities: [
    {
      domain: 'Systems & Native Desktop',
      summary: 'Aplikasi desktop berkinerja tinggi, orkestrator developer, dan pemantauan level kernel.',
      technologies: [
        { name: 'Rust', note: 'Axum, Tokio, Sysinfo, FFI' },
        { name: 'Tauri v2', note: 'Cross-platform Desktop Runtime' },
        { name: 'SQLite WAL + FTS5', note: 'Offline-first & DVR Telemetry' },
        { name: 'PixiJS v8', note: 'Dual-layer Interactive Canvas' },
      ],
      projects: ['NovaDesk', 'Developer Labs'],
    },
    {
      domain: 'Frontend, Web & 3D WebGL',
      summary: 'Portal bisnis, pengalaman 3D real-time di browser, dan shader grafis kustom.',
      technologies: [
        { name: 'React 19 & Next.js 15/16', note: 'App Router & Edge SSR' },
        { name: 'Svelte 5 & Astro', note: 'Lightweight UI & Static Edge' },
        { name: 'Three.js / R3F / WebGL2', note: 'GLSL Shaders & Postprocessing' },
        { name: 'Tailwind CSS v4 & MUI 7', note: 'Design System Tokens' },
      ],
      projects: ['PT. Matrispan MEPC', '3D Office Agent AI', 'Wedding 3D Kimetsu', 'VOWROLL', 'Supernova Labs'],
    },
    {
      domain: 'Mobile, POS & Edge AI',
      summary: 'Aplikasi mobile lintas platform dengan arsitektur DDD dan pengenalan visual lokal.',
      technologies: [
        { name: 'Flutter & Dart', note: 'Riverpod, GoRouter, 60–120 FPS' },
        { name: 'Clean Architecture DDD', note: 'Modular POS & ERP Offline' },
        { name: 'Edge Computer Vision', note: 'Klasifikasi Produk & Biji Kopi' },
        { name: 'Bluetooth Thermal & RFW', note: 'Struk Kasir & OTA Dynamic UI' },
      ],
      projects: ['Caffee Labs', 'Supernova POS', 'GROWTH Mobile'],
    },
    {
      domain: 'Backend, Realtime & Industrial IoT',
      summary: 'Streaming telemetri industri, server game otoritatif, dan API edge global.',
      technologies: [
        { name: 'Python Django & Go Gin', note: 'REST API & Microservices' },
        { name: 'Rust Axum & Node.js', note: 'Tokio Broadcast & Hono Edge' },
        { name: 'MQTT & WebSocket', note: 'Industrial Telemetry & Socket.IO' },
        { name: 'PostgreSQL & MySQL2', note: 'SQLx, Drizzle ORM, Neon, PGlite' },
      ],
      projects: ['Gistex Monitoring System', 'Nusantara Play', 'GROWTH Backend', 'VOWROLL API'],
    },
  ],
};
