# Portofolio — Moh. Iqbal Kharisma S (Software Engineer)

Website portofolio bilingual (**Indonesia & English**) siap pakai untuk keperluan lamaran kerja, HRD review, maupun kolaborasi proyek.

## Struktur Bersih Proyek
- `index.html` — Struktur halaman semantik & aksesibel (Hero, Profil, Pengalaman, Projek, Skill, Sertifikat, Edukasi, Organisasi, Kontak, Command Palette `⌘K`, dan Modal).
- `css/styles.css` — Token desain Dark/Light mode, aksesibilitas `:focus-visible`, dan layout cetak CV.
- `data/portfolio.js` — Pusat data bilingual (`id` / `en`) mencakup seluruh konten profil, pengalaman, projek, skill, 12 sertifikat, dan edukasi.
- `js/app.js` — Logika interaktif (Switcher `ID/EN`, Theme toggle, Lenis, GSAP ScrollTrigger, Motion, Vanta.js, RoughNotation, Lottie, dan Lightbox Sertifikat).
- `img/` — Foto potret terpusat (`profile-portrait.jpg`), 5 screenshot projek live, dan 12 dokumen sertifikat.

## Cara Mengubah Data
Buka `data/portfolio.js` lalu ubah bagian `LOCALES.id` / `LOCALES.en` atau `SHARED.profile`.

## Cara Menjalankan
Buka langsung `index.html` di browser, atau jalankan server statis lokal di folder ini.
