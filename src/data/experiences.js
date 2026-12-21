import { createAssetUrl } from '@/utils/createAssetUrl'

export const experiences = [
  {
    slug: 'maganghub-pengolah-data-dan-informasi-mkri',
    type: 'internship',
    mediaType: 'activity',
    mediaFit: 'contain',
    role: 'Pengolah Data dan Informasi - Pusat TIK Mahkamah Konstitusi RI',
    company: 'MagangHub Kemnaker (Batch 1, Angkatan 2 Tahun 2026)',
    period: '10 Agu 2026 - Sekarang',
    location: 'Gambir, Jakarta Pusat',
    category: 'Internship',
    images: [
      {
        src: createAssetUrl('images/experiences/certificates/maganghub-mkri-accepted.webp'),
        alt: 'Bukti diterima MagangHub di Pusat TIK Mahkamah Konstitusi RI',
        caption: 'Pengumuman diterima MagangHub MKRI',
      },
      {
        src: createAssetUrl('images/experiences/certificates/maganghub-mkri-status.webp'),
        alt: 'Status Permohonan Magang MagangHub Kemnaker di MK Jakarta',
        caption: 'Status permohonan magang (Diterima)',
      },
    ],
    shortDescription:
      'Mengelola alur pengolahan dan audit kualitas data perkara (PUU & PHPU), serta membangun tiga aplikasi web fullstack internal: SIMADA, Portal Satu Data MKRI, dan Digital Signature MKRI & DSWatch.',
    highlights: [
      'Menyatukan belasan skrip pengolahan dokumen perkara menjadi satu alat interaktif dua tahap dengan fitur lanjut ulang',
      'Melakukan audit dan rekonsiliasi data lintas API, Elasticsearch, dan mesin pencari publik hingga sinkron (contoh: 1.773 data Risalah PUU 2026)',
      'Menerapkan deteksi otomatis dokumen bermasalah serta pembersihan data ganda secara terkendali',
      'Mengembangkan aplikasi web fullstack internal: SIMADA, Portal Satu Data MKRI, serta Digital Signature MKRI & DSWatch',
    ],
    tools: [
      'Python',
      'Elasticsearch',
      'Next.js',
      'NestJS',
      'FastAPI',
      'PostgreSQL',
      'PHP',
      'Tableau',
    ],
    detail: {
      overview:
        'Sebagai Pengolah Data dan Informasi di Pusat TIK Mahkamah Konstitusi RI lewat program MagangHub, pekerjaan saya terbagi di dua fokus: mengelola data perkara (PUU dan PHPU) serta membangun aplikasi web internal. Pada sisi data, saya merapikan pengolahan dokumen perkara dari banyak skrip terpisah menjadi satu alat dua tahap agar hasil ekstraksi bisa dicek dulu sebelum tayang. Pada sisi web, saya membangun SIMADA untuk alur pengadaan, Portal Satu Data MKRI untuk katalog data dan dashboard Tableau, serta Digital Signature MKRI & DSWatch untuk tanda tangan elektronik berbasis Public Key Infrastructure dan pemantauan layanan.',
      responsibilities: [
        'Menyatukan pengolahan harian dan pembersihan duplikat dokumen perkara PUU & PHPU ke dalam satu alat yang bisa dilanjutkan ulang tanpa menimpa koreksi manual',
        'Memeriksa kesesuaian jumlah data antar sumber (API, Elasticsearch, dan mesin pencari publik) sekaligus menandai otomatis dokumen yang datanya belum terbaca lengkap',
        'Membangun tiga aplikasi web internal: SIMADA (Next.js & NestJS), Portal Satu Data MKRI (PHP & Tableau), serta Digital Signature MKRI & DSWatch (React & FastAPI)',
      ],
      impact: [
        'Alur olah dokumen perkara lebih singkat karena selesai dari satu perintah, tanpa edit kode dan ganti tiga skrip terpisah',
        'Data tayang lebih akurat dan sinkron lintas sumber (contoh: Risalah PUU 2026 sama-sama tercatat 1.773 data di Elasticsearch dan mesin pencari publik)',
        'Tiga aplikasi web internal siap mendukung kerja pengadaan, keterbukaan data, tanda tangan elektronik, dan pemantauan layanan di MKRI',
      ],
    },
  },
  {
    slug: 'intern-perhutani-magenta',
    type: 'internship',
    mediaType: 'certificate',
    mediaFit: 'contain',
    role: 'Data Analyst & Systems - Perum Perhutani KPH Banyuwangi Utara',
    company: 'Magang Generasi Bertalenta (MAGENTA)',
    period: 'Mar 2024 - Jun 2024',
    location: 'Banyuwangi, Jawa Timur',
    category: 'Internship',
    image: createAssetUrl('images/experiences/certificates/perhutani-magenta-certificate.webp'),
    imageAlt: 'Sertifikat MAGENTA Perum Perhutani',
    shortDescription:
      'Melakukan data cleaning dengan Excel dan PostgreSQL, membuat visualisasi laporan, dan membantu tim IT memelihara sistem data.',
    highlights: [
      'Membersihkan dan mengolah data operasional memakai Excel dan PostgreSQL',
      'Membuat visualisasi laporan agar tim lebih cepat memantau kondisi lapangan',
      'Bekerja sama dengan tim IT dalam pengembangan dan pemeliharaan database',
      'Merapikan pipeline data untuk kebutuhan pelaporan harian',
    ],
    tools: ['Excel', 'PostgreSQL'],
    certificate: {
      label: 'Sertifikat MAGENTA',
      url: 'https://drive.google.com/file/d/1q62zleu4_IHIvlEUJyr9v7nf5SBlVrG0/view',
    },
    detail: {
      overview:
        'Selama magang MAGENTA di Perum Perhutani KPH Banyuwangi Utara, saya menangani pengolahan data operasional harian. Pekerjaan utamanya mencakup data cleaning, merapikan alur input di Excel dan PostgreSQL, serta membuat visualisasi laporan untuk tim. Selain di depan layar, saya juga ikut kegiatan lapangan seperti pengecekan lahan dan lelang hasil hutan, sehingga saya paham bagaimana angka di database terhubung ke proses bisnis nyata. Di sisi teknis, kolaborasi dengan tim IT membuat saya terbiasa menjaga kualitas data agar siap dipakai sistem.',
      responsibilities: [
        'Mengumpulkan, membersihkan, dan menyiapkan data operasional',
        'Membuat visualisasi laporan untuk memantau kondisi lapangan',
        'Mendukung pengembangan dan pemeliharaan database bersama tim IT',
      ],
      impact: [
        'Tim lebih cepat membaca laporan operasional tanpa harus merekap ulang dari nol',
        'Alur data harian menjadi lebih rapi dan siap dipakai untuk analisis lanjutan',
        'Koordinasi antara kebutuhan data lapangan dan sistem IT berjalan lebih selaras',
      ],
    },
  },
  {
    slug: 'mbkm-sib-data-analytics-zenius',
    type: 'mbkm',
    mediaType: 'certificate',
    mediaFit: 'contain',
    role: 'Data Analytics for Climate Change Resolution and Sustainable Development',
    company: 'Zenius x Kampus Merdeka',
    period: 'Agu 2023 - Des 2023',
    location: 'Jakarta (Remote)',
    category: 'MBKM-SIB',
    image: createAssetUrl('images/experiences/certificates/mbkm-sib-zenius-certificate.webp'),
    imageAlt: 'Sertifikat MBKM-SIB Zenius',
    shortDescription:
      'Studi independen analitik data dengan fokus studi kasus perubahan iklim dan pembangunan berkelanjutan.',
    highlights: [
      'Mengerjakan studi kasus dalam konteks perubahan iklim dan pembangunan berkelanjutan',
      'Melatih cara berpikir kritis saat membaca data dan konteks masalah',
      'Menyusun alur analisis secara lebih runtut melalui pembelajaran terstruktur',
      'Membangun fondasi sebelum masuk ke pengalaman kerja yang lebih praktis',
    ],
    tools: [],
    certificate: {
      label: 'Sertifikat Studi Independen',
      url: 'https://www.linkedin.com/in/alvito-dwinova-permana-90a7b82ab/overlay/Position/2325951044/treasury/?profileId=ACoAAEqw-hoBpjb7XA9CfY5bxB8UNItRwmFw6Rw',
    },
    detail: {
      overview:
        'Pada program Studi Independen Bersertifikat (MBKM-SIB) bersama Zenius, saya mendalami dasar data analytics lewat modul dan studi kasus perubahan iklim serta pembangunan berkelanjutan. Selain mempelajari penggunaan tools analitik, saya berlatih merumuskan masalah bisnis dari data mentah dan menentukan metode analisis yang tepat. Program ini menjadi bekal praktis sebelum saya terjun ke proyek magang.',
      responsibilities: [
        'Mengikuti kelas dan modul data analytics secara penuh',
        'Mengerjakan studi kasus perubahan iklim dan pembangunan berkelanjutan',
        'Melatih analisis kuantitatif dan perumusan rekomendasi berbasis data',
      ],
      impact: [
        'Memperkuat fondasi analisis sebelum masuk ke lingkungan kerja magang',
        'Membiasakan alur kerja analitik yang runtut dari dataset hingga insight',
        'Menambah kesiapan mengerjakan proyek data secara mandiri maupun tim',
      ],
    },
  },
  {
    slug: 'teaching-assistant-gis',
    type: 'academic',
    mediaType: 'activity',
    mediaFit: 'cover',
    role: 'Teaching Assistant',
    company: 'Laboratorium GIS',
    period: 'Agu 2022 - Jun 2023',
    location: 'Universitas Jember',
    category: 'Academic',
    image: createAssetUrl('images/experiences/lab/teaching-assistant-gis.webp'),
    imageAlt: 'Kegiatan Teaching Assistant di Laboratorium GIS',
    shortDescription:
      'Mendampingi praktikum mata kuliah Sistem Operasi dan membantu pemecahan kendala teknis mahasiswa di Laboratorium GIS.',
    highlights: [
      'Mendampingi sesi praktikum mata kuliah Sistem Operasi secara langsung',
      'Menjelaskan konsep dan langkah teknis Sistem Operasi agar mudah diikuti',
      'Membantu troubleshooting selama sesi laboratorium dan menjaga ketertiban kelas',
    ],
    tools: [],
    detail: {
      overview:
        'Sebagai Teaching Assistant untuk mata kuliah Sistem Operasi di Laboratorium GIS Universitas Jember, saya mendampingi mahasiswa selama sesi praktikum dan membantu pemecahan kendala teknis yang muncul saat mengerjakan modul. Fokus utamanya adalah menerjemahkan konsep dasar Sistem Operasi menjadi langkah praktik yang mudah diikuti di kelas. Peran ini membiasakan saya menjelaskan prosedur teknis secara runtut dan memastikan praktikum berjalan sesuai jadwal.',
      responsibilities: [
        'Menjelaskan materi dan langkah kerja praktikum mata kuliah Sistem Operasi kepada mahasiswa',
        'Mendampingi praktik laboratorium dan membantu troubleshooting kendala teknis mahasiswa',
        'Menjaga ketertiban serta kelancaran jadwal pelaksanaan praktikum',
      ],
      impact: [
        'Melatih komunikasi teknis agar lebih jelas saat berdiskusi dengan tim',
        'Membantu sesi praktikum berjalan lancar sesuai modul',
      ],
    },
  },
  {
    slug: 'lab-assistant-smart-agriculture',
    type: 'academic',
    mediaType: 'activity',
    mediaFit: 'cover',
    role: 'Laboratory Assistant',
    company: 'Smart Agriculture Laboratory',
    period: 'Jul 2023 - Mar 2024',
    location: 'Universitas Jember',
    category: 'Academic',
    image: createAssetUrl('images/experiences/lab/laboratory-assistant-smart-agriculture.webp'),
    imageAlt: 'Kegiatan Laboratory Assistant di Smart Agriculture Laboratory',
    shortDescription:
      'Mendukung jalannya praktikum dan mengolah data eksperimen pada studi kasus pertanian cerdas.',
    highlights: [
      'Mendukung jalannya praktikum dan eksperimen di laboratorium',
      'Membantu pengolahan data pada studi kasus pertanian',
      'Menjaga keterkaitan antara konsep teknis dan kebutuhan eksperimen',
    ],
    tools: [],
    detail: {
      overview:
        'Di Smart Agriculture Laboratory, saya mendukung pelaksanaan praktikum serta pengolahan data hasil eksperimen dan sensor pertanian cerdas. Selain aspek teknis, saya memastikan instruksi kerja jelas, pencatatan dataset rapi, dan alur uji coba sesuai dengan skenario riset laboratorium. Peran ini melatih ketelitian saat mengelola data lapangan dan koordinasi dalam tim riset.',
      responsibilities: [
        'Mendukung pelaksanaan praktikum dan uji coba perangkat di laboratorium',
        'Membantu pengolahan serta pencatatan data eksperimen',
        'Menyesuaikan penerapan teknis IoT dengan kebutuhan studi kasus riset',
      ],
      impact: [
        'Pelaksanaan praktikum dan pencatatan hasil eksperimen menjadi lebih rapi',
        'Melatih ketelitian dan kerja kolaboratif pada tim pendukung riset',
      ],
    },
  },
]
