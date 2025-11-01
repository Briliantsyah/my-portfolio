// Mock data for portfolio - Frontend only implementation

export const personalInfo = {
  name: "Brilliantsyah El-Huda Firdaus Guretno",
  age: "16",
  title: "Full Stack Developer (Siswa SMK)",
  background: "Siswa Kelas 10 SMK - TKJ",
  headline: "Membangun Solusi Digital Komprehensif",
  description: "Saya adalah Full Stack Web Developer in-the-making dan siswa SMK (Kelas 10) jurusan Teknik Komputer dan Jaringan (TKJ). Saya memiliki semangat yang besar dalam merancang dan membangun aplikasi web end-to-end yang efisien, dengan fokus pada logika Back-end (server dan API) sambil tetap memperhatikan pengalaman pengguna yang intuitif di Front-end. Meskipun masih di bangku sekolah, saya aktif membangun proyek-proyek riil untuk menguasai seluruh siklus pengembangan produk—mulai dari system architecture hingga deployment—guna mengasah kemampuan problem-solving teknis saya.",
  email: "brilliantsyah.dev@example.com",
  linkedin: "#",
  github: "#",
  cvUrl: "#"
};

export const skills = {
  frontend: [
    { name: "HTML5 & CSS3", level: "Advanced" },
    { name: "JavaScript (ES6+)", level: "Advanced" },
    { name: "React.js", level: "Intermediate" },
    { name: "Vue.js", level: "Intermediate" },
    { name: "Next.js", level: "Beginner" },
    { name: "Tailwind CSS", level: "Advanced" },
    { name: "Responsive Design", level: "Advanced" }
  ],
  backend: [
    { name: "Node.js", level: "Advanced" },
    { name: "Express.js", level: "Advanced" },
    { name: "Python/Flask", level: "Intermediate" },
    { name: "RESTful API", level: "Advanced" },
    { name: "Socket.io", level: "Intermediate" },
    { name: "Authentication & Authorization", level: "Intermediate" },
    { name: "Serverless Functions", level: "Beginner" }
  ],
  devops: [
    { name: "MongoDB", level: "Advanced" },
    { name: "PostgreSQL", level: "Intermediate" },
    { name: "Git & GitHub", level: "Advanced" },
    { name: "Docker", level: "Beginner" },
    { name: "Vercel/Netlify", level: "Intermediate" },
    { name: "Linux Server", level: "Intermediate" }
  ]
};

export const projects = [
  {
    id: 1,
    title: "Sistem Manajemen Inventaris",
    description: "Platform manajemen inventaris dengan CRUD lengkap untuk tracking barang, stok, dan laporan real-time.",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT Auth", "REST API"],
    problem: "Desain database yang efisien dan implementasi API RESTful untuk operasi CRUD dengan validasi data yang ketat.",
    features: [
      "Autentikasi pengguna dengan JWT",
      "CRUD lengkap untuk inventaris",
      "Filter dan pencarian advanced",
      "Export laporan ke CSV"
    ],
    demoUrl: "#",
    githubUrl: "#",
    category: "Backend-Focused"
  },
  {
    id: 2,
    title: "Aplikasi Nilai Siswa",
    description: "Sistem pengelolaan nilai siswa dengan role-based access control untuk guru dan siswa.",
    stack: ["React.js", "Python", "Flask", "PostgreSQL", "JWT"],
    problem: "Implementasi otentikasi multi-role (admin, guru, siswa) dan otorisasi data berbasis permission yang aman.",
    features: [
      "Login multi-role dengan JWT",
      "Dashboard berbeda per role",
      "Input dan kalkulasi nilai otomatis",
      "Grafik progress siswa"
    ],
    demoUrl: "#",
    githubUrl: "#",
    category: "Full Stack"
  },
  {
    id: 3,
    title: "Forum Diskusi Jaringan",
    description: "Platform forum real-time untuk diskusi teknis jaringan komputer dengan fitur chat langsung.",
    stack: ["Vue.js", "Node.js", "Socket.io", "MongoDB", "WebSocket"],
    problem: "Membangun komunikasi real-time yang stabil menggunakan WebSocket dan Socket.io untuk chat dan notifikasi instant.",
    features: [
      "Chat real-time dengan Socket.io",
      "Thread diskusi dengan replies",
      "Notifikasi instant",
      "Markdown support untuk code"
    ],
    demoUrl: "#",
    githubUrl: "#",
    category: "Real-time App"
  },
  {
    id: 4,
    title: "E-commerce Sederhana",
    description: "Toko online modern dengan static generation untuk performa optimal dan SEO-friendly.",
    stack: ["Next.js", "Serverless API", "Stripe", "MongoDB", "SSG/SSR"],
    problem: "Optimasi kecepatan loading dengan SSG/SSR, lazy loading images, dan implementasi payment gateway.",
    features: [
      "Static Site Generation (SSG)",
      "Server-Side Rendering (SSR)",
      "Shopping cart dengan local storage",
      "Payment gateway integration"
    ],
    demoUrl: "#",
    githubUrl: "#",
    category: "Frontend-Focused"
  }
];

export const contactForm = {
  successMessage: "Pesan Anda berhasil dikirim! Saya akan segera merespons.",
  errorMessage: "Terjadi kesalahan. Silakan coba lagi."
};