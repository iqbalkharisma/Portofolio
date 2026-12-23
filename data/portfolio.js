(function () {
  const SHARED = {
    profile: {
      name: "Moh. Iqbal Kharisma S",
      shortName: "Iqbal Kharisma",
      initials: "MI",
      role: "Software Engineer",
      timezone: "Asia/Jakarta",
      email: "iqbalkharisma02@gmail.com",
      phone: "+62 838-9705-6684",
      photo: "./img/profile-portrait.jpg",
      whatsappUrl: "https://wa.me/6283897056684",
      linkedinUrl: "https://linkedin.com/in/mohiqbalkharismas",
      socials: [
        {
          label: "LinkedIn",
          url: "https://linkedin.com/in/mohiqbalkharismas",
          handle: "in/mohiqbalkharismas",
          icon: "fa-brands fa-linkedin-in"
        },
        {
          label: "Instagram",
          url: "https://www.instagram.com/iqbaalll.ks?igsh=MTNkd2E1aGlraGY3bw==",
          handle: "@iqbaalll.ks",
          icon: "fa-brands fa-instagram"
        },
        {
          label: "YouTube",
          url: "https://youtube.com/@iqbalkharisma.?si=YJi9Ekpg9GgjGllM",
          handle: "@iqbalkharisma.",
          icon: "fa-brands fa-youtube"
        },
        {
          label: "TikTok",
          url: "https://tiktok.com/@iqbalkharisma02",
          handle: "@iqbalkharisma02",
          icon: "fa-brands fa-tiktok"
        },
        {
          label: "WhatsApp",
          url: "https://wa.me/6283897056684",
          handle: "+6283897056684",
          icon: "fa-brands fa-whatsapp"
        },
        {
          label: "Email",
          url: "mailto:iqbalkharisma02@gmail.com",
          handle: "iqbalkharisma02@gmail.com",
          icon: "fa-solid fa-envelope"
        }
      ]
    },

    expLogos: {
      MU: "./img/logos/alfamidi.png",
      MP: "./img/logos/merlynn.png",
      DT: "./img/logos/distanhorti.png",
      AC: "./img/logos/alvern.png",
      RG: "./img/logos/ruangguru.png",
      AP: "./img/logos/aph.png"
    },

    projectBase: {
      "solviq-tech": {
        featured: true,
        year: "2026",
        stack: ["Next.js / React", "Tailwind CSS", "UI/UX", "Vercel"],
        image: "./img/solviq_tech_ui.jpg",
        demoUrl: "https://solviq-tech.vercel.app/",
        repoUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "prediksi-produksi-padi-streamlit": {
        featured: false,
        year: "2025",
        stack: ["Python", "Streamlit", "Pandas & NumPy", "Linear Regression"],
        image: "./img/rice_prediction_ui.png",
        demoUrl: "https://prediksipadi.streamlit.app/",
        repoUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "job-tracker-app": {
        featured: false,
        year: "2025",
        stack: ["React / Next.js", "Dashboard Analytics", "Web App"],
        image: "./img/job_tracker_ui.jpg",
        demoUrl: "https://job-tracker-one-virid.vercel.app/",
        repoUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "rent-car-booking-app": {
        featured: false,
        year: "2025",
        stack: ["Next.js / React", "Booking System", "Tailwind CSS"],
        image: "./img/rent_car_ui.jpg",
        demoUrl: "https://rent-car-kappa-beryl.vercel.app/",
        repoUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "sistem-lost-and-found-hotel": {
        featured: false,
        year: "2026",
        stack: ["Web Development", "HTML/CSS/JS", "SQL Database", "IT Operations"],
        demoUrl: "#kontak",
        repoUrl: "https://linkedin.com/in/mohiqbalkharismas",
        mockupType: "lostfound"
      },
      "undangan-pernikahan-digital": {
        featured: false,
        year: "2024",
        stack: ["HTML & CSS", "JavaScript", "Responsive Design"],
        image: "./img/wedding_invitation_ui.png",
        demoUrl: "https://wedding-invitationn-yudi-ardiansyah-amber.vercel.app/",
        repoUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "backend-api-golang-ai": {
        featured: false,
        year: "2024",
        stack: ["Golang", "REST API", "DBMS / SQL", "Artificial Intelligence"],
        demoUrl: "#kontak",
        repoUrl: "https://linkedin.com/in/mohiqbalkharismas",
        mockupType: "golangapi"
      },
      "website-alpha-pandora-holiday": {
        featured: false,
        year: "2024",
        stack: ["HTML", "CSS", "JavaScript", "Web Optimization"],
        demoUrl: "#kontak",
        repoUrl: "https://linkedin.com/in/mohiqbalkharismas",
        mockupType: "pandoraweb"
      }
    },

    certBase: {
      "msib-ruangguru": {
        date: "2024",
        image: "./img/certificates/Sertifikat Studi Independen Bersertifikat Kampus Merdeka x  Ruangguru Batch 6 - MOH IQBAL KHARISMA S_page-0001.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "golang-web": {
        date: "2024",
        image: "./img/certificates/Aplikasi Berbasis Web dengan Golang.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "golang-ai": {
        date: "2024",
        image: "./img/certificates/Artificial Intelligence menggunakan Golang.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "backend-advanced": {
        date: "2024",
        image: "./img/certificates/Pemrograman Backend Lanjutan dengan Golang.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "backend-basic": {
        date: "2024",
        image: "./img/certificates/Pemrograman Backend Dasar.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "dbms-tech": {
        date: "2024",
        image: "./img/certificates/Sistem Manajemen dan Teknologi Basis Data.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "software-eng": {
        date: "2024",
        image: "./img/certificates/Rekayasa Piranti Lunak.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "core-skills": {
        date: "2024",
        image: "./img/certificates/Keterampilan Inti.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "magang-distan-jabar": {
        date: "2025",
        image: "./img/certificates/Sertifikat Magang Distan Jabar_Moh_Iqbal_Kharisma_S_page-0001.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "sk-magang-kerja": {
        date: "2024",
        image: "./img/certificates/Surat Keterangan Magang Kerja.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "toefl-unjani": {
        date: "2025",
        image: "./img/certificates/Sertificate TOEFL.jpg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      },
      "pramuka-peduli": {
        date: "2018 – 2021",
        image: "./img/certificates/Sertifikat Pramuka Peduli.jpeg",
        verifyUrl: "https://linkedin.com/in/mohiqbalkharismas"
      }
    },

    lottieAssets: {
      orbitSpark: {
        v: "5.7.4",
        fr: 60,
        ip: 0,
        op: 180,
        w: 160,
        h: 160,
        nm: "OrbitSpark",
        ddd: 0,
        assets: [],
        layers: [
          {
            ddd: 0,
            ind: 1,
            ty: 4,
            nm: "CorePulse",
            sr: 1,
            ks: {
              o: { a: 0, k: 90 },
              r: { a: 0, k: 0 },
              p: { a: 0, k: [80, 80, 0] },
              a: { a: 0, k: [0, 0, 0] },
              s: {
                a: 1,
                k: [
                  { t: 0, s: [90, 90, 100], e: [108, 108, 100], i: { x: [0.4, 0.4, 0.4], y: [1, 1, 1] }, o: { x: [0.6, 0.6, 0.6], y: [0, 0, 0] } },
                  { t: 90, s: [108, 108, 100], e: [90, 90, 100], i: { x: [0.4, 0.4, 0.4], y: [1, 1, 1] }, o: { x: [0.6, 0.6, 0.6], y: [0, 0, 0] } },
                  { t: 180 }
                ]
              }
            },
            shapes: [
              {
                ty: "gr",
                nm: "CoreGroup",
                it: [
                  { ty: "el", d: 1, p: { a: 0, k: [0, 0] }, s: { a: 0, k: [34, 34] } },
                  { ty: "fl", c: { a: 0, k: [0.39, 0.4, 0.95, 1] }, o: { a: 0, k: 85 }, r: 1 },
                  { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
                ]
              }
            ],
            ip: 0,
            op: 180,
            st: 0
          },
          {
            ddd: 0,
            ind: 2,
            ty: 4,
            nm: "OrbitDot",
            sr: 1,
            ks: {
              o: { a: 0, k: 100 },
              r: {
                a: 1,
                k: [
                  { t: 0, s: [0], e: [360], i: { x: [0.5], y: [0.5] }, o: { x: [0.5], y: [0.5] } },
                  { t: 180 }
                ]
              },
              p: { a: 0, k: [80, 80, 0] },
              a: { a: 0, k: [0, 0, 0] },
              s: { a: 0, k: [100, 100, 100] }
            },
            shapes: [
              {
                ty: "gr",
                nm: "DotGroup",
                it: [
                  { ty: "el", d: 1, p: { a: 0, k: [48, 0] }, s: { a: 0, k: [11, 11] } },
                  { ty: "fl", c: { a: 0, k: [0.06, 0.73, 0.51, 1] }, o: { a: 0, k: 100 }, r: 1 },
                  { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
                ]
              }
            ],
            ip: 0,
            op: 180,
            st: 0
          },
          {
            ddd: 0,
            ind: 3,
            ty: 4,
            nm: "OuterRing",
            sr: 1,
            ks: {
              o: { a: 0, k: 55 },
              r: {
                a: 1,
                k: [
                  { t: 0, s: [0], e: [360], i: { x: [0.5], y: [0.5] }, o: { x: [0.5], y: [0.5] } },
                  { t: 180 }
                ]
              },
              p: { a: 0, k: [80, 80, 0] },
              a: { a: 0, k: [0, 0, 0] },
              s: { a: 0, k: [100, 100, 100] }
            },
            shapes: [
              {
                ty: "gr",
                nm: "RingGroup",
                it: [
                  { ty: "el", d: 1, p: { a: 0, k: [0, 0] }, s: { a: 0, k: [96, 96] } },
                  {
                    ty: "st",
                    c: { a: 0, k: [0.39, 0.4, 0.95, 1] },
                    o: { a: 0, k: 100 },
                    w: { a: 0, k: 2.5 },
                    d: [
                      { n: "d", nm: "dash", v: { a: 0, k: 10 } },
                      { n: "g", nm: "gap", v: { a: 0, k: 8 } }
                    ]
                  },
                  { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
                ]
              }
            ],
            ip: 0,
            op: 180,
            st: 0
          }
        ]
      },
      successCheck: {
        v: "5.7.4",
        fr: 60,
        ip: 0,
        op: 75,
        w: 120,
        h: 120,
        nm: "SuccessCheck",
        ddd: 0,
        assets: [],
        layers: [
          {
            ddd: 0,
            ind: 1,
            ty: 4,
            nm: "Checkmark",
            sr: 1,
            ks: {
              o: {
                a: 1,
                k: [
                  { t: 10, s: [0], e: [100], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
                  { t: 28 }
                ]
              },
              r: { a: 0, k: 0 },
              p: { a: 0, k: [60, 60, 0] },
              a: { a: 0, k: [0, 0, 0] },
              s: {
                a: 1,
                k: [
                  { t: 10, s: [70, 70, 100], e: [100, 100, 100], i: { x: [0.2, 0.2, 0.2], y: [1, 1, 1] }, o: { x: [0.8, 0.8, 0.8], y: [0, 0, 0] } },
                  { t: 30 }
                ]
              }
            },
            shapes: [
              {
                ty: "gr",
                nm: "CheckGroup",
                it: [
                  {
                    ty: "sh",
                    d: 1,
                    ks: {
                      a: 0,
                      k: {
                        i: [[0, 0], [0, 0], [0, 0]],
                        o: [[0, 0], [0, 0], [0, 0]],
                        v: [[-18, 2], [-5, 15], [20, -14]],
                        c: false
                      }
                    }
                  },
                  {
                    ty: "st",
                    c: { a: 0, k: [0.06, 0.73, 0.51, 1] },
                    o: { a: 0, k: 100 },
                    w: { a: 0, k: 7 },
                    lc: 2,
                    lj: 2
                  },
                  { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
                ]
              }
            ],
            ip: 0,
            op: 75,
            st: 0
          },
          {
            ddd: 0,
            ind: 2,
            ty: 4,
            nm: "Circle",
            sr: 1,
            ks: {
              o: { a: 0, k: 100 },
              r: { a: 0, k: 0 },
              p: { a: 0, k: [60, 60, 0] },
              a: { a: 0, k: [0, 0, 0] },
              s: {
                a: 1,
                k: [
                  { t: 0, s: [60, 60, 100], e: [100, 100, 100], i: { x: [0.2, 0.2, 0.2], y: [1, 1, 1] }, o: { x: [0.8, 0.8, 0.8], y: [0, 0, 0] } },
                  { t: 24 }
                ]
              }
            },
            shapes: [
              {
                ty: "gr",
                nm: "CircleGroup",
                it: [
                  { ty: "el", d: 1, p: { a: 0, k: [0, 0] }, s: { a: 0, k: [84, 84] } },
                  { ty: "fl", c: { a: 0, k: [0.06, 0.73, 0.51, 1] }, o: { a: 0, k: 16 }, r: 1 },
                  { ty: "st", c: { a: 0, k: [0.06, 0.73, 0.51, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 4 } },
                  { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
                ]
              }
            ],
            ip: 0,
            op: 75,
            st: 0
          }
        ]
      }
    }
  };

  const LOCALES = {
    id: {
      meta: {
        title: "Moh. Iqbal Kharisma S — Software Engineer",
        description: "Portofolio Moh. Iqbal Kharisma S — Software Engineer untuk Backend Golang/Python, Web Application, Solusi Data, dan Operasional IT."
      },
      ui: {
        skipLink: "Lewati ke konten utama",
        navAbout: "Profil",
        navExp: "Pengalaman",
        navProjects: "Projek",
        navSkills: "Skill",
        navCerts: "Sertifikat",
        navEdu: "Edukasi",
        navContact: "Hubungi",
        cvBtn: "Ringkasan CV",
        socialPrefix: "Tautan:",
        locationLabel: "Domisili & Waktu Lokal",
        locationValue: "Jakarta & Depok, Indonesia",
        localTimePrefix: "Waktu lokal:",
        expEyebrow: "02 · Pengalaman Kerja",
        expTitle: "Rekam Jejak Profesional",
        expSubtitle: "Pengalaman operasional IT, pengembangan sistem internal, backend engineering, dan data science.",
        projEyebrow: "03 · Projek",
        projTitle: "Karya & Sistem yang Dibangun",
        projSubtitle: "Pilih projek untuk membaca detail masalah, solusi arsitektur, atau kunjungi web live-nya.",
        projFeatured: "Unggulan",
        projCaseStudy: "Studi Kasus",
        projLiveSite: "Website Live",
        projPreviewAlt: "Pratinjau",
        projLiveBadge: "● Live",
        certEyebrow: "05 · Sertifikat",
        certTitle: "Lisensi & Sertifikat",
        certSubtitle: "Klik sertifikat untuk melihat pratinjau dokumen asli dengan fitur perbesar.",
        certShowMore: (n) => `Tampilkan Semua (${n} Sertifikat)`,
        certShowLess: "Tampilkan Lebih Ringkas",
        certOpenFull: "Buka Penuh",
        certPrev: "Sebelumnya",
        certNext: "Berikutnya",
        certIssuedPrefix: "Diterbitkan",
        eduEyebrow: "06 · Edukasi",
        eduTitle: "Pendidikan & Organisasi",
        eduSubtitle: "Latar belakang akademik S1 Informatika dan keterlibatan kepemimpinan organisasi.",
        contactEyebrow: "Kontak",
        contactTitle: "Tertarik berdiskusi atau menjadwalkan interview?",
        contactDesc: "Saya siap dihubungi untuk peluang posisi Software Engineer, Backend Developer, Fullstack Web, maupun IT Support/Officer melalui email, WhatsApp, atau formulir di samping.",
        contactCopyEmail: "Salin Email",
        contactNameLabel: "Nama Anda",
        contactNamePh: "cth. Budi Santoso",
        contactEmailLabel: "Email",
        contactEmailPh: "budi@perusahaan.com",
        contactMsgLabel: "Pesan",
        contactMsgPh: "Sampaikan detail peran, jadwal interview, atau kebutuhan proyek...",
        contactSubmit: "Kirim Pesan",
        contactSuccessTitle: "Pesan Siap Diteruskan",
        contactSuccessDesc: "Klik salah satu jalur di bawah untuk mengirim pesan Anda langsung ke inbox atau WhatsApp saya.",
        contactOpenMail: "Buka Email",
        contactReset: "Kirim Pesan Lain",
        modalProblem: "Masalah",
        modalSolution: "Solusi Teknis",
        modalVisitLive: "Kunjungi Website Live",
        modalDiscuss: "Diskusikan Projek Ini",
        modalLinkedin: "Lihat di LinkedIn",
        cvTitle: "Ringkasan Curriculum Vitae",
        cvPrint: "Cetak / Simpan PDF",
        cvWorkTitle: "Pengalaman Kerja",
        cvEduTitle: "Pendidikan",
        cvOrgTitle: "Organisasi",
        cvCertTitle: (n) => `Sertifikasi (${n})`,
        cmdPlaceholder: "Ketik bagian atau perintah (cth. Pengalaman, Projek, CV, Tema)...",
        cmdEmpty: "Perintah tidak ditemukan.",
        toastEmailCopied: (email) => `Email disalin: ${email}`,
        toastMsgSent: "Pesan siap diteruskan!",
        toastLangChanged: "Bahasa diubah ke Indonesia",
        allCategory: "Semua"
      },
      hero: {
        badge: "Terbuka untuk Full-time · Software Engineer & IT",
        headlineStart: "Software Engineer untuk",
        headlineHighlight: "Backend, Web App,",
        headlineEnd: "& Sistem IT Produksi.",
        subtitle:
          "Lulusan Informatika UNJANI dengan pengalaman membangun API Golang di Ruangguru, aplikasi prediksi data Python di Distan Jabar, web Next.js/React, hingga menjaga operasional IT di 37 gerai ritel dan perhotelan.",
        primaryCta: "Lihat Projek"
      },
      about: {
        eyebrow: "01 · Profil",
        title: "Terbiasa bekerja dari level kode backend hingga troubleshooting langsung di lapangan.",
        paragraphs: [
          "Saya Moh. Iqbal Kharisma S, lulusan S1 Informatika Universitas Jenderal Achmad Yani (2021–2025). Fokus utama saya ada pada pengembangan backend (Golang, Python), aplikasi web, pengolahan database SQL, serta operasional infrastruktur IT.",
          "Kombinasi pengalaman membangun aplikasi dari nol dan menangani kendala teknis nyata—mulai dari 37 gerai ritel di Depok hingga sistem operasional hotel—membuat saya terbiasa mencari akar masalah dengan cepat dan merancang solusi yang rapi serta mudah dirawat tim."
        ],
        highlightedPhrase: "mencari akar masalah dengan cepat",
        stats: [
          { value: "37 Gerai", label: "Infrastruktur IT Dikelola" },
          { value: "8 Projek", label: "Web App & Sistem Internal" },
          { value: "610", label: "Skor TOEFL UNJANI" }
        ],
        principles: [
          { title: "Backend & Data", desc: "Membangun REST API dengan Golang, normalisasi SQL, serta model regresi Python." },
          { title: "Web Siap Pakai", desc: "Mengembangkan antarmuka responsif menggunakan Next.js, React, Streamlit, HTML/CSS/JS." },
          { title: "Keandalan Operasional", desc: "Troubleshooting jaringan LAN/WAN, SQL operasional, hardware POS, dan sistem keamanan." }
        ]
      },
      skills: {
        eyebrow: "04 · Skill",
        title: "Keahlian Teknis & Non-Teknis",
        subtitle: "Ringkasan bahasa pemrograman, stack web, jaringan, serta kemampuan kerja tim sesuai rekam jejak proyek.",
        categories: ["Semua", "Backend & Data", "Web & Database", "Jaringan & Sistem IT", "Soft Skills & Bahasa"],
        items: [
          { name: "Python (Pandas, NumPy, Streamlit)", category: "Backend & Data", level: "Utama" },
          { name: "Golang (REST API & Backend Logic)", category: "Backend & Data", level: "Produksi" },
          { name: "Java & C++", category: "Backend & Data", level: "Menengah" },
          { name: "Struktur Data & Algoritma", category: "Backend & Data", level: "Fondasi" },
          { name: "Multiple Linear Regression (R², MAE, RMSE)", category: "Backend & Data", level: "Data" },
          { name: "Next.js, React & Tailwind CSS", category: "Web & Database", level: "Web App" },
          { name: "HTML, CSS & JavaScript", category: "Web & Database", level: "Utama" },
          { name: "Django & Flask", category: "Web & Database", level: "Framework" },
          { name: "SQL, Normalisasi & Optimasi DBMS", category: "Web & Database", level: "Utama" },
          { name: "LAN/WAN, TCP/IP, Routing & Firewall", category: "Jaringan & Sistem IT", level: "Operasional" },
          { name: "Router, Switch & Keamanan Jaringan", category: "Jaringan & Sistem IT", level: "Operasional" },
          { name: "Administrasi Linux & Windows", category: "Jaringan & Sistem IT", level: "Utama" },
          { name: "Hardware POS, CCTV, Door Lock & SDB", category: "Jaringan & Sistem IT", level: "Lapangan" },
          { name: "Analytical Thinking & Problem Solving", category: "Soft Skills & Bahasa", level: "Soft Skill" },
          { name: "Komunikasi Lintas Tim & Stakeholder", category: "Soft Skills & Bahasa", level: "Soft Skill" },
          { name: "Kepemimpinan & Kerja Tim", category: "Soft Skills & Bahasa", level: "Soft Skill" },
          { name: "Bahasa Indonesia (Native)", category: "Soft Skills & Bahasa", level: "Fasih" },
          { name: "Bahasa Inggris (TOEFL UNJANI: 610)", category: "Soft Skills & Bahasa", level: "Intermediate" }
        ]
      },
      experiences: [
        {
          company: "PT. Midi Utama Indonesia Tbk",
          monogram: "MU",
          role: "IT Support",
          period: "2026",
          type: "Depok · Operasional 37 Gerai",
          summary: "Menjaga uptime sistem dan kelancaran transaksi operasional pada 37 gerai toko di wilayah Depok dengan inspeksi rutin 3–4 toko setiap hari.",
          achievements: [
            "Menangani troubleshooting hardware & software perangkat toko (komputer, printer, mesin POS, dan scanner) beserta instalasi dan maintenance berkala.",
            "Memantau dan memperbaiki jaringan LAN, internet, router, switch, koneksi antarperangkat, serta sistem CCTV keamanan toko.",
            "Melakukan pengecekan database dan query SQL untuk menelusuri kendala aplikasi operasional sekaligus memberi dukungan teknis ke tim gerai."
          ],
          stack: ["SQL Troubleshooting", "LAN / Router / Switch", "POS & Hardware", "CCTV", "IT Operations"]
        },
        {
          company: "Merlynn Park Hotel",
          monogram: "MP",
          role: "IT Officer",
          period: "2026",
          type: "Hospitality IT & Web Internal",
          summary: "Mengelola infrastruktur jaringan dan keamanan sistem hotel serta membangun aplikasi web internal untuk pencatatan barang tamu.",
          achievements: [
            "Merancang dan mengembangkan aplikasi web Penitipan Barang & Lost & Found untuk menertibkan pencatatan, pencarian, dan monitoring status barang.",
            "Mengonfigurasi dan merawat jaringan LAN/WAN, router, switch, firewall, backup data, update sistem, serta antivirus.",
            "Menangani kendala sistem khusus hotel (Room Key/Door Lock & Safe Deposit Box), dokumentasi tiket, aset IT, SOP, dan dukungan teknis tamu/karyawan."
          ],
          stack: ["Web Development", "LAN/WAN & Firewall", "Backup & Security", "Door Lock & SDB", "SOP & Ticketing"]
        },
        {
          company: "Dinas Tanaman Pangan dan Hortikultura Jawa Barat",
          monogram: "DT",
          role: "IT Staff",
          period: "2025",
          type: "Magang · Data & Web App",
          summary: "Mengembangkan model prediksi produksi padi berbasis data cuaca dengan Python dan merilis aplikasi simulasi web interaktif.",
          achievements: [
            "Membangun model prediksi produksi padi menggunakan Multiple Linear Regression berdasarkan curah hujan dan suhu, dievaluasi dengan R², MAE, dan RMSE.",
            "Merilis aplikasi web Streamlit untuk menampilkan hasil prediksi secara real-time sehingga pengguna mudah menjalankan simulasi.",
            "Menjalankan preprocessing data (cleaning, normalisasi, analisis korelasi) menggunakan Pandas dan NumPy serta optimasi performa kode."
          ],
          stack: ["Python", "Streamlit", "Pandas", "NumPy", "Multiple Linear Regression"]
        },
        {
          company: "PT. Alvern Corpora Indonesia",
          monogram: "AC",
          role: "Tutor UTBK",
          period: "2025",
          type: "Pengajar & Penyusun Materi",
          summary: "Membimbing siswa memahami bacaan kritis, strategi membaca cepat, serta penyusunan materi latihan berbasis HOTS.",
          achievements: [
            "Mengajarkan metode analisis teks dan teknik menjawab soal UTBK secara sistematis.",
            "Menyusun bahan ajar dan latihan soal berstandar Higher Order Thinking Skills (HOTS)."
          ],
          stack: ["Komunikasi", "Analisis Kritis", "Kurikulum HOTS", "Mentoring"]
        },
        {
          company: "PT. Ruang Raya Indonesia (Ruangguru)",
          monogram: "RG",
          role: "Backend Engineer",
          period: "2024",
          type: "Studi Independen MSIB Batch 6",
          summary: "Mengimplementasikan arsitektur backend dengan Golang, perancangan basis data, dan integrasi konsep Artificial Intelligence.",
          achievements: [
            "Mengembangkan REST API dan logika server menggunakan Golang dengan menerapkan prinsip Rekayasa Perangkat Lunak.",
            "Merancang serta mengoptimalkan basis data relasional menggunakan konsep Sistem Manajemen Basis Data.",
            "Mengintegrasikan modul Artificial Intelligence ke dalam layanan backend berbasis data."
          ],
          stack: ["Golang", "REST API", "DBMS / SQL", "Rekayasa Perangkat Lunak", "AI Integration"]
        },
        {
          company: "PT. Patih Indo Permai (Alpha Pandora Holiday)",
          monogram: "AP",
          role: "Software Engineer",
          period: "2023",
          type: "Magang · Web Development",
          summary: "Mengembangkan, merawat, dan mengoptimalkan website resmi perusahaan agar responsif serta nyaman diakses pengguna.",
          achievements: [
            "Membangun halaman website perusahaan menggunakan HTML, CSS, dan JavaScript yang responsif di desktop maupun ponsel.",
            "Berkolaborasi menyiapkan konten digital dan materi visual promosi untuk mendukung branding perusahaan.",
            "Menjalankan maintenance dan optimasi rutin guna menjaga kecepatan muat halaman."
          ],
          stack: ["HTML", "CSS", "JavaScript", "Responsive UI", "Web Maintenance"]
        }
      ],
      projects: [
        {
          slug: "solviq-tech",
          category: "Web App",
          role: "Fullstack & UI/UX Engineer",
          title: "SolviQ Tech — Website Agensi Software",
          tagline: "Portal profil layanan software engineering dengan tampilan dark mode modern dan responsif.",
          summary: "Website profil agensi teknologi SolviQ Tech yang dirancang dengan Next.js/React dan Tailwind CSS untuk mempresentasikan layanan pengembangan produk digital secara meyakinkan.",
          problem: "Klien B2B membutuhkan kejelasan layanan teknis, portofolio kapabilitas, dan jalur konsultasi cepat dalam satu halaman yang ringan dibuka.",
          solution: "Membangun tata letak modular dengan hierarki informasi yang jelas, kontras teks tajam, dan alur responsif di perangkat seluler maupun desktop.",
          metrics: [
            { value: "Live", label: "solviq-tech.vercel.app" },
            { value: "Next.js", label: "React & Tailwind CSS" },
            { value: "Responsif", label: "Mobile & Desktop" }
          ]
        },
        {
          slug: "prediksi-produksi-padi-streamlit",
          category: "Data & AI",
          role: "IT Staff · Distan Hortikultura Jabar",
          title: "Aplikasi Prediksi Produksi Padi",
          tagline: "Simulasi proyeksi panen real-time berbasis curah hujan & suhu dengan Python dan Streamlit.",
          summary: "Aplikasi analitik interaktif yang menerjemahkan model Multiple Linear Regression menjadi simulator web bagi pengguna di Dinas Tanaman Pangan dan Hortikultura Jawa Barat.",
          problem: "Dataset cuaca dan historis panen sulit dimanfaatkan secara cepat oleh staf non-teknis jika masih berupa skrip Python mentah.",
          solution: "Membersihkan dan menormalisasi data dengan Pandas & NumPy, memvalidasi model lewat R², MAE, dan RMSE, lalu membungkusnya ke antarmuka web Streamlit.",
          metrics: [
            { value: "Live", label: "prediksipadi.streamlit.app" },
            { value: "R² · RMSE", label: "Evaluasi akurasi model" },
            { value: "Python", label: "Streamlit, Pandas & NumPy" }
          ]
        },
        {
          slug: "job-tracker-app",
          category: "Web App",
          role: "Frontend & Product Engineer",
          title: "Job Tracker App",
          tagline: "Dashboard pelacak lamaran kerja, jadwal wawancara, dan progres pencarian kerja.",
          summary: "Aplikasi web untuk mencatat seluruh riwayat lamaran kerja, memantau tahapan interview, dan melihat ringkasan progres dalam satu dashboard.",
          problem: "Mengelola puluhan lamaran di spreadsheet sering menyulitkan pelacakan status tindak lanjut dan jadwal wawancara.",
          solution: "Merancang antarmuka dashboard interaktif berbasis React/Next.js dengan filter status dan ringkasan statistik lamaran.",
          metrics: [
            { value: "Live", label: "job-tracker-one-virid.vercel.app" },
            { value: "Dashboard", label: "Statistik progres karir" },
            { value: "React", label: "Next.js Web App" }
          ]
        },
        {
          slug: "rent-car-booking-app",
          category: "Web App",
          role: "Frontend & UI Engineer",
          title: "Rent Car Booking App",
          tagline: "Aplikasi pemesanan sewa kendaraan dengan katalog armada dan kalkulasi biaya otomatis.",
          summary: "Sistem reservasi mobil berbasis web yang memudahkan calon penyewa memilih unit kendaraan, durasi sewa, dan melihat estimasi biaya secara instan.",
          problem: "Pemesanan manual lewat chat membutuhkan banyak tanya-jawab berulang hanya untuk memeriksa harga dan ketersediaan armada.",
          solution: "Membangun katalog armada terstruktur menggunakan Next.js dan Tailwind CSS dengan kalkulator durasi sewa responsif.",
          metrics: [
            { value: "Live", label: "rent-car-kappa-beryl.vercel.app" },
            { value: "Booking", label: "Kalkulasi biaya otomatis" },
            { value: "Tailwind", label: "Katalog armada responsif" }
          ]
        },
        {
          slug: "sistem-lost-and-found-hotel",
          category: "Sistem & Backend",
          role: "IT Officer · Merlynn Park Hotel",
          title: "Sistem Penitipan Barang & Lost & Found",
          tagline: "Aplikasi web internal hotel untuk pencatatan, pencarian, dan monitoring barang tamu.",
          summary: "Sistem web yang saya rancang dan bangun selama bertugas sebagai IT Officer di Merlynn Park Hotel untuk menggantikan pencatatan manual barang titipan dan temuan tamu.",
          problem: "Buku catatan manual membuat pencarian barang hilang memakan waktu lama dan menyulitkan verifikasi serah terima antar-shift.",
          solution: "Membuat formulir input terstandar, indeks pencarian berdasarkan tanggal/kategori barang, serta pemantauan status klaim barang secara terpusat.",
          metrics: [
            { value: "Terstruktur", label: "Arsip barang & histori" },
            { value: "Cepat", label: "Pencarian lintas shift" },
            { value: "Internal", label: "Operasional hotel" }
          ]
        },
        {
          slug: "undangan-pernikahan-digital",
          category: "Web App",
          role: "Web Developer",
          title: "Undangan Pernikahan Digital",
          tagline: "Undangan web mobile-first lengkap dengan info acara, galeri foto, dan RSVP tamu.",
          summary: "Website undangan digital yang ringan dibuka melalui tautan pesan instan dengan tata letak rapi, galeri, peta lokasi, dan formulir konfirmasi kehadiran.",
          problem: "Tamu membutuhkan akses cepat detail waktu dan lokasi acara langsung dari ponsel tanpa perlu mengunduh file berat.",
          solution: "Mengembangkan halaman statis responsif menggunakan HTML, CSS, dan JavaScript yang terpasang di Vercel.",
          metrics: [
            { value: "Live", label: "Terpasang di Vercel" },
            { value: "RSVP", label: "Konfirmasi kehadiran" },
            { value: "Mobile", label: "Tata letak responsif" }
          ]
        },
        {
          slug: "backend-api-golang-ai",
          category: "Sistem & Backend",
          role: "Backend Engineer · MSIB Ruangguru",
          title: "Layanan Backend API Golang & Modul AI",
          tagline: "Pengembangan REST API Golang, manajemen DBMS, dan integrasi konsep AI.",
          summary: "Proyek backend selama program MSIB Batch 6 Ruangguru yang mempraktikkan pembangunan API terstruktur dengan Golang, optimasi query database, dan integrasi kecerdasan buatan.",
          problem: "Layanan backend perlu memisahkan logika bisnis, akses database, dan pemrosesan data AI secara rapi agar mudah dirawat.",
          solution: "Menerapkan prinsip Rekayasa Perangkat Lunak dengan struktur handler-service-repository pada Golang serta skema DBMS ternormalisasi.",
          metrics: [
            { value: "Golang", label: "Layanan API terstruktur" },
            { value: "DBMS", label: "Optimasi skema & SQL" },
            { value: "AI", label: "Integrasi modul data" }
          ]
        },
        {
          slug: "website-alpha-pandora-holiday",
          category: "Web App",
          role: "Software Engineer · PT. Patih Indo Permai",
          title: "Website Perusahaan Alpha Pandora Holiday",
          tagline: "Portal perusahaan responsif dan user-friendly untuk branding layanan wisata.",
          summary: "Pengembangan dan maintenance website resmi Alpha Pandora Holiday menggunakan HTML, CSS, dan JavaScript disertai penyesuaian konten promosi digital.",
          problem: "Calon pelanggan membutuhkan informasi paket wisata yang mudah dibaca di perangkat mobile dengan waktu muat halaman yang cepat.",
          solution: "Merancang antarmuka web responsif, merapikan aset gambar promosi, serta melakukan optimasi performa secara berkala.",
          metrics: [
            { value: "Responsif", label: "Ramah layar mobile" },
            { value: "Optimal", label: "Maintenance berkala" },
            { value: "Web", label: "HTML, CSS & JS" }
          ]
        }
      ],
      certificates: [
        {
          id: "msib-ruangguru",
          title: "Studi Independen Kampus Merdeka x Ruangguru Batch 6",
          issuer: "Kemendikbudristek · PT. Ruang Raya Indonesia",
          credentialId: "MSIB Batch 6 · Backend Engineering",
          category: "Backend & Golang",
          description: "Kelulusan program Studi Independen Kampus Merdeka Batch 6 pada jalur Backend Engineering menggunakan Golang."
        },
        {
          id: "golang-web",
          title: "Aplikasi Berbasis Web dengan Golang",
          issuer: "Ruangguru Camp",
          credentialId: "Golang Web Development",
          category: "Backend & Golang",
          description: "Pembangunan aplikasi web dan REST API sisi server menggunakan bahasa pemrograman Golang."
        },
        {
          id: "golang-ai",
          title: "Artificial Intelligence menggunakan Golang",
          issuer: "Ruangguru Camp",
          credentialId: "AI with Golang",
          category: "Backend & Golang",
          description: "Integrasi konsep dan pemrosesan Artificial Intelligence ke dalam layanan backend Golang."
        },
        {
          id: "backend-advanced",
          title: "Pemrograman Backend Lanjutan dengan Golang",
          issuer: "Ruangguru Camp",
          credentialId: "Advanced Backend Golang",
          category: "Backend & Golang",
          description: "Arsitektur layanan backend lanjutan, concurrency, serta pengelolaan request dan middleware dengan Golang."
        },
        {
          id: "backend-basic",
          title: "Pemrograman Backend Dasar",
          issuer: "Ruangguru Camp",
          credentialId: "Basic Backend",
          category: "Backend & Golang",
          description: "Dasar pemrograman sisi server, protokol HTTP, desain endpoint REST, dan logika backend."
        },
        {
          id: "dbms-tech",
          title: "Sistem Manajemen dan Teknologi Basis Data",
          issuer: "Ruangguru Camp",
          credentialId: "DBMS & SQL",
          category: "Database & RPL",
          description: "Perancangan skema relasional, normalisasi data, query SQL, dan pengelolaan sistem basis data."
        },
        {
          id: "software-eng",
          title: "Rekayasa Piranti Lunak",
          issuer: "Ruangguru Camp",
          credentialId: "Software Engineering",
          category: "Database & RPL",
          description: "Penerapan siklus pengembangan perangkat lunak (SDLC), pengujian, dan prinsip arsitektur aplikasi."
        },
        {
          id: "core-skills",
          title: "Keterampilan Inti (Core Skills)",
          issuer: "Ruangguru Camp",
          credentialId: "Core Engineering Skills",
          category: "Database & RPL",
          description: "Komunikasi teknis, kolaborasi tim agile, dan pemecahan masalah dalam proyek pengembangan perangkat lunak."
        },
        {
          id: "magang-distan-jabar",
          title: "Sertifikat Magang — Dinas Tanaman Pangan & Hortikultura Jabar",
          issuer: "Dinas Tanaman Pangan dan Hortikultura Prov. Jawa Barat",
          credentialId: "IT Staff Internship",
          category: "Magang",
          description: "Penyelesaian program magang sebagai IT Staff untuk pengembangan model prediksi produksi padi Python & Streamlit."
        },
        {
          id: "sk-magang-kerja",
          title: "Surat Keterangan Magang Kerja",
          issuer: "PT. Patih Indo Permai (Alpha Pandora Holiday)",
          credentialId: "Software Engineer Internship",
          category: "Magang",
          description: "Surat keterangan resmi penyelesaian magang pada pengembangan dan optimasi website perusahaan."
        },
        {
          id: "toefl-unjani",
          title: "Sertifikat TOEFL — UNJANI Language Center (Score: 610)",
          issuer: "Pusat Bahasa Universitas Jenderal Achmad Yani",
          credentialId: "Score: 610 · Intermediate",
          category: "Bahasa & Prestasi",
          description: "Sertifikat resmi kecakapan Bahasa Inggris dari UNJANI Language Center dengan skor 610."
        },
        {
          id: "pramuka-peduli",
          title: "Sertifikat Sat Giat Pramuka Peduli Kota Sukabumi",
          issuer: "Gerakan Pramuka Kota Sukabumi",
          credentialId: "Sosial & Kepemimpinan",
          category: "Bahasa & Prestasi",
          description: "Keterlibatan aktif pada kegiatan sosial sebagai anggota Sat Giat Pramuka Peduli Kota Sukabumi, Sekretaris Pramuka, dan Duta Satgas Anti Narkoba."
        }
      ],
      education: [
        {
          institution: "Universitas Jenderal Achmad Yani (UNJANI)",
          degree: "S1 Informatika",
          period: "2021 — 2025",
          grade: "Lulusan Informatika · TOEFL UNJANI Score: 610",
          focus: "Mempelajari Rekayasa Perangkat Lunak, Backend System, Cloud Computing, Data Warehouse & Data Mining, Strategi Keamanan Perangkat Lunak, Mobile & Web Programming, serta Struktur Data.",
          highlights: [
            "Mata Kuliah Relevan: Data Warehouse & Data Mining, Proyek Pengembangan Perangkat Lunak, Pengujian Perangkat Lunak, Strategi Keamanan Perangkat Lunak, Cloud Computing, Mobile Programming, Pemrograman Web, Struktur Data."
          ]
        },
        {
          institution: "SMA Negeri 2 Kota Sukabumi",
          degree: "Matematika & Ilmu Pengetahuan Alam (MIPA)",
          period: "2018 — 2021",
          grade: "Juara 1 Archery Tingkat Kota Sukabumi",
          focus: "Jurusan MIPA dengan keterlibatan aktif di organisasi sekolah dan kegiatan sosial tingkat kota.",
          highlights: [
            "Duta Satgas Anti Narkoba, Sekretaris Pramuka, dan anggota Sat Giat Pramuka Peduli Kota Sukabumi."
          ]
        }
      ],
      organizations: [
        {
          role: "Ketua Divisi Content Management",
          organization: "Gerakan Mengajar Desa",
          period: "2023 — 2024",
          points: [
            "Memimpin tim dalam menyusun perencanaan dan strategi konten untuk mendukung program organisasi.",
            "Mengkoordinasi produksi serta jadwal publikasi konten secara konsisten.",
            "Mengelola akun media sosial organisasi agar pesan program tersampaikan dengan jelas."
          ]
        },
        {
          role: "Wakil Ketua",
          organization: "Informatika Football Club",
          period: "2023 — 2024",
          points: [
            "Mengkoordinasikan aktivitas rutin klub dan pengembangan anggota.",
            "Menangani penyelenggaraan acara, penjadwalan latihan, dan kerja sama antaranggota.",
            "Menjaga keterlibatan aktif dan solidaritas tim sepanjang periode kepengurusan."
          ]
        }
      ],
      commands: [
        { label: "Profil & Ringkasan", hint: "01", target: "#about" },
        { label: "Pengalaman Kerja", hint: "02", target: "#experience" },
        { label: "Projek & Karya", hint: "03", target: "#projek" },
        { label: "Skill & Kompetensi", hint: "04", target: "#skill" },
        { label: "Lisensi & Sertifikat", hint: "05", target: "#sertifikat" },
        { label: "Pendidikan & Organisasi", hint: "06", target: "#edukasi" },
        { label: "Buka Ringkasan CV", hint: "CV", action: "cv" },
        { label: "Salin Alamat Email", hint: "Kontak", action: "email" },
        { label: "Ganti Bahasa (ID / EN)", hint: "Bahasa", action: "lang" },
        { label: "Ganti Tema Terang / Gelap", hint: "Tema", action: "theme" }
      ]
    },

    en: {
      meta: {
        title: "Moh. Iqbal Kharisma S — Software Engineer",
        description: "Portfolio of Moh. Iqbal Kharisma S — Software Engineer specializing in Golang/Python Backend, Web Applications, Data Solutions, and IT Operations."
      },
      ui: {
        skipLink: "Skip to main content",
        navAbout: "About",
        navExp: "Experience",
        navProjects: "Projects",
        navSkills: "Skills",
        navCerts: "Certificates",
        navEdu: "Education",
        navContact: "Contact",
        cvBtn: "CV Summary",
        socialPrefix: "Links:",
        locationLabel: "Location & Local Time",
        locationValue: "Jakarta & Depok, Indonesia",
        localTimePrefix: "Local time:",
        expEyebrow: "02 · Experience",
        expTitle: "Professional Track Record",
        expSubtitle: "Hands-on experience across IT operations, internal web systems, backend engineering, and data science.",
        projEyebrow: "03 · Projects",
        projTitle: "Featured Work & Systems",
        projSubtitle: "Select any project to read the problem statement, architecture solution, or visit the live site.",
        projFeatured: "Featured",
        projCaseStudy: "Case Study",
        projLiveSite: "Live Website",
        projPreviewAlt: "Preview",
        projLiveBadge: "● Live",
        certEyebrow: "05 · Certificates",
        certTitle: "Licenses & Certifications",
        certSubtitle: "Click any certificate to inspect the original document in full resolution.",
        certShowMore: (n) => `Show All (${n} Certificates)`,
        certShowLess: "Show Fewer",
        certOpenFull: "Open Full",
        certPrev: "Previous",
        certNext: "Next",
        certIssuedPrefix: "Issued",
        eduEyebrow: "06 · Education",
        eduTitle: "Education & Organizations",
        eduSubtitle: "Bachelor's degree in Informatics and student organization leadership.",
        contactEyebrow: "Contact",
        contactTitle: "Interested in collaborating or scheduling an interview?",
        contactDesc: "Available for Software Engineer, Backend Developer, Fullstack Web, and IT Support/Officer roles via email, WhatsApp, or the contact form.",
        contactCopyEmail: "Copy Email",
        contactNameLabel: "Your Name",
        contactNamePh: "e.g. Budi Santoso",
        contactEmailLabel: "Email",
        contactEmailPh: "budi@company.com",
        contactMsgLabel: "Message",
        contactMsgPh: "Share role details, interview availability, or project requirements...",
        contactSubmit: "Send Message",
        contactSuccessTitle: "Message Ready to Send",
        contactSuccessDesc: "Choose a channel below to send your composed message directly to my inbox or WhatsApp.",
        contactOpenMail: "Open Email",
        contactReset: "Send Another Message",
        modalProblem: "Problem",
        modalSolution: "Technical Solution",
        modalVisitLive: "Visit Live Website",
        modalDiscuss: "Discuss This Project",
        modalLinkedin: "View on LinkedIn",
        cvTitle: "Curriculum Vitae Summary",
        cvPrint: "Print / Save PDF",
        cvWorkTitle: "Work Experience",
        cvEduTitle: "Education",
        cvOrgTitle: "Organizations",
        cvCertTitle: (n) => `Certifications (${n})`,
        cmdPlaceholder: "Type a section or command (e.g. Experience, Projects, CV, Theme)...",
        cmdEmpty: "No matching command found.",
        toastEmailCopied: (email) => `Email copied: ${email}`,
        toastMsgSent: "Message ready to send!",
        toastLangChanged: "Language switched to English",
        allCategory: "All"
      },
      hero: {
        badge: "Open to Full-time · Software Engineer & IT",
        headlineStart: "Software Engineer for",
        headlineHighlight: "Backend, Web Apps,",
        headlineEnd: "& Production IT Systems.",
        subtitle:
          "Informatics graduate from UNJANI with hands-on experience building Golang APIs at Ruangguru, Python data prediction apps at West Java Agriculture Dept., Next.js/React web apps, and managing IT operations across 37 retail stores and hospitality.",
        primaryCta: "View Projects"
      },
      about: {
        eyebrow: "01 · About",
        title: "Comfortable working from backend code down to on-site infrastructure troubleshooting.",
        paragraphs: [
          "I am Moh. Iqbal Kharisma S, an Informatics graduate from Universitas Jenderal Achmad Yani (2021–2025). My core focus covers backend development (Golang, Python), modern web applications, SQL database management, and IT infrastructure operations.",
          "Combining software development with real-world IT troubleshooting—from 37 retail outlets in Depok to hotel systems—trained me to diagnose root causes quickly and deliver clean, maintainable solutions."
        ],
        highlightedPhrase: "diagnose root causes quickly",
        stats: [
          { value: "37 Stores", label: "IT Infrastructure Managed" },
          { value: "8 Projects", label: "Web Apps & Internal Systems" },
          { value: "610", label: "UNJANI TOEFL Score" }
        ],
        principles: [
          { title: "Backend & Data", desc: "Building REST APIs in Golang, SQL normalization, and Python regression models." },
          { title: "Production Web", desc: "Developing responsive interfaces with Next.js, React, Streamlit, and HTML/CSS/JS." },
          { title: "Operational Reliability", desc: "Troubleshooting LAN/WAN networks, operational SQL, POS hardware, and security systems." }
        ]
      },
      skills: {
        eyebrow: "04 · Skills",
        title: "Technical & Core Competencies",
        subtitle: "Programming languages, web frameworks, networking, and teamwork skills backed by real project delivery.",
        categories: ["All", "Backend & Data", "Web & Database", "Networking & IT Systems", "Soft Skills & Languages"],
        items: [
          { name: "Python (Pandas, NumPy, Streamlit)", category: "Backend & Data", level: "Core" },
          { name: "Golang (REST API & Backend Logic)", category: "Backend & Data", level: "Production" },
          { name: "Java & C++", category: "Backend & Data", level: "Intermediate" },
          { name: "Data Structures & Algorithms", category: "Backend & Data", level: "Foundation" },
          { name: "Multiple Linear Regression (R², MAE, RMSE)", category: "Backend & Data", level: "Data" },
          { name: "Next.js, React & Tailwind CSS", category: "Web & Database", level: "Web App" },
          { name: "HTML, CSS & JavaScript", category: "Web & Database", level: "Core" },
          { name: "Django & Flask", category: "Web & Database", level: "Framework" },
          { name: "SQL, Normalization & DBMS Tuning", category: "Web & Database", level: "Core" },
          { name: "LAN/WAN, TCP/IP, Routing & Firewall", category: "Networking & IT Systems", level: "Operations" },
          { name: "Router, Switch & Network Security", category: "Networking & IT Systems", level: "Operations" },
          { name: "Linux & Windows Administration", category: "Networking & IT Systems", level: "Core" },
          { name: "POS Hardware, CCTV, Door Lock & SDB", category: "Networking & IT Systems", level: "On-site" },
          { name: "Analytical Thinking & Problem Solving", category: "Soft Skills & Languages", level: "Soft Skill" },
          { name: "Cross-Team & Stakeholder Communication", category: "Soft Skills & Languages", level: "Soft Skill" },
          { name: "Leadership & Teamwork", category: "Soft Skills & Languages", level: "Soft Skill" },
          { name: "Indonesian (Native)", category: "Soft Skills & Languages", level: "Native" },
          { name: "English (UNJANI TOEFL: 610)", category: "Soft Skills & Languages", level: "Intermediate" }
        ]
      },
      experiences: [
        {
          company: "PT. Midi Utama Indonesia Tbk",
          monogram: "MU",
          role: "IT Support",
          period: "2026",
          type: "Depok · 37-Store Operations",
          summary: "Maintained system uptime and smooth POS transactions across 37 retail outlets in Depok with daily on-site inspections of 3–4 stores.",
          achievements: [
            "Handled hardware and software troubleshooting for store equipment (PCs, printers, POS terminals, scanners) alongside routine installation and maintenance.",
            "Monitored and resolved LAN, internet, router, switch, inter-device connectivity, and CCTV security system issues.",
            "Performed database and SQL checks to support operational application troubleshooting and provided direct technical support to store staff."
          ],
          stack: ["SQL Troubleshooting", "LAN / Router / Switch", "POS & Hardware", "CCTV", "IT Operations"]
        },
        {
          company: "Merlynn Park Hotel",
          monogram: "MP",
          role: "IT Officer",
          period: "2026",
          type: "Hospitality IT & Internal Web",
          summary: "Managed hotel network infrastructure and system security while building an internal web application for guest item tracking.",
          achievements: [
            "Designed and built a web-based Luggage Storage & Lost & Found system to streamline recording, search, and status monitoring.",
            "Configured and maintained LAN/WAN networks, routers, switches, firewalls, data backups, system updates, and antivirus protection.",
            "Resolved hospitality system issues (Room Key/Door Lock & Safe Deposit Box), documented tickets, IT assets, SOPs, and supported staff and guests."
          ],
          stack: ["Web Development", "LAN/WAN & Firewall", "Backup & Security", "Door Lock & SDB", "SOP & Ticketing"]
        },
        {
          company: "West Java Dept. of Food Crops & Horticulture",
          monogram: "DT",
          role: "IT Staff",
          period: "2025",
          type: "Internship · Data & Web App",
          summary: "Built a weather-based rice production prediction model in Python and deployed an interactive web simulation tool.",
          achievements: [
            "Developed a Multiple Linear Regression model predicting rice yield from rainfall and temperature, evaluated using R², MAE, and RMSE.",
            "Built an interactive Streamlit web app to display real-time predictions and let users run custom simulations easily.",
            "Executed data preprocessing (cleaning, normalization, correlation analysis) with Pandas and NumPy while optimizing script performance."
          ],
          stack: ["Python", "Streamlit", "Pandas", "NumPy", "Multiple Linear Regression"]
        },
        {
          company: "PT. Alvern Corpora Indonesia",
          monogram: "AC",
          role: "UTBK Tutor",
          period: "2025",
          type: "Teaching & Curriculum",
          summary: "Guided students in critical reading comprehension, speed-reading strategies, and HOTS-based practice materials.",
          achievements: [
            "Taught systematic text analysis and structured test-taking strategies for university entrance exams.",
            "Prepared instructional materials and practice sets aligned with Higher Order Thinking Skills (HOTS)."
          ],
          stack: ["Communication", "Critical Analysis", "HOTS Curriculum", "Mentoring"]
        },
        {
          company: "PT. Ruang Raya Indonesia (Ruangguru)",
          monogram: "RG",
          role: "Backend Engineer",
          period: "2024",
          type: "MSIB Batch 6 Independent Study",
          summary: "Implemented backend services using Golang, relational database optimization, and Artificial Intelligence integration.",
          achievements: [
            "Built REST APIs and server-side business logic in Golang following Software Engineering best practices.",
            "Managed and tuned relational databases using Database Management System principles.",
            "Integrated Artificial Intelligence concepts into data-driven backend services."
          ],
          stack: ["Golang", "REST API", "DBMS / SQL", "Software Engineering", "AI Integration"]
        },
        {
          company: "PT. Patih Indo Permai (Alpha Pandora Holiday)",
          monogram: "AP",
          role: "Software Engineer",
          period: "2023",
          type: "Internship · Web Development",
          summary: "Developed, maintained, and optimized the company website for responsive usability and brand presentation.",
          achievements: [
            "Built responsive, user-friendly company web pages using HTML, CSS, and JavaScript across desktop and mobile devices.",
            "Collaborated on digital content and promotional visual assets to support company branding.",
            "Conducted ongoing maintenance and performance optimization to keep page loads fast."
          ],
          stack: ["HTML", "CSS", "JavaScript", "Responsive UI", "Web Maintenance"]
        }
      ],
      projects: [
        {
          slug: "solviq-tech",
          category: "Web App",
          role: "Fullstack & UI/UX Engineer",
          title: "SolviQ Tech — Software Agency Website",
          tagline: "Modern dark-mode software engineering agency portal with clean responsive UX.",
          summary: "Corporate profile website for SolviQ Tech built with Next.js/React and Tailwind CSS to showcase software engineering services clearly.",
          problem: "B2B clients needed immediate clarity on technical capabilities, service offerings, and a fast consultation path in a lightweight page.",
          solution: "Built a modular layout with sharp visual hierarchy, high-contrast typography, and responsive flows across mobile and desktop.",
          metrics: [
            { value: "Live", label: "solviq-tech.vercel.app" },
            { value: "Next.js", label: "React & Tailwind CSS" },
            { value: "Responsive", label: "Mobile & Desktop" }
          ]
        },
        {
          slug: "prediksi-produksi-padi-streamlit",
          category: "Data & AI",
          role: "IT Staff · West Java Agriculture Dept.",
          title: "Rice Yield Prediction Web App",
          tagline: "Real-time harvest projection simulator based on rainfall & temperature via Python and Streamlit.",
          summary: "Interactive analytics app turning a Multiple Linear Regression model into an accessible web simulator for staff at the West Java Department of Food Crops & Horticulture.",
          problem: "Climate and historical harvest datasets were hard for non-technical staff to explore quickly when locked inside raw Python scripts.",
          solution: "Cleaned and normalized datasets with Pandas & NumPy, validated via R², MAE, and RMSE, and exposed live sliders in Streamlit.",
          metrics: [
            { value: "Live", label: "prediksipadi.streamlit.app" },
            { value: "R² · RMSE", label: "Model accuracy metrics" },
            { value: "Python", label: "Streamlit, Pandas & NumPy" }
          ]
        },
        {
          slug: "job-tracker-app",
          category: "Web App",
          role: "Frontend & Product Engineer",
          title: "Job Tracker App",
          tagline: "Interactive dashboard to track job applications, interview stages, and career progress.",
          summary: "Web application that helps job seekers organize applications, monitor interview pipelines, and review progress analytics in one place.",
          problem: "Tracking dozens of applications across spreadsheets made follow-ups and interview stage visibility cumbersome.",
          solution: "Designed a React/Next.js dashboard with status filters and visual progress summaries.",
          metrics: [
            { value: "Live", label: "job-tracker-one-virid.vercel.app" },
            { value: "Dashboard", label: "Pipeline analytics" },
            { value: "React", label: "Next.js Web App" }
          ]
        },
        {
          slug: "rent-car-booking-app",
          category: "Web App",
          role: "Frontend & UI Engineer",
          title: "Rent Car Booking App",
          tagline: "Modern car rental booking interface with fleet catalog and instant rate calculation.",
          summary: "Web-based vehicle reservation system enabling customers to browse fleet options, pick rental durations, and view cost estimates instantly.",
          problem: "Manual chat-based reservations caused repetitive back-and-forth just to check unit availability and pricing.",
          solution: "Built a structured fleet catalog in Next.js and Tailwind CSS with an instant duration-based rate calculator.",
          metrics: [
            { value: "Live", label: "rent-car-kappa-beryl.vercel.app" },
            { value: "Booking", label: "Instant rate calculator" },
            { value: "Tailwind", label: "Responsive fleet catalog" }
          ]
        },
        {
          slug: "sistem-lost-and-found-hotel",
          category: "Systems & Backend",
          role: "IT Officer · Merlynn Park Hotel",
          title: "Web Luggage Storage & Lost & Found System",
          tagline: "Internal hotel web app for structured guest item logging, search, and monitoring.",
          summary: "Internal web application built while serving as IT Officer at Merlynn Park Hotel to replace manual paper logs for guest luggage storage and Lost & Found.",
          problem: "Paper logbooks slowed down item lookup and made cross-shift handover verification error-prone.",
          solution: "Created standardized entry forms, fast search indexing by date/category, and centralized claim status tracking.",
          metrics: [
            { value: "Structured", label: "Digital item archive" },
            { value: "Fast", label: "Cross-shift lookup" },
            { value: "Internal", label: "Hotel operations" }
          ]
        },
        {
          slug: "undangan-pernikahan-digital",
          category: "Web App",
          role: "Web Developer",
          title: "Digital Wedding Invitation",
          tagline: "Mobile-first digital invitation featuring event schedule, photo gallery, and guest RSVP.",
          summary: "Lightweight web invitation optimized for instant sharing over messaging apps with clean layout, gallery, venue map, and RSVP form.",
          problem: "Guests needed quick mobile access to schedule and venue directions without downloading heavy files.",
          solution: "Built a responsive static web experience with HTML, CSS, and JavaScript deployed on Vercel.",
          metrics: [
            { value: "Live", label: "Deployed on Vercel" },
            { value: "RSVP", label: "Guest attendance form" },
            { value: "Mobile", label: "Responsive layout" }
          ]
        },
        {
          slug: "backend-api-golang-ai",
          category: "Systems & Backend",
          role: "Backend Engineer · MSIB Ruangguru",
          title: "Golang Backend API & AI Module",
          tagline: "Scalable Golang REST API development, DBMS optimization, and AI integration.",
          summary: "Backend engineering project from Ruangguru MSIB Batch 6 applying structured Golang API design, SQL database tuning, and AI module integration.",
          problem: "Backend services needed clean separation between business logic, database access, and AI data processing.",
          solution: "Implemented handler-service-repository layering in Golang backed by normalized DBMS schemas.",
          metrics: [
            { value: "Golang", label: "Structured API service" },
            { value: "DBMS", label: "Schema & SQL tuning" },
            { value: "AI", label: "Data module integration" }
          ]
        },
        {
          slug: "website-alpha-pandora-holiday",
          category: "Web App",
          role: "Software Engineer · PT. Patih Indo Permai",
          title: "Alpha Pandora Holiday Corporate Site",
          tagline: "Responsive, user-friendly corporate portal supporting travel brand presence.",
          summary: "Developed and maintained the official Alpha Pandora Holiday website using HTML, CSS, and JavaScript alongside promotional content updates.",
          problem: "Prospective customers needed clear, mobile-friendly access to tour packages with fast load times.",
          solution: "Crafted responsive layouts, integrated promotional visual assets, and performed regular performance tuning.",
          metrics: [
            { value: "Responsive", label: "Mobile-friendly UI" },
            { value: "Optimized", label: "Ongoing maintenance" },
            { value: "Web", label: "HTML, CSS & JS" }
          ]
        }
      ],
      certificates: [
        {
          id: "msib-ruangguru",
          title: "Kampus Merdeka Independent Study x Ruangguru Batch 6",
          issuer: "Ministry of Education · PT. Ruang Raya Indonesia",
          credentialId: "MSIB Batch 6 · Backend Engineering",
          category: "Backend & Golang",
          description: "Completed the national Kampus Merdeka Batch 6 Independent Study program specializing in Golang Backend Engineering."
        },
        {
          id: "golang-web",
          title: "Web-Based Applications with Golang",
          issuer: "Ruangguru Camp",
          credentialId: "Golang Web Development",
          category: "Backend & Golang",
          description: "Building structured server-side web applications and REST APIs using Golang."
        },
        {
          id: "golang-ai",
          title: "Artificial Intelligence with Golang",
          issuer: "Ruangguru Camp",
          credentialId: "AI with Golang",
          category: "Backend & Golang",
          description: "Integrating Artificial Intelligence concepts and processing into Golang backend services."
        },
        {
          id: "backend-advanced",
          title: "Advanced Backend Programming with Golang",
          issuer: "Ruangguru Camp",
          credentialId: "Advanced Backend Golang",
          category: "Backend & Golang",
          description: "Advanced backend architecture, concurrency, request handling, and middleware in Golang."
        },
        {
          id: "backend-basic",
          title: "Basic Backend Programming",
          issuer: "Ruangguru Camp",
          credentialId: "Basic Backend",
          category: "Backend & Golang",
          description: "Server-side fundamentals, HTTP protocols, REST endpoint design, and backend logic."
        },
        {
          id: "dbms-tech",
          title: "Database Management Systems & Technology",
          issuer: "Ruangguru Camp",
          credentialId: "DBMS & SQL",
          category: "Database & SE",
          description: "Relational schema design, normalization, SQL querying, and database administration."
        },
        {
          id: "software-eng",
          title: "Software Engineering",
          issuer: "Ruangguru Camp",
          credentialId: "Software Engineering",
          category: "Database & SE",
          description: "Software Development Life Cycle (SDLC), testing practices, and application architecture."
        },
        {
          id: "core-skills",
          title: "Core Engineering Skills",
          issuer: "Ruangguru Camp",
          credentialId: "Core Engineering Skills",
          category: "Database & SE",
          description: "Technical communication, agile team collaboration, and complex problem solving."
        },
        {
          id: "magang-distan-jabar",
          title: "Internship Certificate — West Java Agriculture Dept.",
          issuer: "West Java Dept. of Food Crops & Horticulture",
          credentialId: "IT Staff Internship",
          category: "Internship",
          description: "Official completion of IT Staff internship developing a Python & Streamlit rice yield prediction system."
        },
        {
          id: "sk-magang-kerja",
          title: "Work Internship Verification Letter",
          issuer: "PT. Patih Indo Permai (Alpha Pandora Holiday)",
          credentialId: "Software Engineer Internship",
          category: "Internship",
          description: "Official internship certificate for developing, maintaining, and optimizing the corporate website."
        },
        {
          id: "toefl-unjani",
          title: "TOEFL Certificate — UNJANI Language Center (Score: 610)",
          issuer: "Universitas Jenderal Achmad Yani Language Center",
          credentialId: "Score: 610 · Intermediate",
          category: "Language & Awards",
          description: "Official English proficiency certification from UNJANI Language Center with a score of 610."
        },
        {
          id: "pramuka-peduli",
          title: "Sat Giat Pramuka Peduli Sukabumi Certificate",
          issuer: "Gerakan Pramuka Kota Sukabumi",
          credentialId: "Social & Leadership",
          category: "Language & Awards",
          description: "Recognized for active community service as Sat Giat Pramuka Peduli member, Scout Secretary, and Anti-Narcotics Ambassador."
        }
      ],
      education: [
        {
          institution: "Universitas Jenderal Achmad Yani (UNJANI)",
          degree: "B.Sc. in Informatics (S1 Informatika)",
          period: "2021 — 2025",
          grade: "Informatics Graduate · UNJANI TOEFL Score: 610",
          focus: "Focused on Software Engineering, Backend Systems, Cloud Computing, Data Warehouse & Data Mining, Software Security Strategy, Mobile & Web Programming, and Data Structures.",
          highlights: [
            "Relevant Coursework: Data Warehouse & Data Mining, Software Development Project, Software Testing, Software Security Strategy, Cloud Computing, Mobile Programming, Web Programming, Data Structures."
          ]
        },
        {
          institution: "SMA Negeri 2 Kota Sukabumi",
          degree: "Mathematics & Natural Sciences (MIPA)",
          period: "2018 — 2021",
          grade: "1st Place Archery — Sukabumi City Level",
          focus: "Science track paired with active student leadership and city-level community service.",
          highlights: [
            "Anti-Narcotics Task Force Ambassador, Scout Secretary, and Sat Giat Pramuka Peduli Kota Sukabumi member."
          ]
        }
      ],
      organizations: [
        {
          role: "Head of Content Management Division",
          organization: "Gerakan Mengajar Desa",
          period: "2023 — 2024",
          points: [
            "Led the team in planning and executing content strategies supporting organizational outreach.",
            "Coordinated consistent content production and publishing schedules.",
            "Managed official social media channels to communicate program initiatives clearly."
          ]
        },
        {
          role: "Vice President",
          organization: "Informatika Football Club",
          period: "2023 — 2024",
          points: [
            "Coordinated regular club operations and member development.",
            "Organized club events, training schedules, and cross-member collaboration.",
            "Sustained active participation and team cohesion throughout the term."
          ]
        }
      ],
      commands: [
        { label: "About & Summary", hint: "01", target: "#about" },
        { label: "Work Experience", hint: "02", target: "#experience" },
        { label: "Projects & Work", hint: "03", target: "#projek" },
        { label: "Skills & Competencies", hint: "04", target: "#skill" },
        { label: "Licenses & Certificates", hint: "05", target: "#sertifikat" },
        { label: "Education & Organizations", hint: "06", target: "#edukasi" },
        { label: "Open CV Summary", hint: "CV", action: "cv" },
        { label: "Copy Email Address", hint: "Contact", action: "email" },
        { label: "Switch Language (ID / EN)", hint: "Lang", action: "lang" },
        { label: "Toggle Light / Dark Theme", hint: "Theme", action: "theme" }
      ]
    }
  };

  window.getPortfolioData = function (lang) {
    const code = lang === "en" ? "en" : "id";
    const loc = LOCALES[code];
    return {
      lang: code,
      profile: SHARED.profile,
      lottieAssets: SHARED.lottieAssets,
      meta: loc.meta,
      ui: loc.ui,
      hero: loc.hero,
      about: loc.about,
      skills: loc.skills,
      experiences: loc.experiences.map((e) => Object.assign({}, e, { logo: SHARED.expLogos[e.monogram] || "" })),
      projects: loc.projects.map((p) => Object.assign({}, SHARED.projectBase[p.slug], p)),
      certificates: loc.certificates.map((c) => Object.assign({}, SHARED.certBase[c.id], c)),
      education: loc.education,
      organizations: loc.organizations,
      commands: loc.commands
    };
  };

  window.PORTFOLIO_DATA = window.getPortfolioData("id");
})();
