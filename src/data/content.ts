export type Lang = 'en' | 'id'
export type Localized = Record<Lang, string>
export type Category = 'fullstack' | 'frontend' | 'data' | 'security'

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  slug: string
  title: string
  categories: Category[]
  context: Localized
  role: Localized
  summary: Localized
  highlights: Record<Lang, string[]>
  metrics: { value: string; label: Localized }[]
  stack: string[]
  links: ProjectLink[]
  featured?: boolean
  visual: 'log' | 'flow' | 'warehouse' | 'finance' | 'board' | 'map' | 'page' | 'data'
  screenshots?: { src: string; alt: Localized }[]
}

export const profile = {
  name: 'Zhillan Azmi',
  email: 'zhilannazmi@gmail.com',
  whatsapp: 'https://wa.me/6285159616116',
  github: 'https://github.com/zhilanazmi',
  linkedin: 'https://linkedin.com/in/zhilanazmi',
  website: 'https://zhillanazmi.id',
  cv: '/ZhillanAzmi-CV.pdf',
}

export const ui = {
  nav: {
    projects: { en: 'Projects', id: 'Proyek' },
    experience: { en: 'Experience', id: 'Pengalaman' },
    skills: { en: 'Skills', id: 'Keahlian' },
    contact: { en: 'Contact', id: 'Kontak' },
    cv: { en: 'CV', id: 'CV' },
    menu: { en: 'Menu', id: 'Menu' },
    close: { en: 'Close menu', id: 'Tutup menu' },
    theme: { en: 'Switch color theme', id: 'Ganti tema warna' },
    language: { en: 'Switch language', id: 'Ganti bahasa' },
    skip: { en: 'Skip to content', id: 'Langsung ke konten' },
  },
  hero: {
    eyebrow: {
      en: 'fullstack_developer · bandung, indonesia',
      id: 'fullstack_developer · bandung, indonesia',
    },
    role: {
      en: 'Fullstack developer who also runs the server.',
      id: 'Fullstack developer yang juga mengurus servernya.',
    },
    summary: {
      en: 'Fresh Informatics graduate, GPA 3.64 and cum laude, with two internships that shipped systems still in daily use: SOP management at PT Timah Industri and logistics modules at PT Alita Praya Mitra. I build in Laravel, React, and Python, deploy on Ubuntu and Nginx, and harden what goes live.',
      id: 'Lulusan baru Informatika, IPK 3,64 dan cum laude, dengan dua magang yang menghasilkan sistem yang masih dipakai setiap hari: manajemen SOP di PT Timah Industri dan modul logistik di PT Alita Praya Mitra. Saya membangun dengan Laravel, React, dan Python, deploy di Ubuntu dan Nginx, lalu mengamankan yang sudah live.',
    },
    primary: { en: 'View selected work', id: 'Lihat proyek pilihan' },
    secondary: { en: 'Download CV', id: 'Unduh CV' },
    seeking: {
      en: 'Open to backend, DevOps, and security engineering roles. Based in Bandung, open to relocation.',
      id: 'Terbuka untuk peran backend, DevOps, dan security engineering. Berbasis di Bandung, siap relokasi.',
    },
    snapshot: { en: 'work_snapshot', id: 'cuplikan_karya' },
  },
  proof: {
    title: { en: 'Proof, not adjectives', id: 'Bukti, bukan kata sifat' },
    items: [
      {
        value: '99.68%',
        label: {
          en: 'thesis IDS accuracy across 38,321 labeled Nginx log records',
          id: 'akurasi IDS skripsi dari 38.321 record log Nginx berlabel',
        },
        wide: true,
      },
      {
        value: '1 of 52',
        label: {
          en: 'only fullstack intern selected at PT Timah Industri',
          id: 'satu-satunya intern fullstack terpilih di PT Timah Industri',
        },
      },
      {
        value: '1 of 18',
        label: {
          en: 'only fullstack intern selected at PT Alita Praya Mitra',
          id: 'satu-satunya intern fullstack terpilih di PT Alita Praya Mitra',
        },
      },
      {
        value: '3.64',
        label: {
          en: 'GPA, cum laude, S1 Informatics at Itenas Bandung',
          id: 'IPK, cum laude, S1 Informatika Itenas Bandung',
        },
      },
      {
        value: '13',
        label: {
          en: 'documented projects, from warehouse systems to dashboards',
          id: 'proyek terdokumentasi, dari sistem gudang sampai dashboard',
        },
      },
    ],
  },
  sections: {
    selected: { en: 'Selected work', id: 'Proyek pilihan' },
    selectedNote: {
      en: 'Four projects that show the range: security research, two production internship systems, and a product I run for myself.',
      id: 'Empat proyek yang menunjukkan rentangnya: riset keamanan, dua sistem magang yang dipakai produksi, dan satu produk yang saya jalankan sendiri.',
    },
    archive: { en: 'All projects', id: 'Semua proyek' },
    archiveNote: {
      en: 'Filter by the kind of work. Every entry states my role and what I actually built.',
      id: 'Saring berdasarkan jenis pekerjaannya. Setiap entri menyebut peran saya dan apa yang benar-benar saya bangun.',
    },
    experience: { en: 'Experience', id: 'Pengalaman' },
    organization: { en: 'Organization', id: 'Organisasi' },
    skills: { en: 'Skills, grouped by use', id: 'Keahlian, dikelompokkan dari pemakaian' },
    education: { en: 'Education', id: 'Pendidikan' },
    certifications: { en: 'Certifications', id: 'Sertifikasi' },
    contactTitle: {
      en: 'Have a system to build, run, or harden?',
      id: 'Punya sistem untuk dibangun, dijalankan, atau diamankan?',
    },
    contactBody: {
      en: 'I am looking for backend, DevOps, or security engineering work where writing the code and running the server are the same job. Email is the fastest way to reach me.',
      id: 'Saya mencari pekerjaan backend, DevOps, atau security engineering, tempat menulis kode dan menjalankan server adalah pekerjaan yang sama. Email cara tercepat menghubungi saya.',
    },
    copyEmail: { en: 'Copy email', id: 'Salin email' },
    copied: { en: 'Copied', id: 'Tersalin' },
    role: { en: 'Role', id: 'Peran' },
    empty: {
      en: 'No projects in this category yet.',
      id: 'Belum ada proyek di kategori ini.',
    },
  },
  filters: [
    { id: 'all', label: { en: 'All', id: 'Semua' } },
    { id: 'fullstack', label: { en: 'Fullstack', id: 'Fullstack' } },
    { id: 'frontend', label: { en: 'Frontend', id: 'Frontend' } },
    { id: 'data', label: { en: 'Data / AI', id: 'Data / AI' } },
    { id: 'security', label: { en: 'Security', id: 'Keamanan' } },
  ] as const,
}

export const projects: Project[] = [
  {
    slug: 'weblog-ids',
    title: 'WebLog-IDS',
    categories: ['security', 'fullstack', 'data'],
    context: { en: 'Undergraduate thesis · 2026', id: 'Tugas akhir · 2026' },
    role: { en: 'Fullstack developer', id: 'Fullstack developer' },
    summary: {
      en: 'A real-time intrusion detection system that tails Nginx access logs and flags XSS and SQL Injection with a configurable rule engine. Recursive payload decoding catches obfuscated attacks that plain pattern matching misses.',
      id: 'Sistem deteksi intrusi realtime yang membaca log akses Nginx dan menandai XSS serta SQL Injection dengan rule engine yang bisa dikonfigurasi. Decoding payload rekursif menangkap serangan tersamar yang lolos dari pencocokan pola biasa.',
    },
    highlights: {
      en: [
        'Live log pipeline parses the Nginx combined format and evaluates every request as it arrives, with no manual upload.',
        'Detection rules live in JSON, so new signatures ship without code changes and stay auditable.',
        'Recursive URL decoding up to 3 iterations plus payload normalization, with a 4-class confusion matrix and CVSS-based severity.',
      ],
      id: [
        'Pipeline log live mem-parsing format combined Nginx dan mengevaluasi setiap request saat tiba, tanpa upload manual.',
        'Rule deteksi hidup di JSON, jadi signature baru bisa ditambah tanpa mengubah kode dan tetap bisa diaudit.',
        'Decoding URL rekursif sampai 3 iterasi plus normalisasi payload, dengan confusion matrix 4 kelas dan severity berbasis CVSS.',
      ],
    },
    metrics: [
      { value: '99.68%', label: { en: 'accuracy', id: 'akurasi' } },
      { value: '38,321', label: { en: 'labeled records', id: 'record berlabel' } },
      { value: '99.29%', label: { en: 'recall', id: 'recall' } },
    ],
    stack: ['FastAPI', 'Python', 'React', 'WebSocket', 'Nginx', 'Ubuntu VPS'],
    links: [{ label: 'GitHub', url: 'https://github.com/zhilanazmi/weblog-ids' }],
    visual: 'log',
  },
  {
    slug: 'timah-sop',
    title: 'SOP Management System, PT Timah Industri',
    categories: ['fullstack'],
    context: { en: 'Internship · Feb to Jul 2025', id: 'Magang · Feb sampai Jul 2025' },
    role: { en: 'Fullstack developer intern', id: 'Intern fullstack developer' },
    summary: {
      en: 'An internal SOP and work-instruction system for a state-owned subsidiary, built from the ground up to replace fragmented department procedures with one centralized platform.',
      id: 'Sistem internal SOP dan Instruksi Kerja untuk anak perusahaan BUMN, dibangun dari nol untuk menggantikan prosedur divisi yang terpisah-pisah menjadi satu platform terpusat.',
    },
    highlights: {
      en: [
        'Five divisions each run their own SOP and work-instruction modules, 10 document modules in total, with dashboard, kanban, calendar, and org chart.',
        'Role-based access control with Laravel Sanctum isolates department and role-specific information.',
        'All 66 commits in the repository are mine, across 106 web routes and 20 database migrations.',
      ],
      id: [
        'Lima divisi menjalankan modul SOP dan Instruksi Kerjanya sendiri, total 10 modul dokumen, lengkap dengan dashboard, kanban, kalender, dan bagan organisasi.',
        'Kontrol akses berbasis peran dengan Laravel Sanctum memisahkan informasi per divisi dan peran.',
        'Seluruh 66 commit di repo ini atas nama saya, mencakup 106 route web dan 20 migrasi database.',
      ],
    },
    metrics: [
      { value: '5', label: { en: 'divisions', id: 'divisi' } },
      { value: '10', label: { en: 'document modules', id: 'modul dokumen' } },
      { value: '66', label: { en: 'commits, all mine', id: 'commit, semua saya' } },
    ],
    stack: ['Laravel 10', 'PHP', 'Blade', 'MySQL', 'Sanctum', 'DomPDF'],
    links: [{ label: 'GitHub', url: 'https://github.com/zhilanazmi/timahdoc' }],
    featured: true,
    visual: 'flow',
    screenshots: [
      {
        src: '/projects/timah-dashboard.jpg',
        alt: {
          en: 'SOP management dashboard with document and flowchart charts per department',
          id: 'Dashboard manajemen SOP dengan grafik dokumen dan flowchart per departemen',
        },
      },
      {
        src: '/projects/timah-sop-list.jpg',
        alt: {
          en: 'Product Planning SOP document list, document details blurred',
          id: 'Daftar dokumen SOP Product Planning, detail dokumen diburamkan',
        },
      },
    ],
  },
  {
    slug: 'wms-alita',
    title: 'WMS 2.0 Web, PT Alita Praya Mitra',
    categories: ['fullstack'],
    context: { en: 'Internship · Sep 2024 to Feb 2025', id: 'Magang · Sep 2024 sampai Feb 2025' },
    role: { en: 'Fullstack developer intern', id: 'Intern fullstack developer' },
    summary: {
      en: 'Warehouse management for a telco-group company. My focus was delivery orders and the application foundation: picking forms, permissions, pagination, migrations, and search indexing.',
      id: 'Manajemen gudang untuk perusahaan grup telko. Fokus saya di delivery order dan fondasi aplikasi: form picking, permission, pagination, migrasi, dan indexing pencarian.',
    },
    highlights: {
      en: [
        'Built the delivery order index and list, then turned the picking form preview into a print delivery order feature.',
        'Fixed permissions and pagination across pages, including per-role access revisions.',
        'Wrote and cleaned up database migrations and request validation, and tuned Meilisearch indexing and sorting.',
      ],
      id: [
        'Membangun index dan daftar delivery order, lalu mengubah preview form picking menjadi fitur print delivery order.',
        'Memperbaiki permission dan pagination di beberapa halaman, termasuk revisi hak akses per peran.',
        'Menulis dan merapikan migrasi database serta validasi request, dan mengatur indexing serta pengurutan Meilisearch.',
      ],
    },
    metrics: [
      { value: 'DO', label: { en: 'delivery order flow', id: 'alur delivery order' } },
      { value: 'RBAC', label: { en: 'per-role permissions', id: 'hak akses per peran' } },
      { value: 'Search', label: { en: 'Meilisearch indexing', id: 'indexing Meilisearch' } },
    ],
    stack: ['Laravel', 'Livewire', 'Blade', 'Meilisearch', 'Oracle', 'Redis'],
    links: [{ label: 'Live system', url: 'https://wms.alita.id/' }],
    featured: true,
    visual: 'warehouse',
    screenshots: [
      {
        src: '/projects/wms-on-hand.jpg',
        alt: {
          en: 'WMS 2.0 inventory on hand page, operational data blurred',
          id: 'Halaman inventory on hand WMS 2.0, data operasional diburamkan',
        },
      },
      {
        src: '/projects/wms-delivery-order.jpg',
        alt: {
          en: 'WMS 2.0 delivery order page, operational data blurred',
          id: 'Halaman delivery order WMS 2.0, data operasional diburamkan',
        },
      },
    ],
  },
  {
    slug: 'finflow',
    title: 'FinFlow',
    categories: ['fullstack', 'frontend'],
    context: { en: 'Personal product', id: 'Produk pribadi' },
    role: { en: 'Fullstack developer', id: 'Fullstack developer' },
    summary: {
      en: 'A personal finance app I use and develop myself: transactions, transfers between accounts, reports, analytics, and a chatbot that answers finance questions in Indonesian.',
      id: 'Aplikasi keuangan pribadi yang saya pakai dan kembangkan sendiri: transaksi, transfer antar akun, laporan, analitik, dan chatbot yang menjawab pertanyaan keuangan dalam Bahasa Indonesia.',
    },
    highlights: {
      en: [
        'Nine main pages, from dashboard and transaction history to settings, handling income, expenses, and transfers.',
        'The AI chatbot never calls the API from the frontend. Requests go through a Supabase Edge Function so the API key never reaches the browser.',
        'Installable PWA with a soft-card interface and motion system I iterate on in public pull requests.',
      ],
      id: [
        'Sembilan halaman utama, dari dashboard dan riwayat transaksi sampai pengaturan, menangani pemasukan, pengeluaran, dan transfer.',
        'Chatbot AI tidak memanggil API dari frontend. Request lewat Supabase Edge Function supaya API key tidak sampai ke browser.',
        'PWA yang bisa dipasang, dengan antarmuka soft card dan sistem motion yang saya iterasikan lewat pull request publik.',
      ],
    },
    metrics: [
      { value: '9', label: { en: 'main pages', id: 'halaman utama' } },
      { value: '3', label: { en: 'transaction types', id: 'jenis transaksi' } },
      { value: 'PWA', label: { en: 'installable app', id: 'aplikasi terpasang' } },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Recharts'],
    links: [
      { label: 'Live app', url: 'https://finflow.zhillanazmi.id/' },
      { label: 'GitHub', url: 'https://github.com/zhilanazmi/finflow' },
    ],
    featured: true,
    visual: 'finance',
    screenshots: [
      {
        src: '/projects/finflow-dashboard.jpg',
        alt: {
          en: 'FinFlow finance dashboard with quick summary cards, amounts masked',
          id: 'Dashboard keuangan FinFlow dengan kartu ringkasan cepat, nominal disamarkan',
        },
      },
      {
        src: '/projects/finflow-analitik.jpg',
        alt: {
          en: 'FinFlow smart analytics cash flow chart for the last 30 days',
          id: 'Grafik arus kas 30 hari di analitik cerdas FinFlow',
        },
      },
    ],
  },
  {
    slug: 'timah-business-process',
    title: 'Business Process Flow, PT Timah Industri',
    categories: ['frontend'],
    context: { en: 'Internship', id: 'Magang' },
    role: { en: 'Frontend developer intern', id: 'Intern frontend developer' },
    summary: {
      en: 'Business process diagrams with a flowchart editor and an embed code generator, so diagrams can live on other websites.',
      id: 'Diagram proses bisnis dengan editor flowchart dan generator kode embed, supaya diagram bisa dipasang di website lain.',
    },
    highlights: {
      en: [
        'Three modeled processes, 52 nodes and 36 connections across 5 role columns, from lab supervisor to user.',
        'A React Flow editor with add element and column controls, undo and redo, plus export, import, and save as image.',
        'An embed code generator lets finished diagrams live on other websites, including the SOP system.',
      ],
      id: [
        'Tiga proses dimodelkan, 52 node dan 36 koneksi dalam 5 kolom peran, dari lab supervisor sampai user.',
        'Editor React Flow dengan kontrol tambah elemen dan kolom, undo dan redo, plus export, import, dan simpan gambar.',
        'Generator kode embed membuat diagram yang selesai bisa dipasang di website lain, termasuk sistem SOP.',
      ],
    },
    metrics: [
      { value: '52', label: { en: 'flow nodes', id: 'node alur' } },
      { value: '36', label: { en: 'connections', id: 'koneksi' } },
      { value: '5', label: { en: 'role columns', id: 'kolom peran' } },
    ],
    stack: ['React', 'TypeScript', 'React Flow', 'Tailwind CSS'],
    links: [{ label: 'GitHub', url: 'https://github.com/zhilanazmi/timah-business-process' }],
    featured: true,
    visual: 'flow',
    screenshots: [
      {
        src: '/projects/timah-flow-dashboard.jpg',
        alt: {
          en: 'Business process diagram dashboard for PT Timah Industri',
          id: 'Dashboard diagram alir proses bisnis PT Timah Industri',
        },
      },
      {
        src: '/projects/timah-flow-editor.jpg',
        alt: {
          en: 'Flowchart editor with role columns for a sample analysis process',
          id: 'Editor flowchart dengan kolom peran untuk proses analisa sampel',
        },
      },
    ],
  },
  {
    slug: 'jobtracker',
    title: 'JobTracker',
    categories: ['fullstack', 'frontend'],
    context: { en: 'Personal product', id: 'Produk pribadi' },
    role: { en: 'Fullstack developer', id: 'Fullstack developer' },
    summary: {
      en: 'My 11-sheet job application spreadsheet, rebuilt as a multi-user web app for applications, documents, contacts, and salary research.',
      id: 'Spreadsheet lamaran kerja 11 halaman milik saya, dibangun ulang jadi web app multi-user untuk lamaran, dokumen, kontak, dan riset gaji.',
    },
    highlights: {
      en: ['11 web pages mirror the workbook, backed by 13 Prisma models and seeded sample data.'],
      id: ['11 halaman web mengikuti workbook aslinya, didukung 13 model Prisma dan data contoh.'],
    },
    metrics: [{ value: '13', label: { en: 'Prisma models', id: 'model Prisma' } }],
    stack: ['React', 'TypeScript', 'Node.js', 'Hono', 'Prisma', 'MySQL'],
    links: [
      { label: 'Live app', url: 'https://jobtracker.zhillanazmi.id/' },
      { label: 'GitHub', url: 'https://github.com/zhilanazmi/JobTracker' },
    ],
    visual: 'board',
    screenshots: [
      {
        src: '/projects/jobtracker-dashboard.jpg',
        alt: {
          en: 'JobTracker dashboard with follow-up list and application funnel',
          id: 'Dashboard JobTracker dengan daftar tindak lanjut dan funnel lamaran',
        },
      },
      {
        src: '/projects/jobtracker-landing.jpg',
        alt: {
          en: 'JobTracker landing page with application pipeline preview',
          id: 'Landing page JobTracker dengan pratinjau pipeline lamaran',
        },
      },
      {
        src: '/projects/jobtracker-kanban.jpg',
        alt: {
          en: 'JobTracker kanban board by application status, company names blurred',
          id: 'Papan kanban JobTracker per status lamaran, nama perusahaan diblur',
        },
      },
    ],
  },
  {
    slug: 'tedxitenas',
    title: 'TEDxITENAS Website',
    categories: ['frontend'],
    context: { en: 'Event project · 2025', id: 'Proyek acara · 2025' },
    role: { en: 'Frontend developer', id: 'Frontend developer' },
    summary: {
      en: 'The official TEDxITENAS event site, built from scratch to the TEDx brand guide, then refactored into modular Blade components. I also handled hosting, domain, and deployment.',
      id: 'Website resmi acara TEDxITENAS, dibangun dari nol mengikuti panduan brand TEDx, lalu dirapikan jadi komponen Blade modular. Saya juga menangani hosting, domain, dan deployment.',
    },
    highlights: {
      en: ['Seven responsive sections with GSAP animation, shipped through pull requests.'],
      id: ['Tujuh section responsif dengan animasi GSAP, dikirim lewat pull request.'],
    },
    metrics: [{ value: '7', label: { en: 'page sections', id: 'section halaman' } }],
    stack: ['Laravel', 'Blade', 'Tailwind CSS', 'GSAP'],
    links: [{ label: 'Live site', url: 'https://tedxitenas.com/' }],
    visual: 'page',
  },
  {
    slug: 'konselorkita',
    title: 'KonselorKita',
    categories: ['fullstack'],
    context: { en: 'Course publication project', id: 'Tugas publikasi kuliah' },
    role: { en: 'Fullstack developer', id: 'Fullstack developer' },
    summary: {
      en: 'A school counseling information system that centralizes student, class, teacher, parent, and counseling records that used to be manual.',
      id: 'Sistem informasi Bimbingan Konseling sekolah yang memusatkan data siswa, kelas, guru, orang tua, dan layanan konseling yang tadinya manual.',
    },
    highlights: {
      en: ['Five roles, 13 Eloquent models, 51 routes, and 17 feature test files. 19 of 28 commits are mine.'],
      id: ['Lima role, 13 model Eloquent, 51 route, dan 17 file feature test. 19 dari 28 commit atas nama saya.'],
    },
    metrics: [{ value: '5', label: { en: 'user roles', id: 'role pengguna' } }],
    stack: ['Laravel 11', 'Blade', 'Tailwind CSS', 'DomPDF'],
    links: [
      {
        label: 'Publication',
        url: 'https://garuda.kemdiktisaintek.go.id/documents/detail/6748042',
      },
      { label: 'GitHub', url: 'https://github.com/zhilanazmi/konselor-project' },
    ],
    visual: 'board',
    screenshots: [
      {
        src: '/projects/konselor-dashboard.jpg',
        alt: {
          en: 'KonselorKita counselor dashboard for SMPN 40 Bandung',
          id: 'Dashboard guru BK KonselorKita SMPN 40 Bandung',
        },
      },
      {
        src: '/projects/konselor-individu.jpg',
        alt: {
          en: 'Individual counseling records with filters and status',
          id: 'Daftar konseling individual dengan filter dan status',
        },
      },
      {
        src: '/projects/konselor-permohonan.jpg',
        alt: {
          en: 'Counseling requests with approval status',
          id: 'Permohonan konseling dengan status persetujuan',
        },
      },
    ],
  },
  {
    slug: 'mangrove-dashboard',
    title: 'Mangrove Monitoring Dashboard',
    categories: ['data', 'frontend'],
    context: { en: 'Freelance', id: 'Freelance' },
    role: { en: 'Fullstack developer', id: 'Fullstack developer' },
    summary: {
      en: 'A mangrove monitoring dashboard linking year selection to classification imagery and area charts, with a location map and photo galleries.',
      id: 'Dashboard pemantauan mangrove yang menghubungkan pilihan tahun dengan citra klasifikasi dan grafik luas area, lengkap dengan peta lokasi dan galeri foto.',
    },
    highlights: {
      en: ['Seven year views from 1990 to a 2030 projection. Random Forest for history, LSTM for projection.'],
      id: ['Tujuh tampilan tahun dari 1990 sampai proyeksi 2030. Random Forest untuk historis, LSTM untuk proyeksi.'],
    },
    metrics: [{ value: '1990-2030', label: { en: 'year range', id: 'rentang tahun' } }],
    stack: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    links: [{ label: 'Live app', url: 'https://mangrove-dashboard.vercel.app/' }],
    visual: 'map',
    screenshots: [
      {
        src: '/projects/mangrove-hero.jpg',
        alt: {
          en: 'Monitor Mangrove Blanakan dashboard hero with aerial mangrove photo',
          id: 'Hero dashboard Monitor Mangrove Blanakan dengan foto udara mangrove',
        },
      },
      {
        src: '/projects/mangrove-klasifikasi.jpg',
        alt: {
          en: 'Mangrove classification panel with 2030 LSTM projection chart',
          id: 'Panel klasifikasi mangrove dengan grafik proyeksi LSTM 2030',
        },
      },
      {
        src: '/projects/mangrove-lokasi.jpg',
        alt: {
          en: 'Satellite location map of mangrove sites in Blanakan',
          id: 'Peta satelit lokasi mangrove di Blanakan',
        },
      },
    ],
  },
  {
    slug: 'dashboard-dbd',
    title: 'Dashboard DBD Jawa Barat',
    categories: ['data'],
    context: { en: 'Personal project', id: 'Proyek pribadi' },
    role: { en: 'Fullstack developer', id: 'Fullstack developer' },
    summary: {
      en: 'Dengue case data by regency and year, with AI analysis tabs and export.',
      id: 'Data kasus DBD per kabupaten/kota dan per tahun, dengan tab analisis AI dan ekspor.',
    },
    highlights: {
      en: ['234 rows across 26 West Java regencies, 2016 to 2024, analyzed in four frameworks.'],
      id: ['234 baris dari 26 kabupaten/kota di Jawa Barat, 2016 sampai 2024, dianalisis dalam empat kerangka.'],
    },
    metrics: [{ value: '234', label: { en: 'data rows', id: 'baris data' } }],
    stack: ['Python', 'Streamlit', 'Gemini API'],
    links: [{ label: 'GitHub', url: 'https://github.com/zhilanazmi/datadbd-dashboard' }],
    visual: 'data',
    screenshots: [
      {
        src: '/projects/dbd-dashboard.jpg',
        alt: {
          en: 'Dashboard DBD Jawa Barat overview with total cases and top regencies',
          id: 'Overview Dashboard DBD Jawa Barat dengan total kasus dan wilayah tertinggi',
        },
      },
      {
        src: '/projects/dbd-visualisasi.jpg',
        alt: {
          en: 'Dengue trend charts, heatmap, and distribution by regency',
          id: 'Grafik tren DBD, heatmap, dan distribusi per wilayah',
        },
      },
    ],
  },
  {
    slug: 'laundrypay',
    title: 'LaundryPay',
    categories: ['fullstack'],
    context: { en: 'Course project', id: 'Tugas kuliah' },
    role: { en: 'Fullstack developer', id: 'Fullstack developer' },
    summary: {
      en: 'A laundry transaction app: customers order, admins approve, the system issues a formal contract as PDF, then payment runs through six methods including QRIS.',
      id: 'Aplikasi transaksi laundry: pelanggan memesan, admin menyetujui, sistem membuat kontrak formal dalam PDF, lalu pembayaran berjalan lewat enam metode termasuk QRIS.',
    },
    highlights: {
      en: ['Three roles with separate order flows, plus a simple point of sale for in-store transactions.'],
      id: ['Tiga role dengan alur pesanan masing-masing, plus POS sederhana untuk transaksi di tempat.'],
    },
    metrics: [{ value: '6', label: { en: 'payment methods', id: 'metode pembayaran' } }],
    stack: ['Laravel 12', 'Blade', 'Midtrans', 'DomPDF'],
    links: [{ label: 'GitHub', url: 'https://github.com/zhilanazmi/transaksi-elektronik' }],
    visual: 'board',
  },
  {
    slug: 'cocopeatfi',
    title: 'CocopeatFI Landing Page',
    categories: ['frontend'],
    context: { en: 'Freelance', id: 'Freelance' },
    role: { en: 'Frontend developer', id: 'Frontend developer' },
    summary: {
      en: 'A bilingual export landing page for coconut-derived products, English and Mandarin managed from one central translation file.',
      id: 'Landing page ekspor dwibahasa untuk produk turunan kelapa, Bahasa Inggris dan Mandarin dikelola dari satu file terjemahan terpusat.',
    },
    highlights: {
      en: ['Ten sections from hero to product catalog, built for a global market.'],
      id: ['Sepuluh section dari hero sampai katalog produk, dibuat untuk pasar global.'],
    },
    metrics: [{ value: '10', label: { en: 'page sections', id: 'section halaman' } }],
    stack: ['React', 'TypeScript', 'Framer Motion', 'React Three Fiber'],
    links: [
      { label: 'Live site', url: 'https://cocopeatfi.netlify.app/' },
      { label: 'GitHub', url: 'https://github.com/zhilanazmi/cocopeatfi-landing-page' },
    ],
    visual: 'page',
    screenshots: [
      {
        src: '/projects/cocopeat-hero.jpg',
        alt: {
          en: 'CocoPeatFi English hero with coconut plantation photo',
          id: 'Hero CocoPeatFi versi Inggris dengan foto perkebunan kelapa',
        },
      },
      {
        src: '/projects/cocopeat-products.jpg',
        alt: {
          en: 'CocoPeatFi export product catalog with cocopeat blocks',
          id: 'Katalog produk ekspor CocoPeatFi dengan cocopeat block',
        },
      },
      {
        src: '/projects/cocopeat-hero-mandarin.jpg',
        alt: {
          en: 'CocoPeatFi hero in Mandarin',
          id: 'Hero CocoPeatFi versi Mandarin',
        },
      },
    ],
  },
  {
    slug: 'website-cv',
    title: 'Website CV',
    categories: ['frontend'],
    context: { en: 'Personal project', id: 'Proyek pribadi' },
    role: { en: 'Frontend developer', id: 'Frontend developer' },
    summary: {
      en: 'The previous web version of my CV, bilingual, with content managed in central data files. This portfolio is its successor.',
      id: 'Versi web CV saya sebelumnya, dwibahasa, dengan konten dikelola di file data terpusat. Portfolio ini penerusnya.',
    },
    highlights: {
      en: ['Three pages: home, resume, and projects, in English and Indonesian.'],
      id: ['Tiga halaman: beranda, resume, dan projects, dalam Bahasa Inggris dan Indonesia.'],
    },
    metrics: [{ value: '2', label: { en: 'languages', id: 'bahasa' } }],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    links: [{ label: 'Live site', url: 'https://zhillanazmi.id' }],
    visual: 'page',
  },
]

export const experience = [
  {
    company: 'PT Timah Industri',
    place: 'Cilegon, Banten',
    role: { en: 'Fullstack Developer Intern', id: 'Intern Fullstack Developer' },
    period: 'Feb 2025 - Jul 2025',
    points: {
      en: [
        'Built the internal SOP management system from the ground up, standardizing procedures across divisions.',
        'Role-based access control with Laravel Sanctum, configurable modules, and an interactive flowchart editor with real-time collaboration.',
        'Embeddable widget system so business processes can appear on external websites.',
      ],
      id: [
        'Membangun sistem manajemen SOP internal dari nol, menstandarkan prosedur antar divisi.',
        'Kontrol akses berbasis peran dengan Laravel Sanctum, modul yang bisa dikonfigurasi, dan editor flowchart interaktif dengan kolaborasi realtime.',
        'Sistem widget embed supaya proses bisnis bisa tampil di website eksternal.',
      ],
    },
  },
  {
    company: 'PT Alita Praya Mitra',
    place: 'Jakarta, remote',
    role: { en: 'Fullstack Developer Intern', id: 'Intern Fullstack Developer' },
    period: 'Sep 2024 - Feb 2025',
    points: {
      en: [
        'Consolidated shipping and stock-transfer workflows into dedicated modules in WMS 2.0.',
        'REST APIs for logistics operations, database migrations, and permission-based access control across modules.',
      ],
      id: [
        'Menyatukan alur pengiriman dan transfer stok ke modul khusus di WMS 2.0.',
        'REST API untuk operasi logistik, migrasi database, dan kontrol akses berbasis permission di beberapa modul.',
      ],
    },
  },
  {
    company: 'Plastic Guardian',
    place: 'Bandung',
    role: { en: 'Web Developer', id: 'Web Developer' },
    period: 'Sep 2023 - Oct 2023',
    points: {
      en: [
        'Rebuilt the NGO landing page to be responsive across desktop, tablet, and mobile, and kept the app updated via Git.',
      ],
      id: [
        'Membangun ulang landing page NGO agar responsif di desktop, tablet, dan mobile, dan menjaga aplikasi tetap terbarui lewat Git.',
      ],
    },
  },
  {
    company: 'Bump Burger',
    place: 'Bandung',
    role: { en: 'Web Developer', id: 'Web Developer' },
    period: 'Oct 2020 - May 2021',
    points: {
      en: [
        'Responsive landing page, feature updates, and a web app presenting items on sale.',
      ],
      id: [
        'Landing page responsif, pembaruan fitur, dan web app untuk menampilkan produk yang sedang promo.',
      ],
    },
  },
]

export const organization = [
  {
    name: 'HMIF, Himpunan Mahasiswa Informatika',
    role: {
      en: 'Head of Research and Technology Department',
      id: 'Kepala Departemen Riset dan Teknologi',
    },
    period: 'Jan 2025 - Dec 2025',
    points: {
      en: [
        'Led 33 members across two divisions and coordinated 19 completed activity entries in 2025.',
        'Guided the team that built and launched an IoT-based Smart TPS at a partner elementary school.',
      ],
      id: [
        'Memimpin 33 anggota di dua divisi dan mengoordinasikan 19 kegiatan yang selesai pada 2025.',
        'Membimbing tim yang membangun dan meluncurkan Smart TPS berbasis IoT di sekolah dasar mitra.',
      ],
    },
  },
  {
    name: 'TEDxITENAS',
    role: { en: 'Website Staff', id: 'Staff Website' },
    period: 'Aug 2025 - Oct 2025',
    points: {
      en: [
        'Built the official event website from scratch and handled hosting, domain, and deployment through the event cycle.',
      ],
      id: [
        'Membangun website resmi acara dari nol dan menangani hosting, domain, serta deployment selama siklus acara.',
      ],
    },
  },
]

export const skills = [
  {
    title: { en: 'Backend and APIs', id: 'Backend dan API' },
    items: ['Laravel', 'PHP', 'FastAPI', 'Node.js', 'REST API design', 'Sanctum auth', 'RBAC', 'WebSocket'],
  },
  {
    title: { en: 'Frontend', id: 'Frontend' },
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Responsive layouts', 'Framer Motion'],
  },
  {
    title: { en: 'Databases', id: 'Database' },
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'Oracle', 'Redis', 'Meilisearch', 'Migrations and seeding'],
  },
  {
    title: { en: 'Linux and deployment', id: 'Linux dan deployment' },
    items: ['Ubuntu server', 'Nginx', 'systemd', 'Bash scripting', 'SSH hardening', 'UFW', 'TLS', 'Cloudflare'],
  },
  {
    title: { en: 'Web security', id: 'Keamanan web' },
    items: ['XSS and SQLi detection', 'Rule-based IDS', 'Payload analysis', 'Log forensics', 'OWASP secure coding', 'TCP/IP'],
  },
  {
    title: { en: 'Tooling', id: 'Peralatan kerja' },
    items: ['Git and GitHub', 'Pull requests', 'Postman', 'VS Code', 'Technical documentation'],
  },
]

export const certifications = [
  { name: 'Cisco Networking Essentials', issuer: 'Cisco' },
  { name: 'Cisco Networking Basics', issuer: 'Cisco' },
  { name: 'Cisco Introduction to Cybersecurity', issuer: 'Cisco' },
  { name: 'Cyber Security Foundation Professional Certificate', issuer: 'CertiProf' },
  { name: 'Fundamentals of Deep Learning', issuer: 'NVIDIA DLI' },
]
