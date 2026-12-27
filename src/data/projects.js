import { createAssetUrl } from '@/utils/createAssetUrl'

const projectImage = (filename) => createAssetUrl(`images/projects/${filename}`)

export const projects = [
  {
    id: 11,
    slug: 'simada-sistem-informasi-manajemen-pengadaan-mkri',
    title: 'SIMADA - Sistem Informasi Manajemen Pengadaan (MagangHub MKRI)',
    category: 'Fullstack',
    displayCategory: 'MagangHub · Mahkamah Konstitusi RI',
    shortDescription:
      'Proyek MagangHub di Mahkamah Konstitusi RI untuk mencatat, memantau, dan mengendalikan siklus pengadaan barang dan jasa dari pengajuan berbasis Master RUP hingga ekspor laporan Excel.',
    overview:
      'SIMADA adalah aplikasi web hasil proyek MagangHub di lingkungan Kepaniteraan dan Sekretariat Jenderal Mahkamah Konstitusi RI. Sistem ini mengembangkan alur kerja dari sistem sebelumnya (SIPADA) mulai dari pengajuan paket berbasis Master RUP, validasi dokumen dinamis sesuai metode pemilihan, estafet posisi berkas multi-unit, hingga dashboard analitik interaktif dan ekspor laporan ke Excel.',
    problem: [
      'Pembagian kewenangan dan estafet berkas lintas unit sebelumnya masih terlalu kaku atau rawan saling timpa, serta belum mendukung penerusan ke beberapa posisi sekaligus dalam satu tahap.',
      'Syarat dokumen perencanaan berbeda di tiap metode pemilihan, sementara satu Nama Paket RUP dapat membawahi banyak Nomor RUP dan paket pengadaan sehingga rawan salah input jika tidak tervalidasi otomatis.',
      'Pemantauan paket aktif, paket yang melewati target BAST, penumpukan berkas per posisi, dan efisiensi kontrak terhadap HPS masih tersebar di beberapa halaman dan rekap manual.',
    ],
    approach: [
      'Menyusun alur 4 tahap berurutan (Perencanaan, Pelaksanaan, Kontrak, Selesai) dengan mekanisme estafet Posisi Berkas yang mendukung pengiriman multi-tujuan beserta riwayat terkelompok dan opsi pembatalan penuh pada pengiriman terakhir.',
      'Memisahkan pengelolaan Master RUP dengan kait multi-Nomor RUP, impor CSV, perhitungan pagu otomatis, serta penguncian tombol lanjut tahap hingga seluruh dokumen wajib sesuai metode pemilihan terpenuhi.',
      'Merangkum metrik pagu, efisiensi terhadap HPS, distribusi posisi berkas, dan daftar paket mendekati target BAST dalam dashboard interaktif Recharts yang terhubung langsung ke filter dan ekspor Excel (.xlsx).',
    ],
    tools: [
      'Next.js',
      'React',
      'TypeScript',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Tailwind CSS',
      'Docker',
    ],
    output:
      'Aplikasi web fullstack SIMADA berbasis Next.js dan NestJS dengan alur 4 tahap pengadaan, Master RUP terintegrasi, impor CSV, validasi dokumen dinamis, dashboard Recharts, dan ekspor laporan ExcelJS (.xlsx).',
    insights:
      'Perancangan bersama alur kerja instansi menunjukkan bahwa sistem pengadaan perlu mengikuti aturan baku sekaligus luwes terhadap koordinasi nyata di kantor. Kombinasi hak akses per role, estafet Posisi Berkas, penguncian transisi tahap, serta pemisahan form bertahap menekan kesalahan catat dan kebingungan pengguna.',
    cover: projectImage('simada-dashboard.webp'),
    links: {},
    caseStudy: {
      heroSummary:
        'Proyek MagangHub di Mahkamah Konstitusi RI yang mengelola siklus pengadaan barang dan jasa dalam satu aplikasi web Next.js dan NestJS, lengkap dengan Master RUP, dokumen dinamis per metode pemilihan, estafet berkas multi-unit, dan ekspor Excel.',
      context: [
        'Pengadaan barang dan jasa di lingkungan instansi melibatkan banyak unit kerja, jenis dokumen, dan persetujuan berjenjang. Tanpa pencatatan terpusat, status terkini sebuah paket, kelengkapan berkas wajib, maupun keberadaan fisik dokumen sering sulit dilacak sehingga koordinasi antara unit kerja, Pejabat Pengadaan/Pokja, dan Kepala UKPBJ menjadi terhambat.',
        'Setiap metode pemilihan seperti E-Purchasing, Pengadaan Langsung, Tender, Seleksi, hingga Swakelola memiliki syarat dokumen yang berbeda. Proyek MagangHub di Mahkamah Konstitusi RI ini dibangun untuk menyimpan arsip dan angka anggaran sekaligus menjaga urutan kerja tetap tertib mengikuti perpindahan berkas di lapangan.',
      ],
      problemHighlights: [
        {
          title: 'Estafet berkas belum jelas',
          description:
            'Satu paket pengadaan berpindah tangan lintas unit dan pejabat. Batas hak mengisi atau meneruskan paket sebelumnya kaku atau rawan saling timpa, serta belum mendukung penerusan multi-tujuan dalam satu tahap.',
          implication:
            'Status penanggung jawab berjalan menjadi kabur ketika berkas harus diteruskan ke beberapa posisi sekaligus.',
        },
        {
          title: 'Dokumen dan relasi RUP rawan tidak sinkron',
          description:
            'Syarat dokumen berbeda di tiap metode pemilihan, sementara satu Nama Paket RUP dapat membawahi banyak Nomor RUP dan beberapa Paket Pengadaan.',
          implication:
            'Tanpa pengisian otomatis dan penguncian tombol lanjut, kesalahan input dan berkas terlewat mudah terjadi.',
        },
        {
          title: 'Monitoring progres masih terpencar',
          description:
            'Pimpinan dan unit kerja perlu mengetahui paket yang masih berjalan, melewati target BAST, menumpuk di meja tertentu, serta efisiensi kontrak dibanding HPS.',
          implication:
            'Rekap manual dan pengecekan lintas halaman memperlambat tindak lanjut operasional.',
        },
      ],
      approachGroups: [
        {
          title: 'Alur 4 Tahap & Estafet Fleksibel',
          description:
            'Proses disederhanakan menjadi 4 tahap berurutan (Perencanaan, Pelaksanaan, Kontrak, Selesai). Pihak yang sedang memegang Posisi Berkas dapat memproses tahap berjalan, dan pengiriman berkas mendukung multi-tujuan dalam satu kali simpan lengkap dengan riwayat terkelompok.',
        },
        {
          title: 'Master RUP & Dokumen Dinamis',
          description:
            'Data induk Nama Paket RUP dikelola terpisah dengan kait multi-Nomor RUP, impor CSV, dan kalkulasi pagu otomatis. Pemilihan Tahun Anggaran dan Nama Paket RUP mengisi data turunan otomatis, lalu tombol lanjut tahap terkunci hingga seluruh syarat dokumen metode pemilihan terpenuhi.',
        },
        {
          title: 'Dashboard Interaktif & Ekspor Excel',
          description:
            'Metrik pagu, efisiensi terhadap HPS, jalur tahapan per posisi berkas, dan paket mendekati target BAST dirangkum dalam dashboard interaktif yang terhubung ke filter daftar paket dan dapat diekspor ke .xlsx memakai ExcelJS.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Arsitektur Alur',
          title: 'Hak akses per role dipadukan dengan estafet berkas',
          description:
            'Pembagian kewenangan statis tidak cukup ketika satu paket harus berpindah lintas unit dalam satu tahap.',
          implication:
            'Mekanisme Posisi Berkas membuat alur tetap tertib tanpa menghambat koordinasi nyata di kantor.',
        },
        {
          eyebrow: 'Validasi Data',
          title: 'Penguncian tahap menekan risiko berkas terlewat',
          description:
            'Daftar dokumen wajib mengikuti matriks metode pemilihan yang diatur Administrator.',
          implication:
            'Pengajuan menjadi lebih konsisten karena transisi tahap tidak bisa dilewati sebelum data dan berkas lengkap.',
        },
        {
          eyebrow: 'Pelaporan',
          title: 'Dashboard dan ekspor terhubung ke filter aktif',
          description:
            'Pengguna tidak perlu menyusun ulang tabel di spreadsheet setiap kali diminta laporan pimpinan.',
          implication:
            'Evaluasi anggaran terhadap HPS dan tindak lanjut BAST bisa dilakukan jauh lebih cepat.',
        },
      ],
      impact: [
        'Transparansi posisi dan tanggung jawab berkas meningkat karena seluruh pihak dapat melihat tahap aktif, pemegang berkas, serta jejak perpindahannya.',
        'Pengajuan dan validasi tahap lebih rapi berkat relasi Master RUP, pengisian otomatis formulir, dan penguncian tombol lanjut sebelum isian penting (HPS, negosiasi, kontrak, BAST) lengkap.',
        'Pemantauan anggaran, efisiensi terhadap HPS, serta paket mendekati tenggat BAST tersedia dalam satu dashboard dengan ekspor Excel (.xlsx).',
      ],
      appPreview: {
        imageSrc: projectImage('simada-dashboard.webp'),
        imageAlt: 'Dasbor Pengadaan SIMADA',
        description:
          'Cuplikan antarmuka utama SIMADA mulai dari dasbor monitoring anggaran dan diagram metode pemilihan, panel cepat semua paket, tabel daftar paket dengan filter dan ekspor Excel, hingga pengaturan master pengadaan dan matriks hak akses peran.',
        images: [
          {
            src: projectImage('simada-dashboard.webp'),
            alt: 'Halaman Dasbor Pengadaan SIMADA',
            label: 'Dasbor Pengadaan',
            caption:
              'Ringkasan total pagu, efisiensi terhadap HPS, progres BAST, jalur 4 tahap pengadaan, serta diagram sebaran paket per metode pemilihan.',
          },
          {
            src: projectImage('simada-semua-paket-drawer.webp'),
            alt: 'Panel samping Semua Paket Pengadaan di Dasbor SIMADA',
            label: 'Panel Semua Paket',
            caption:
              'Tampilan geser cepat dari dasbor untuk mencari paket, melihat tenggat BAST, nilai berjalan, dan membuka detail paket tanpa berpindah halaman.',
          },
          {
            src: projectImage('simada-daftar-paket.webp'),
            alt: 'Halaman Daftar Paket Pengadaan SIMADA',
            label: 'Daftar Paket',
            caption:
              'Tabel seluruh paket pengadaan lengkap dengan filter tahun, tahap, metode, unit kerja, status BAST, posisi berkas terkini, dan ekspor Excel.',
          },
          {
            src: projectImage('simada-master-pengadaan.webp'),
            alt: 'Halaman Master Pengadaan SIMADA',
            label: 'Master Pengadaan',
            caption:
              'Pusat pengelolaan Master Paket RUP (termasuk impor CSV), metode pemilihan penyedia, serta pengaturan matriks syarat dokumen per metode.',
          },
          {
            src: projectImage('simada-penyedia.webp'),
            alt: 'Halaman Daftar Penyedia Barang dan Jasa SIMADA',
            label: 'Daftar Penyedia',
            caption:
              'Katalog rekanan penyedia barang dan jasa lengkap dengan bidang usaha, kualifikasi, penilaian, jumlah paket, dan total nilai kontrak.',
          },
          {
            src: projectImage('simada-manajemen-pengguna.webp'),
            alt: 'Halaman Manajemen Pengguna SIMADA',
            label: 'Manajemen Pengguna',
            caption:
              'Ringkasan pengelolaan akun pengguna per unit kerja serta akses ke pengaturan matriks hak akses setiap peran.',
          },
          {
            src: projectImage('simada-hak-akses-peran.webp'),
            alt: 'Halaman Matriks Hak Akses Peran SIMADA',
            label: 'Matriks Hak Akses',
            caption:
              'Pengaturan izin tambah, lihat, ubah, dan hapus per peran pada setiap tahap pengadaan, fitur, menu sistem, dan cakupan unit kerja.',
          },
        ],
      },
    },
  },
  {
    id: 12,
    slug: 'portal-satu-data-mkri',
    title: 'Portal Satu Data MKRI (MagangHub MKRI)',
    category: 'Fullstack',
    displayCategory: 'MagangHub · Mahkamah Konstitusi RI',
    shortDescription:
      'Proyek MagangHub di Mahkamah Konstitusi RI berupa portal satu pintu untuk katalog data terbuka dan terbatas, dashboard Tableau, jadwal rilis publikasi, serta catatan statistik.',
    overview:
      'Portal Satu Data MKRI adalah proyek MagangHub di Mahkamah Konstitusi RI yang menyatukan katalog data terbuka dan data terbatas antar-instansi, visualisasi interaktif Tableau, kalender rilis publikasi, serta keterangan indikator statistik dalam satu halaman web yang mudah diakses.',
    problem: [
      'Kumpulan data, dashboard Tableau di server terpisah, publikasi PDF, dan catatan indikator statistik tersebar di beberapa tempat sehingga sulit dicari dalam satu alur.',
      'Sebagian data hanya boleh diminta oleh instansi tertentu dan sebagian dashboard hanya untuk jaringan kantor MKRI, sehingga aksesnya perlu dibedakan langsung oleh server.',
      'Data dari sumber luar sering tidak bisa langsung ditampilkan di browser, sedangkan format data bertingkat dan rumus statistik sulit dibaca pengguna umum.',
    ],
    approach: [
      'Membangun portal web ringan berbasis PHP dan katalog JSON yang cepat dibuka, mudah diperbarui secara berkala, dan aman dari akses file langsung.',
      'Menerapkan pembagian akses berlapis di sisi server agar dashboard internal hanya terbuka di jaringan kantor dan data terbatas tidak tampil sebelum diajukan lewat portal pertukaran data pemerintah (SPLP).',
      'Menambahkan pratinjau tabel otomatis agar data bisa langsung dibaca di layar, integrasi tampilan dashboard Tableau, kalender rilis publikasi, serta tampilan rumus statistik yang rapi.',
    ],
    tools: ['PHP Native', 'JavaScript', 'Bootstrap 5', 'Tableau JS API', 'KaTeX', 'Apache'],
    output:
      'Portal web Satu Data MKRI dengan katalog data publik/terbatas/internal, pratinjau tabel otomatis, tampilan dashboard Tableau, kalender rilis publikasi, dan pengaturan akses aman di sisi server.',
    insights:
      'Keterbukaan data mencakup kemudahan memahami isi data saat halaman dibuka. Pratinjau tabel otomatis, keterangan statistik di samping data, serta batas akses terbuka dan terbatas yang jelas membantu masyarakat umum maupun tim pengelola.',
    cover: projectImage('satudata-hero.webp'),
    links: {
      demo: 'https://bagi.mkri.id',
      demoLabel: 'bagi.mkri.id',
    },
    caseStudy: {
      heroSummary:
        'Proyek MagangHub di Mahkamah Konstitusi RI yang menyatukan data terbuka, data terbatas antar-instansi, dashboard Tableau, kalender rilis publikasi, dan informasi statistik dalam satu portal web.',
      context: [
        'Mahkamah Konstitusi menghasilkan beragam data perkara, kegiatan pendidikan konstitusi, dan publikasi statistik berkala. Sebelumnya aset tersebut tersebar di file data terpisah, server Tableau, dokumen PDF, serta catatan statistik.',
        'Melalui proyek MagangHub di Mahkamah Konstitusi RI, portal ini dibangun untuk melayani publik dan instansi terkait sekaligus menjaga batas akses data terbuka, data terbatas, dan dashboard internal secara sederhana.',
      ],
      problemHighlights: [
        {
          title: 'Kanal data dan publikasi terpisah',
          description:
            'File data, visualisasi interaktif, publikasi resmi, dan catatan indikator berada di tempat berbeda.',
          implication:
            'Masyarakat dan peneliti kesulitan menelusuri keterkaitan antar produk data dalam satu pencarian.',
        },
        {
          title: 'Pengendalian akses belum seragam',
          description:
            'Data terbatas ditujukan untuk pertukaran antar-instansi lewat SPLP, sedangkan sebagian dashboard Tableau hanya boleh dibuka dari jaringan kantor MKRI.',
          implication:
            'Perlu penyaringan akses di sisi server agar data sensitif tidak terbuka ke publik.',
        },
        {
          title: 'Data sulit dibaca langsung oleh pengguna umum',
          description:
            'Data dari sumber luar kerap gagal dimuat di browser, sementara format data bertingkat dan rumus indikator terasa teknis.',
          implication: 'Pengguna umum kesulitan melihat isi data sebelum mengunduh file.',
        },
      ],
      approachGroups: [
        {
          title: 'Portal Web Ringan & Katalog Terpusat',
          description:
            'Seluruh halaman dan permintaan data diatur terpusat dengan PHP dan file katalog JSON yang cepat dibaca, mudah diperbarui, dan terlindungi dari akses file yang tidak seharusnya.',
        },
        {
          title: 'Pembagian Akses Publik, Terbatas, dan Internal',
          description:
            'Server menyaring dashboard internal berdasarkan jaringan kantor serta menyembunyikan isi data terbatas agar hanya bisa diajukan melalui portal resmi SPLP.',
        },
        {
          title: 'Pratinjau Tabel, Tableau & Rumus Statistik',
          description:
            'Portal menampilkan isi data langsung sebagai tabel yang rapi, menyematkan dashboard Tableau, menyediakan kalender jadwal rilis, dan merender rumus statistik agar mudah dibaca.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Pengalaman Publik',
          title: 'Pratinjau langsung memudahkan pembacaan data',
          description:
            'Pengguna bisa memeriksa isi tabel terlebih dahulu sebelum memutuskan mengunduh file.',
          implication: 'Portal menjadi lebih praktis bagi masyarakat, peneliti, dan tim internal.',
        },
        {
          eyebrow: 'Keamanan Akses',
          title: 'Penyaringan di server menjaga data terbatas tetap aman',
          description:
            'Batas akses data perlu dikontrol dari sisi server, bukan sekadar disembunyikan di tampilan.',
          implication:
            'Pemisahan akses publik, antar-instansi, dan internal menjadi jauh lebih terkendali.',
        },
        {
          eyebrow: 'Pengelolaan Ringan',
          title: 'Katalog berbasis file cocok untuk rilis berkala',
          description:
            'Daftar data dan jadwal rilis dapat diperbarui dengan cepat tanpa perawatan server database yang rumit.',
          implication:
            'Tim pengelola data bisa lebih fokus menjaga mutu informasi dan ketepatan jadwal rilis.',
        },
      ],
      impact: [
        'Menyatukan katalog data, dashboard Tableau, jadwal rilis kalender, publikasi PDF/infografis, dan catatan statistik dalam satu portal.',
        'Menjaga keamanan data terbatas dan dashboard internal melalui penyaringan akses otomatis di sisi server.',
        'Memudahkan eksplorasi data lewat pratinjau tabel otomatis, kalender interaktif, dan tampilan rumus yang rapi.',
      ],
      appPreview: {
        imageSrc: projectImage('satudata-hero.webp'),
        imageAlt: 'Beranda Portal Satu Data MKRI',
        description:
          'Cuplikan antarmuka Portal Satu Data MKRI (bagi.mkri.id): halaman utama, ringkasan data dan informasi terbaru, katalog dataset dengan filter akses terbuka/terbatas, visualisasi Tableau, serta kalender rilis publikasi.',
        images: [
          {
            src: projectImage('satudata-hero.webp'),
            alt: 'Halaman Utama Portal Satu Data MKRI',
            label: 'Beranda Portal',
            caption:
              'Halaman utama satu pintu dengan ringkasan jumlah dataset terbuka, visualisasi data, dan publikasi statistik resmi Mahkamah Konstitusi RI.',
          },
          {
            src: projectImage('satudata-data-informasi.webp'),
            alt: 'Halaman Data dan Informasi Terbaru Satu Data MKRI',
            label: 'Data & Informasi Terbaru',
            caption:
              'Rangkuman pembaruan terkini untuk dataset, visualisasi interaktif, dan publikasi statistik resmi dalam satu alur baca.',
          },
          {
            src: projectImage('satudata-dataset.webp'),
            alt: 'Halaman Katalog Dataset Satu Data MKRI',
            label: 'Katalog Dataset',
            caption:
              'Pencarian dan pengurutan dataset dengan pemisahan akses terbuka dan terbatas, lengkap dengan periode, tanggal rilis, dan format unduhan JSON/XLSX.',
          },
          {
            src: projectImage('satudata-visualisasi.webp'),
            alt: 'Halaman Visualisasi Data Satu Data MKRI',
            label: 'Visualisasi Data',
            caption:
              'Kumpulan dashboard interaktif berbasis Tableau yang diperbarui berkala, mulai dari arsitektur SPBE hingga perkara konstitusi.',
          },
          {
            src: projectImage('satudata-kalender.webp'),
            alt: 'Halaman Kalender Rilis Publikasi Satu Data MKRI',
            label: 'Kalender Rilis Publikasi',
            caption:
              'Jadwal rilis publikasi statistik dalam tampilan bulanan, tahunan, maupun daftar lengkap dengan filter kategori dan status rilis.',
          },
        ],
      },
    },
  },
  {
    id: 13,
    slug: 'platform-tanda-tangan-elektronik-dan-dswatch-mkri',
    title: 'Digital Signature MKRI & DSWatch (MagangHub MKRI)',
    category: 'Fullstack',
    displayCategory: 'MagangHub · Mahkamah Konstitusi RI',
    shortDescription:
      'Proyek MagangHub di Mahkamah Konstitusi RI untuk pengelolaan tanda tangan elektronik, penandatanganan dokumen PDF, catatan aktivitas, serta pemantauan kestabilan layanan DS BSrE dan DS MKRI (DSWatch).',
    overview:
      'Platform Tanda Tangan Elektronik MKRI dan DSWatch adalah proyek MagangHub di Mahkamah Konstitusi RI untuk mengelola akun dan sertifikat tanda tangan digital berbasis Public Key Infrastructure, menandatangani dokumen PDF secara resmi, mencatat riwayat aktivitas pengguna, serta memantau kondisi layanan DS BSrE dan DS MKRI secara langsung lengkap dengan laporan PDF, Word, dan Excel.',
    problem: [
      'Penerbitan sertifikat digital, impor daftar pengguna dan file sertifikat, penggantian kata sandi sertifikat, serta penandatanganan PDF melibatkan banyak aturan keamanan dan peran (Superadmin, Admin, User) yang rawan gagal jika pengaturannya tidak seragam.',
      'Kondisi layanan DS BSrE dan DS MKRI sebelumnya belum dipantau otomatis sehingga gangguan koneksi atau server lambat sulit terdeteksi sebelum pengguna melapor.',
      'Laporan evaluasi berkala untuk pimpinan masih memakan waktu karena grafik, tabel ringkasan, dan daftar gangguan harus direkap secara manual.',
    ],
    approach: [
      'Mengintegrasikan backend FastAPI, layanan Public Key Infrastructure, dan database PostgreSQL untuk mengelola sertifikat tanda tangan digital, impor massal data pengguna, pembaruan kata sandi sertifikat, penandatanganan PDF, serta pencatatan riwayat aktivitas.',
      'Membangun modul DSWatch yang mengecek kesehatan layanan DS BSrE dan DS MKRI secara berkala dan terpisah, menyimpan riwayat gangguan ke database, serta memperbarui tampilan dashboard secara langsung.',
      'Menyediakan menu laporan dengan pilihan rentang tanggal kalender, pratinjau di layar, dan unduhan langsung dalam format PDF resmi MKRI, Word (.docx), serta Excel (.xlsx) lengkap dengan grafik dan rumus otomatis.',
    ],
    tools: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
    output:
      'Platform web tanda tangan elektronik dan monitoring DSWatch dengan fitur manajemen sertifikat, penandatanganan PDF, riwayat aktivitas, pemantauan langsung, serta ekspor laporan PDF, Word, dan Excel.',
    insights:
      'Pengujian bersama tim infrastruktur menunjukkan bahwa layanan tanda tangan elektronik dan pemantauannya butuh pengaturan server yang rapi dan terpisah antar lingkungan uji dan produksi. Penyajian metrik terpisah per layanan serta pratinjau sebelum ekspor mempercepat koordinasi teknis maupun pelaporan pimpinan.',
    cover: projectImage('ds-dashboard-admin.webp'),
    links: {},
    caseStudy: {
      heroSummary:
        'Proyek MagangHub di Mahkamah Konstitusi RI untuk mengelola sertifikat tanda tangan digital, menandatangani dokumen PDF, mencatat riwayat aktivitas, serta memantau layanan DS BSrE dan DS MKRI secara langsung lengkap dengan ekspor PDF, Word, dan Excel.',
      context: [
        'Layanan tanda tangan elektronik di instansi menuntut keamanan sertifikat digital sekaligus kestabilan layanan saat dipakai setiap hari. Mulai dari penerbitan sertifikat, impor data pengguna, penggantian kata sandi sertifikat, hingga penandatanganan PDF harus berjalan aman dan tercatat rapi.',
        'Pada proyek MagangHub di Mahkamah Konstitusi RI ini, layanan DS BSrE dan DS MKRI juga dilengkapi modul DSWatch agar gangguan server atau koneksi terputus bisa diketahui lebih cepat sebelum mengganggu pekerjaan pengguna.',
      ],
      problemHighlights: [
        {
          title: 'Alur sertifikat dan hak akses perlu aman sekaligus mudah dipakai',
          description:
            'Penerbitan sertifikat digital, impor data massal, dan penandatanganan PDF melibatkan validasi keamanan serta pembagian peran Superadmin, Admin, dan User.',
          implication:
            'Jika pengaturan server dan penyimpanan antar lingkungan tidak konsisten, proses tanda tangan mudah gagal.',
        },
        {
          title: 'Gangguan layanan sulit terdeteksi dini',
          description:
            'Performa DS BSrE dan DS MKRI belum dipantau otomatis dan belum memiliki riwayat gangguan yang tersimpan rapi.',
          implication:
            'Server lambat atau gagal merespons sering baru diketahui setelah pengguna melapor.',
        },
        {
          title: 'Rekap laporan evaluasi memakan waktu',
          description:
            'Tim perlu menyusun laporan resmi instansi dan data pendukung audit tanpa menyatukan dua layanan yang berbeda jalurnya.',
          implication:
            'Membuat grafik, tabel indikator, dan daftar gangguan secara manual memperlambat pelaporan rutin.',
        },
      ],
      approachGroups: [
        {
          title: 'Manajemen Sertifikat, Peran & Tanda Tangan PDF',
          description:
            'Backend FastAPI dan PostgreSQL menangani pembuatan sertifikat digital, impor massal data pengguna dan file sertifikat, pembaruan kata sandi sertifikat, serta penandatanganan PDF dengan catatan aktivitas lengkap.',
        },
        {
          title: 'DSWatch Pemantauan Langsung per Layanan',
          description:
            'Sistem mengecek status layanan DS BSrE dan DS MKRI secara berkala dengan pengaturan terpisah, menyimpan catatan gangguan serta ringkasan harian ke database, dan memperbarui layar monitoring secara langsung.',
        },
        {
          title: 'Pratinjau & Ekspor Multi-Format',
          description:
            'Pengguna dapat memilih rentang tanggal laporan, melihat pratinjau langsung di layar, lalu mengunduhnya dalam format PDF resmi MKRI, Word (.docx), atau Excel (.xlsx) lengkap dengan rumus dan grafik.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Kesiapan Server',
          title: 'Konsistensi pengaturan menentukan kestabilan sistem',
          description:
            'Pengujian hingga tahap staging melibatkan pengecekan folder penyimpanan sertifikat, keamanan kata sandi, dan konfigurasi server.',
          implication:
            'Pemisahan pengaturan antara tahap pengembangan, pengujian, dan produksi memudahkan pelacakan masalah.',
        },
        {
          eyebrow: 'Pemantauan',
          title: 'Data DS BSrE dan DS MKRI harus dipisahkan',
          description:
            'Kedua layanan berjalan di jalur berbeda sehingga tidak tepat disatukan dalam satu angka penilaian.',
          implication:
            'Grafik dan ringkasan yang terpisah membantu tim mendiagnosis gangguan dengan lebih tepat.',
        },
        {
          eyebrow: 'Pelaporan',
          title: 'Pratinjau sebelum unduh mempercepat pengecekan',
          description:
            'Tim dapat memeriksa rentang tanggal dan isi ringkasan langsung di layar sebelum mengunduh file resmi.',
          implication: 'Koordinasi teknis dan pelaporan pimpinan selesai jauh lebih cepat.',
        },
      ],
      impact: [
        'Admin dan pengguna dapat mengelola sertifikat digital, impor data, dan menandatangani PDF dalam satu platform dengan pembagian peran dan catatan aktivitas yang jelas.',
        'Status terkini, tingkat ketersediaan, rata-rata waktu respons, serta riwayat gangguan DS BSrE dan DS MKRI terpantau langsung.',
        'Laporan evaluasi instansi siap dipratinjau dan diunduh sesuai rentang tanggal dalam format PDF, Word (.docx), dan Excel (.xlsx).',
      ],
      appPreview: {
        imageSrc: projectImage('ds-dashboard-admin.webp'),
        imageAlt: 'Dashboard Admin Digital Signature MKRI',
        description:
          'Cuplikan antarmuka Platform Digital Signature MKRI dan DSWatch: ringkasan masa berlaku sertifikat, manajemen akun, impor massal CSV, catatan aktivitas, penandatanganan dokumen PDF, hingga pemantauan langsung layanan DS BSrE dan DS MKRI.',
        images: [
          {
            src: projectImage('ds-dashboard-admin.webp'),
            alt: 'Halaman Dashboard Admin Digital Signature MKRI',
            label: 'Dashboard Admin',
            caption:
              'Ringkasan total pengguna, sertifikat aktif dan kedaluwarsa, daftar sertifikat yang paling cepat berakhir, serta aktivitas terbaru.',
          },
          {
            src: projectImage('ds-pengguna.webp'),
            alt: 'Halaman Daftar Pengguna Digital Signature MKRI',
            label: 'Daftar Pengguna',
            caption:
              'Pengelolaan akun pengguna dan status sertifikat digital lengkap dengan pencarian, filter peran, status sertifikat, dan sisa masa berlaku.',
          },
          {
            src: projectImage('ds-generate-csv.webp'),
            alt: 'Halaman Buat Pengguna Baru via CSV Digital Signature MKRI',
            label: 'Buat Pengguna (CSV)',
            caption:
              'Pembuatan akun dan sertifikat digital secara massal memakai template CSV lengkap dengan ketentuan validasi sebelum data disimpan.',
          },
          {
            src: projectImage('ds-audit-log.webp'),
            alt: 'Halaman Audit Log Digital Signature MKRI',
            label: 'Catatan Aktivitas',
            caption:
              'Riwayat aktivitas penerbitan sertifikat, pembuatan maupun penghapusan akun yang tersimpan rapi dan dapat difilter berdasarkan jenis maupun periode.',
          },
          {
            src: projectImage('ds-dashboard-user.webp'),
            alt: 'Halaman Dashboard User Digital Signature MKRI',
            label: 'Dashboard Pengguna',
            caption:
              'Menampilkan nomor sertifikat resmi, sisa masa berlaku, identitas akun terdaftar, serta pintasan langsung ke penandatanganan dokumen PDF.',
          },
          {
            src: projectImage('ds-kelola-akun.webp'),
            alt: 'Halaman Kelola Akun Digital Signature MKRI',
            label: 'Kelola Akun',
            caption:
              'Pengaturan profil, penerbitan ulang sertifikat, penggantian kata sandi login, dan pembaruan kata sandi sertifikat dalam satu halaman.',
          },
          {
            src: projectImage('ds-tanda-tangan-pdf.webp'),
            alt: 'Halaman Penandatanganan Dokumen PDF Digital Signature MKRI',
            label: 'Tanda Tangan PDF',
            caption:
              'Penandatanganan dokumen PDF dengan pilihan terlihat atau tak terlihat, pratinjau langsung, serta geser dan ubah ukuran posisi tanda tangan.',
          },
          {
            src: projectImage('dswatch-overview.webp'),
            alt: 'Halaman Overview Layanan TTE pada DSWatch',
            label: 'DSWatch Overview',
            caption:
              'Ringkasan pemantauan layanan DS BSrE dan DS MKRI beserta perbandingan waktu respons, persentase keberhasilan, daftar gangguan terbaru, dan riwayat pemeriksaan.',
          },
          {
            src: projectImage('dswatch-bsre.webp'),
            alt: 'Halaman Monitoring DS BSrE pada DSWatch',
            label: 'Monitoring DS BSrE',
            caption:
              'Pemantauan terpisah untuk layanan DS BSrE mencakup tingkat keberhasilan, rata-rata waktu respons, grafik performa, dan daftar gangguan terbaru.',
          },
          {
            src: projectImage('dswatch-mkri.webp'),
            alt: 'Halaman Monitoring DS MKRI pada DSWatch',
            label: 'Monitoring DS MKRI',
            caption:
              'Pemantauan terpisah untuk layanan DS MKRI dengan status terkini, riwayat waktu respons terhadap batas rata-rata, serta catatan gangguan lengkap.',
          },
        ],
      },
    },
  },
  {
    id: 14,
    slug: 'nusanetwatch-multi-site-ha-network-noc-monitoring',
    title: 'NusaNetWatch - Jaringan Enterprise Multi-Gedung & Dashboard NOC',
    category: 'Networking',
    displayCategory: 'Studi Kasus · Network & Infrastructure',
    shortDescription:
      'Studi kasus simulasi perusahaan fintech (PT NusaPay Teknologi Finansial) untuk membangun jaringan 3 gedung yang tahan gangguan (eBGP, OSPF, VRRP), terenkripsi IPSec IKEv2, firewall Zero-Trust, dan dashboard NOC berbasis paket jaringan nyata.',
    overview:
      'NusaNetWatch adalah proyek laboratorium dan aplikasi pemantauan jaringan dengan studi kasus simulasi PT NusaPay Teknologi Finansial (perusahaan fiktif). Topologi 3 gedung dibangun memakai Docker Compose (11 container) dengan routing eBGP + OSPF, redundansi gateway VRRP, terowongan IPSec IKEv2, segmentasi firewall iptables, serta dashboard NOC Python FastAPI yang membaca telemetri langsung tanpa data palsu.',
    problem: [
      'Jalur WAN tunggal dan satu router gateway di kantor cabang menjadi titik rawan kegagalan yang dapat menghentikan transaksi ke Data Center pusat saat ISP atau router bermasalah.',
      'Segmen LAN yang belum disekat membuka celah lateral movement dari perangkat WiFi tamu atau server uji coba menuju sistem pembayaran dan database inti di pusat.',
      'Tanpa pemantauan terpusat, tim IT sulit melacak jalur internet yang sedang aktif saat failover, waktu pemulihan (RTO), maupun jumlah percobaan akses ilegal yang diblokir firewall.',
    ],
    approach: [
      'Merancang topologi hub-and-spoke 3 gedung (HQ Jakarta AS 65001, Cabang 1 AS 65002, Cabang 2 Surabaya AS 65003) dengan Dual-ISP eBGP + OSPF bertimer cepat (1s/3s) serta pasangan router VRRP (keepalived) pada cabang.',
      'Membungkus seluruh lalu lintas antar-gedung dengan IPSec IKEv2 (AES-256-SHA256) di atas IP Loopback, lalu menerapkan firewall iptables untuk memisahkan 4 VLAN cabang dan mengisolasi Ledger DB (10.10.200.10:5432) di HQ.',
      'Membangun dashboard NOC NusaNetWatch (Python FastAPI) di VLAN 10 (NetOps) yang menarik data asli SNMPv2c dan agen telemetri setiap 2 detik, lengkap dengan peta 3D interaktif, inspektor CLI, tombol simulasi failover/serangan, serta ekspor CSV dan cetak PDF.',
    ],
    tools: [
      'Docker',
      'FRRouting (BGP & OSPF)',
      'StrongSwan IPSec',
      'Keepalived (VRRP)',
      'Linux iptables',
      'SNMPv2c',
      'Python (FastAPI)',
      'Cisco IOS',
    ],
    output:
      'Platform laboratorium & pemantauan jaringan NusaNetWatch berbasis Docker Compose (11 container, 3 gedung) dan Python FastAPI, mencakup routing eBGP + OSPF, VRRP HA, IPSec IKEv2, firewall Zero-Trust, dashboard NOC 3D interaktif, ekspor CSV/PDF, skrip uji lab-ctl.sh, serta cetak biru Cisco Packet Tracer (.ios).',
    insights:
      'Pengujian langsung di atas paket jaringan nyata menunjukkan bahwa keandalan jaringan tidak cukup hanya dengan menambah jalur ISP cadangan. Redundansi di level routing (BGP/OSPF), perangkat (VRRP), enkripsi overlay di atas Loopback, serta pemantauan real-time dari VLAN manajemen membuat gangguan jalur maupun percobaan akses ilegal langsung terdeteksi dan terukur.',
    cover: projectImage('nusanetwatch-peta-healthy.webp'),
    links: {
      demo: 'https://nusanet-watch-lx11x88mt-alvitodwips-projects.vercel.app/',
      demoLabel: 'Live Demo',
    },
    caseStudy: {
      heroSummary:
        'Studi kasus simulasi PT NusaPay Teknologi Finansial (perusahaan fiktif) yang mengimplementasikan jaringan 3 gedung High Availability secara nyata dengan FRRouting, StrongSwan IPSec, Keepalived VRRP, Linux iptables, SNMPv2c, dan dashboard NOC Python FastAPI.',
      context: [
        'Perusahaan teknologi finansial dengan kantor cabang yang mengakses sistem pembayaran inti di Data Center pusat membutuhkan jaringan yang tetap menyala, aman, dan terpantau setiap saat. Pada praktiknya, banyak jaringan kantor masih bergantung pada satu jalur internet, satu router gateway, serta segmen LAN yang mencampur perangkat staf, server uji coba, dan WiFi tamu.',
        'NusaNetWatch dirancang untuk membangun topologi 3 gedung yang tahan gangguan, terenkripsi antar-gedung, dan memiliki dashboard NOC yang membaca kondisi paket jaringan secara langsung.',
        'Catatan konteks proyek: PT NusaPay Teknologi Finansial merupakan perusahaan fiktif (studi kasus simulasi) untuk memodelkan skenario jaringan perusahaan fintech/payment gateway. Layanan aplikasinya (HQ Payment API dan Ledger DB) disimulasikan dengan server HTTP ringan di dalam lab. Namun, seluruh sistem jaringan dan pemantauannya berjalan nyata: pertukaran rute oleh daemon FRRouting (bgpd & ospfd) dan Keepalived (VRRP), enkripsi antar-gedung oleh StrongSwan IPSec (IKEv2 AES-256), pemblokiran paket oleh kernel Linux iptables (penghitung pkts/bytes langsung dari kernel), serta telemetri dashboard dari SNMPv2c (snmpd), vtysh, swanctl, dan ICMP ping setiap 2 detik—bukan data tiruan.',
      ],
      problemHighlights: [
        {
          title: 'Single point of failure di WAN dan gateway',
          description:
            'Putusnya ISP utama atau matinya satu router cabang bisa menghentikan operasional tim keuangan dan akses ke kantor pusat.',
          implication:
            'Dibutuhkan jalur internet cadangan dan router cadangan yang mengambil alih secara otomatis.',
        },
        {
          title: 'Risiko lateral movement antar-segmen',
          description:
            'Jaringan kantor tanpa sekat membuka celah bagi perangkat WiFi tamu atau server staging/sandbox untuk menjangkau sistem pembayaran dan database inti di Data Center pusat.',
          implication: 'Akses langsung lintas VLAN menuju database pusat wajib diblokir.',
        },
        {
          title: 'Minimnya visibilitas operasional dan laporan SLA',
          description:
            'Tim IT kesulitan memastikan jalur aktif saat failover, lama waktu pemulihan (RTO), serta jumlah percobaan akses ilegal tanpa pemantauan terpusat.',
          implication: 'Audit insiden dan pelaporan SLA menjadi lambat dan rawan terlewat.',
        },
      ],
      approachGroups: [
        {
          title: 'Arsitektur 3 Gedung Hub-and-Spoke (BGP, OSPF & VRRP HA)',
          description:
            'Menghubungkan Gedung 1 (HQ Jakarta AS 65001) ke Gedung 2 (Cabang 1 AS 65002) dan Gedung 3 (Cabang 2 Surabaya AS 65003). Jalur Dual-ISP diatur eBGP + OSPF bertimer cepat (1s/3s) untuk failover di bawah 5 detik, sementara Cabang 1 memakai rtr-branch-1 (Master) dan rtr-branch-2 (Backup) berbasis VRRP (keepalived).',
        },
        {
          title: 'Enkripsi IPSec IKEv2 & Segmentasi Firewall 3-Tier',
          description:
            'Lalu lintas antar-gedung dibungkus tunnel IPSec IKEv2 (AES-256-SHA256) di atas IP Loopback agar sesi tidak putus saat jalur WAN berganti. Aturan iptables memisahkan 4 VLAN cabang (NetOps, Staff, Sandbox, Guest) dan mengisolasi Tier-3 Ledger DB (10.10.200.10:5432) di HQ hanya untuk App Tier.',
        },
        {
          title: 'Dashboard NOC Interaktif, Peta 3D & Laporan SLA',
          description:
            'Server NusaNetWatch di VLAN 10 (NetOps) menarik data asli via SNMPv2c dan agen telemetri setiap 2 detik, lalu menampilkannya di antarmuka 3 kolom dengan peta 3D 3 gedung, inspektor CLI (BGP, OSPF, IPSec, Routing), tombol uji failover/serangan, serta ekspor CSV dan cetak PDF.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Arsitektur Alur',
          title: 'Redundansi berlapis di WAN dan gateway cabang',
          description:
            'Pemisahan peran eBGP/OSPF di sisi WAN dan VRRP di sisi LAN menjaga koneksi tetap hidup saat ISP-A putus atau router utama dialihkan.',
          implication:
            'Penempatan endpoint IPSec pada IP Loopback menjaga terowongan tetap aktif tanpa negosiasi ulang dari nol saat jalur internet berpindah.',
        },
        {
          eyebrow: 'Keamanan',
          title: 'Zero-Trust antar-VLAN dan isolasi database pusat',
          description:
            'Aturan firewall stateful di cabang (FW-02, FW-03, FW-99) dan di HQ (HQ_DB_LATERAL_DROP) menghentikan trafik ilegal langsung di router.',
          implication:
            'Setiap paket terblokir tercatat oleh penghitung kernel iptables sehingga dapat diaudit langsung dari dashboard maupun CLI.',
        },
        {
          eyebrow: 'Pelaporan',
          title: 'Telemetri asli terhubung ke riwayat insiden dan ekspor SLA',
          description:
            'Administrator tidak perlu mengumpulkan log secara manual dari tiap router saat terjadi gangguan atau audit jaringan.',
          implication:
            'Waktu failover (RTO), tren latensi RTT, persentase SLA sesi, dan rincian blokir keamanan langsung dirangkum dalam laporan CSV maupun cetak PDF.',
        },
      ],
      impact: [
        'Ketersediaan jaringan antar-gedung terjaga dengan perpindahan jalur Dual-ISP otomatis dalam ~1–2 detik (< 5 detik) dan redundansi gateway VRRP tanpa memutus sesi IPSec yang berjalan.',
        'Isolasi jaringan terbukti efektif: akses dari VLAN 40 (Guest), VLAN 30 (Sandbox), dan percobaan akses langsung ke Ledger DB di HQ terblokir 100% serta tercatat akurat di audit firewall.',
        'Pemantauan multi-gedung, inspeksi status router (BGP, OSPF, IPSec), simulasi failover/keamanan dari UI, dan pelaporan SLA terpusat dalam aplikasi Docker ringan (arm64/amd64) lengkap dengan konfigurasi Cisco IOS untuk Packet Tracer.',
      ],
      appPreview: {
        imageSrc: projectImage('nusanetwatch-peta-healthy.webp'),
        imageAlt: 'Dashboard NOC NusaNetWatch Peta 3 Gedung',
        description:
          'Cuplikan antarmuka NusaNetWatch: peta topologi 3 gedung kondisi normal, simulasi failover ISP dan VRRP, grafik latensi RTT, riwayat kejadian, inspektor CLI router langsung, serta detail setiap router dan tunnel IPSec.',
        images: [
          {
            src: projectImage('nusanetwatch-peta-healthy.webp'),
            alt: 'Peta 3 Gedung NusaNetWatch kondisi normal',
            label: 'Peta 3 Gedung (Normal)',
            caption:
              'Topologi 3 gedung dalam kondisi normal: jalur ISP-A aktif, terowongan IPSec IKEv2 terhubung, rtr-branch-1 menjadi VRRP Master, dan SLA 100%.',
          },
          {
            src: projectImage('nusanetwatch-failover-isp.webp'),
            alt: 'Simulasi failover ISP-A ke ISP-B di NusaNetWatch',
            label: 'Failover ISP-A ke ISP-B',
            caption:
              'Saat ISP-A diputus, trafik otomatis berpindah ke jalur cadangan ISP-B dengan latensi 0,31 ms dan SLA tetap terjaga di 100%.',
          },
          {
            src: projectImage('nusanetwatch-vrrp-failover.webp'),
            alt: 'Simulasi failover VRRP pada Cabang 1',
            label: 'Failover VRRP',
            caption:
              'Pengalihan peran rtr-branch-1 ke BACKUP sehingga gateway cabang berpindah ke router cadangan rtr-branch-2 tanpa menghentikan pemantauan.',
          },
          {
            src: projectImage('nusanetwatch-kecepatan-respon.webp'),
            alt: 'Tab Kecepatan dan Respon di NusaNetWatch',
            label: 'Kecepatan & Respon',
            caption:
              'Grafik tren latensi RTT menuju HQ Payment API beserta status dan trafik RX/TX (kbps) setiap interface router cabang.',
          },
          {
            src: projectImage('nusanetwatch-riwayat-kejadian.webp'),
            alt: 'Tab Riwayat Kejadian di NusaNetWatch',
            label: 'Riwayat Kejadian',
            caption:
              'Catatan insiden failover WAN (RTO 2 detik), perpindahan VRRP HA, simulasi serangan HQ_DB_LATERAL_DROP, dan hasil uji koneksi.',
          },
          {
            src: projectImage('nusanetwatch-status-router-live.webp'),
            alt: 'Tab Status Router Live BGP Summary di NusaNetWatch',
            label: 'Status Router Live',
            caption:
              'Inspektor keluaran CLI langsung dari router untuk memantau BGP Summary, OSPF Neighbors, IPSec IKEv2 SA, dan tabel routing.',
          },
          {
            src: projectImage('nusanetwatch-detail-branch-2.webp'),
            alt: 'Panel detail router cadangan rtr-branch-2 sebagai VRRP Master',
            label: 'Detail rtr-branch-2',
            caption:
              'Detail router cadangan Cabang 1 saat mengambil alih peran VRRP Master lengkap dengan status ASN BGP, tetangga OSPF, dan keenam interface.',
          },
          {
            src: projectImage('nusanetwatch-detail-sby.webp'),
            alt: 'Panel detail router Cabang 2 Surabaya',
            label: 'Detail rtr-sby',
            caption:
              'Informasi Gedung 3 (Cabang 2 Surabaya, AS 65003) mencakup alamat Loopback 10.254.0.4/32 dan status terowongan IPSec menuju HQ.',
          },
          {
            src: projectImage('nusanetwatch-detail-hq.webp'),
            alt: 'Panel detail router inti pusat Jakarta',
            label: 'Detail rtr-hq',
            caption:
              'Ringkasan router inti Jakarta (AS 65001), IP Loopback, jumlah blokir akses ilegal ke DB (6 paket), serta status interface WAN dan App Tier.',
          },
          {
            src: projectImage('nusanetwatch-detail-ipsec.webp'),
            alt: 'Panel parameter terowongan IPSec IKEv2',
            label: 'Tunnel IPSec IKEv2',
            caption:
              'Status terowongan terenkripsi ESTABLISHED dengan cipher IKEv2 AES256-SHA256 beserta volume paket TX dan RX terenkripsi.',
          },
          {
            src: projectImage('nusanetwatch-detail-hq-payment.webp'),
            alt: 'Panel detail HQ Payment API pada App Tier',
            label: 'HQ Payment API',
            caption:
              'Pemantauan endpoint pembayaran pusat 10.10.100.10:8080 (App Tier) dengan status HTTP 200 OK dan latensi 0,33 ms.',
          },
        ],
      },
    },
  },
  {
    id: 15,
    slug: 'cungking-shoescleaning-kasir-booking-keuangan',
    title: 'Cungking.Shoescleaning - Sistem Kasir, Booking & Keuangan',
    category: 'Fullstack',
    displayCategory: 'Proyek Nyata · Operasional UMKM',
    shortDescription:
      'Aplikasi web nyata untuk studio cuci sepatu Cungking.Shoescleaning yang mengelola booking mandiri pelanggan, operasional kasir 4 tahap, pelacakan status cucian real-time, HPP per treatment, hingga tutup buku periode dan bagi hasil owner.',
    overview:
      'Cungking.Shoescleaning adalah aplikasi web SPA berbasis TypeScript, Vite, dan Firebase yang dipakai untuk kebutuhan operasional nyata studio cuci sepatu. Sistem ini menghubungkan sisi pelanggan (katalog, booking, pantau pesanan) dengan panel kasir dan owner (konfirmasi pesanan, HPP per treatment, cek fisik uang cash, tutup buku periode tanggal 13–12, serta bagi hasil owner) secara real-time antar perangkat.',
    problem: [
      'Pesanan pelanggan (termasuk pilihan titik drop mitra, foto kondisi awal, dan bukti transfer DP/lunas) sebelumnya dicatat manual lewat chat sehingga rawan terlewat, sementara pelanggan tidak bisa memantau progres sepatunya sendiri.',
      'Perubahan layanan di tengah pengerjaan atau pelunasan sisa DP berisiko menimbulkan selisih dan penyerahan sepatu sebelum lunas jika tidak ada penguncian tahap, ditambah pesanan mendekati deadline sulit terpantau cepat.',
      'Perhitungan HPP tiap treatment, pengeluaran talangan (reimburse), cicilan alat, pengecekan uang cash fisik di laci vs catatan sistem, dan bagi hasil owner setiap siklus tanggal 13–12 masih memakan waktu di spreadsheet terpisah.',
    ],
    approach: [
      'Membangun alur client site (/, /booking, /pantau) dengan pilihan jemput alamat atau titik drop mitra terhubung Google Maps, kompresi foto otomatis ke WebP, serta alur admin 4 tahap (Masuk, Dicuci, Selesai, Diambil) lengkap dengan penguncian status belum lunas dan template follow-up WhatsApp otomatis.',
      'Menyediakan menu Master Data terpusat untuk layanan, tarif, estimasi hari, titik drop mitra, karyawan, tampilan nota, dan rincian HPP per treatment (harga beli, takaran pakai, tenaga kerja, overhead), lengkap dengan impor massal Excel (.xlsx), CSV Google Sheets, maupun JSON.',
      'Merancang ringkasan keuangan per periode (tanggal 13–12) yang menghitung omzet, laba bersih setelah HPP dan pengeluaran riil, piutang, fitur Cek Fisik Uang Cash, generator Nota PNG otomatis, serta pencatatan Tutup Buku untuk penggajian dan bagi hasil owner.',
    ],
    tools: ['TypeScript', 'Firebase Auth', 'Cloud Firestore'],
    output:
      'Aplikasi web SPA Cungking.Shoescleaning berbasis TypeScript, Vite, dan Firebase dengan halaman publik pelanggan (Welcome, Booking, Pantau), panel kasir dan admin multi-perangkat, manajemen Master & HPP treatment, impor .xlsx/.csv, generator Nota PNG, serta laporan tutup buku periode yang di-deploy ke Vercel.',
    insights:
      'Digitalisasi operasional UMKM jasa cuci sepatu perlu menyeimbangkan kecepatan input di kasir dengan ketertiban alur kas dan pengerjaan. Pemisahan client site dan admin site, validasi pelunasan sebelum serah terima, serta pembukuan berbasis periode tutup buku membuat operasional harian lebih terkendali tanpa membebani tim.',
    cover: projectImage('cungking-dashboard-admin.webp'),
    links: {
      demo: 'https://cungkingshoescleaning.vercel.app',
      demoLabel: 'Live Demo',
    },
    caseStudy: {
      heroSummary:
        'Implementasi nyata (bukan proyek simulasi) untuk studio cuci sepatu Cungking.Shoescleaning berbasis TypeScript, Vite, dan Firebase—menyatukan booking pelanggan, kasir, HPP per treatment, cek fisik uang cash, dan tutup buku periode tanggal 13–12.',
      context: [
        'Proyek ini adalah implementasi operasional nyata (bukan dummy project) untuk studio cuci sepatu Cungking.Shoescleaning. Operasional shoe care tidak hanya mencatat transaksi masuk, tetapi juga menghubungkan penerimaan pesanan dari pelanggan (antar-jemput maupun titik drop mitra), pengerjaan di bengkel (Masuk → Dicuci → Selesai → Diambil), penagihan DP atau sisa pembayaran, hingga pembukuan periode tanggal 13–12 setiap bulan.',
        'Sebelumnya pencatatan masih mengandalkan spreadsheet terpisah sehingga pesanan melewati deadline, pengecekan uang cash di laci kasir, dan perhitungan laba bersih setelah HPP bahan maupun talangan biaya sulit dipantau secara real-time oleh kedua owner. Aplikasi ini menyatukan sisi pelanggan (client site) dan kasir/owner (admin site) dalam satu sistem yang sinkron antar perangkat.',
      ],
      problemHighlights: [
        {
          title: 'Order masuk dan status cucian belum terhubung',
          description:
            'Pesanan pelanggan, titik drop mitra, foto kondisi awal, dan bukti transfer DP/lunas sebelumnya dicatat manual lewat chat sehingga rawan terlewat.',
          implication: 'Pelanggan tidak bisa memantau progres sepatunya sendiri secara mandiri.',
        },
        {
          title: 'Kontrol pembayaran, ubah layanan, dan deadline rentan selisih',
          description:
            'Pelanggan terkadang mengubah layanan di tengah proses atau belum melunasi biaya setelah DP, tanpa aturan penguncian tahap yang mencegah serah terima sebelum lunas.',
          implication:
            'Pesanan yang mendekati atau melewati deadline juga sulit dipantau cepat di meja kasir.',
        },
        {
          title: 'Pembukuan kas, HPP, talangan, dan bagi hasil masih manual',
          description:
            'Tiap treatment punya komposisi bahan dan tenaga kerja berbeda, ditambah pengeluaran talangan (reimburse), cicilan alat, dan siklus tutup buku bulanan (tgl 13–12).',
          implication:
            'Mencocokkan uang cash fisik di laci vs catatan sistem dan menghitung bagi hasil owner di spreadsheet memakan waktu.',
        },
      ],
      approachGroups: [
        {
          title: 'Alur 4 Tahap, Booking Mandiri & Follow-Up WhatsApp',
          description:
            'Sisi pelanggan (/, /booking, /pantau) menyediakan katalog treatment, jemput alamat atau titik drop mitra terhubung Google Maps, kompresi foto otomatis ke WebP, dan pelacakan kode pesanan. Di sisi admin, pesanan melewati konfirmasi masuk hingga 4 tahap (Masuk → Dicuci → Selesai → Diambil) dengan penguncian sebelum lunas, penyesuaian harga saat ubah layanan, dan template pesan WhatsApp otomatis.',
        },
        {
          title: 'Master Data Terpusat & Rincian HPP per Treatment',
          description:
            'Layanan, tarif, estimasi hari, titik drop mitra, karyawan, tampilan nota, dan komponen HPP per treatment (harga beli, takaran pakai, tenaga kerja, overhead) dikelola di menu Master, lengkap dengan impor massal Excel (.xlsx), CSV Google Sheets, dan JSON beserta preview baris valid/gagal dan deteksi duplikat.',
        },
        {
          title: 'Dashboard Real-Time, Cek Fisik Cash & Tutup Buku',
          description:
            'Ringkasan keuangan per periode (tgl 13–12) merangkum omzet, laba bersih setelah HPP dan pengeluaran riil, piutang, serta fitur Cek Fisik Uang Cash untuk mencocokkan uang tunai di tangan dengan sistem. Siklus ditutup dengan laporan periode dan pencatatan Tutup Buku untuk penggajian serta bagi hasil owner.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Arsitektur Alur',
          title: 'Sinkronisasi real-time antar peran dengan fallback lokal',
          description:
            'Pemilik dan admin memantau data yang sama secara bersamaan lewat Firebase Authentication dan Cloud Firestore dengan offline persistence.',
          implication:
            'Mode penyimpanan lokal (localStorage) tetap disiapkan sebagai cadangan agar operasional tetap berjalan di berbagai kondisi jaringan.',
        },
        {
          eyebrow: 'Validasi Data',
          title: 'Penguncian tahap dan kompresi media menjaga kerapian data',
          description:
            'Status Diambil terkunci otomatis selama sisa tagihan belum Rp0, sedangkan pesanan khusus (tas, reglue, unyellowing) diarahkan lewat konfirmasi harga admin.',
          implication:
            'Seluruh unggahan bukti transfer dan foto sepatu dikompres ke WebP dengan pembersihan FIFO agar storage tetap ringan.',
        },
        {
          eyebrow: 'Pelaporan',
          title: 'Kas fisik, HPP, dan nota pelanggan langsung siap pakai',
          description:
            'Admin tidak perlu menghitung ulang selisih tunai vs QRIS/transfer di spreadsheet atau mendesain nota secara manual.',
          implication:
            'Nota PNG siap kirim, template follow-up WhatsApp, dan rekap periode terhubung langsung ke transaksi aktif.',
        },
      ],
      impact: [
        'Transparansi pesanan dan ketepatan deadline meningkat lewat halaman pantau mandiri pelanggan (/pantau), indikator keterlambatan otomatis di dashboard admin, dan template follow-up WhatsApp sesuai metode bayar serta lokasi ambil.',
        'Kebocoran pembayaran dan kesalahan hitung HPP berkurang berkat penguncian status belum lunas, pencatatan penyesuaian harga saat ubah layanan, serta kalkulasi HPP per komponen treatment dan talangan biaya (reimburse).',
        'Pemantauan uang cash, tren pemasukan, dan tutup buku bulanan (tgl 13–12) tersedia dalam satu dashboard interaktif dengan impor data .xlsx/.csv, Nota PNG otomatis, dan ekspor laporan.',
      ],
      appPreview: {
        imageSrc: projectImage('cungking-dashboard-admin.webp'),
        imageAlt: 'Dashboard Admin Cungking.Shoescleaning',
        description:
          'Cuplikan antarmuka Cungking.Shoescleaning dari sisi pelanggan (beranda, lacak pesanan, dan Nota PNG) hingga panel admin (dashboard keuangan real-time, input order, daftar order, pengeluaran, tutup buku periode, dan master data).',
        images: [
          {
            src: projectImage('cungking-dashboard-admin.webp'),
            alt: 'Halaman Dashboard Admin Cungking.Shoescleaning',
            label: 'Dashboard Admin',
            caption:
              'Ringkasan cucian terbaru, omzet periode tanggal 13–12, uang cash fisik, pengeluaran, tren pemasukan, distribusi tipe cuci, dan aksi cepat.',
          },
          {
            src: projectImage('cungking-welcome.webp'),
            alt: 'Halaman Beranda Pelanggan Cungking.Shoescleaning',
            label: 'Beranda Pelanggan',
            caption:
              'Halaman publik pelanggan dengan pintasan pemesanan, katalog treatment, informasi layanan, serta kolom pantau kode pesanan.',
          },
          {
            src: projectImage('cungking-order-baru.webp'),
            alt: 'Halaman Order Sepatu Masuk Cungking.Shoescleaning',
            label: 'Order Sepatu Masuk',
            caption:
              'Formulir input pesanan mendukung jemput alamat atau titik drop mitra, multi-sepatu, tarif normal/khusus, dan pilihan bayar nanti, DP, atau lunas.',
          },
          {
            src: projectImage('cungking-daftar-order.webp'),
            alt: 'Halaman Daftar Order Cungking.Shoescleaning',
            label: 'Daftar Order',
            caption:
              'Daftar pesanan aktif lengkap dengan filter periode dan lokasi, indikator sisa waktu serta status pembayaran, tombol lanjut tahap, dan follow-up WhatsApp.',
          },
          {
            src: projectImage('cungking-pengeluaran.webp'),
            alt: 'Halaman Pengeluaran Cicilan dan Modal Cungking.Shoescleaning',
            label: 'Pengeluaran & Reimburse',
            caption:
              'Pencatatan biaya operasional, status talangan (reimburse), barang cicilan, investasi, serta akses ke rincian HPP per treatment.',
          },
          {
            src: projectImage('cungking-laporan-periode.webp'),
            alt: 'Halaman Laporan dan Tutup Buku Cungking.Shoescleaning',
            label: 'Laporan & Tutup Buku',
            caption:
              'Rekap periode payroll tanggal 13–12 meliputi pemasukan diterima, piutang, pengeluaran riil, perhitungan laba setelah HPP, dan tombol Tutup Buku.',
          },
          {
            src: projectImage('cungking-master-data.webp'),
            alt: 'Halaman Master Data dan Pengaturan Cungking.Shoescleaning',
            label: 'Master Data',
            caption:
              'Pusat pengaturan payroll dan rumus laba, katalog treatment, karyawan dan gaji, titik drop mitra, kustomisasi nota, serta impor Excel/CSV.',
          },
          {
            src: projectImage('cungking-pantau-nota.webp'),
            alt: 'Halaman Pantau Pesanan dan Nota PNG Cungking.Shoescleaning',
            label: 'Pantau & Nota PNG',
            caption:
              'Halaman lacak mandiri pelanggan yang menampilkan progres 4 tahap cucian beserta pratinjau dan unduhan Nota PNG resmi.',
          },
        ],
      },
    },
  },
  {
    id: 1,
    slug: 'global-video-game-market-analysis-dashboard',
    title: 'Global Video Game Market Analysis Dashboard',
    category: 'Data Analytics',
    shortDescription:
      'Analisis pasar video game global untuk melihat platform yang dominan, perbedaan selera genre antarwilayah, dan pola siklus hidup tiap platform.',
    overview:
      'Proyek ini membaca pasar video game global dari data penjualan lintas platform, genre, dan wilayah. Fokusnya adalah melihat siapa yang paling dominan, bagaimana preferensi genre berubah antarwilayah, dan kapan sebuah platform mulai tumbuh, mencapai puncak, lalu menurun.',
    problem: [
      'Pasar video game terlihat besar, tetapi strukturnya tidak mudah dibaca hanya dari total penjualan.',
      'Setiap wilayah memiliki komposisi genre yang berbeda, sehingga angka global saja tidak cukup untuk menjelaskan perilaku pasar.',
      'Performa platform berubah dari waktu ke waktu, sehingga momentum pasar perlu dibaca dalam konteks siklus hidupnya.',
    ],
    approach: [
      'Membersihkan dan menstandardisasi dataset agar perbandingan antarplatform, genre, dan wilayah bisa dibaca dengan konsisten.',
      'Menganalisis struktur pasar untuk melihat distribusi penjualan dan konsentrasi platform utama.',
      'Membandingkan komposisi genre di tiap wilayah untuk melihat perbedaan selera pasar.',
      'Membaca pola pertumbuhan, puncak, dan penurunan platform dari waktu ke waktu.',
    ],
    tools: ['Python', 'Google Colab', 'Looker Studio'],
    output:
      'Proyek ini menghasilkan notebook analisis, dataset yang sudah dibersihkan, data agregat untuk visualisasi, dashboard interaktif di Looker Studio, dan dokumentasi proses di GitHub.',
    insights:
      'Hasil analisis menunjukkan bahwa pasar video game terkonsentrasi pada beberapa platform besar, dengan PS2 sebagai platform paling dominan. Preferensi genre juga berbeda antarwilayah. Jepang lebih kuat pada Role-Playing, sedangkan wilayah lain lebih didominasi Action. Dari sisi waktu, tiap platform memiliki pola siklus hidup yang berbeda, sehingga pembacaan pasar tidak bisa disamaratakan.',
    cover: projectImage('global-video-game-cover.webp'),
    links: {
      github: 'https://github.com/AlvitoDwiP/video-game-sales',
      demo: 'https://lookerstudio.google.com/reporting/9d6051e1-6eea-484f-af4f-5affd78f5353',
      demoLabel: 'Looker Studio',
      ppt: 'https://canva.link/2qgzeyf9kds8lz8',
      pptLabel: 'PPT Canva',
    },
    caseStudy: {
      heroSummary:
        'Case study ini membaca pasar video game global dari tiga sisi yang paling menentukan, yaitu struktur platform, preferensi genre per wilayah, dan pola siklus hidup tiap platform. Hasilnya membantu pembacaan pasar menjadi lebih jelas dan lebih mudah dipakai.',
      context: [
        'Pasar video game global terlihat sangat besar, tetapi pola di dalamnya tidak sederhana. Platform, genre, dan wilayah membentuk perilaku pasar yang berbeda, sehingga angka total penjualan sering menutupi hal yang lebih penting.',
        'Karena itu, analisis perlu melihat pasar dari beberapa sudut sekaligus. Dengan cara ini, konsentrasi pasar, perbedaan selera wilayah, dan momentum tiap platform dapat dibaca dalam konteks yang lebih utuh.',
      ],
      problemHighlights: [
        {
          title: 'Dominasi pasar tidak langsung terlihat',
          description:
            'Banyaknya platform membuat persaingan tampak merata, padahal volume pasar hanya terkonsentrasi pada beberapa nama besar.',
          implication:
            'Tanpa pembacaan struktur pasar, fokus analisis mudah menyebar ke terlalu banyak platform yang dampaknya kecil.',
        },
        {
          title: 'Preferensi wilayah tidak sama',
          description:
            'Genre yang kuat di satu wilayah belum tentu menunjukkan performa yang sama di wilayah lain.',
          implication:
            'Jika hanya mengandalkan angka global, peluang dan risiko di tiap pasar lokal menjadi kurang terlihat.',
        },
        {
          title: 'Performa platform berubah dari waktu ke waktu',
          description: 'Setiap platform memiliki fase tumbuh, puncak, dan penurunan yang berbeda.',
          implication:
            'Tanpa melihat siklus hidup, pembacaan momentum pasar mudah terlambat atau terlalu bergantung pada angka historis.',
        },
      ],
      approachGroups: [
        {
          title: 'Data Preparation',
          description:
            'Dataset dirapikan lebih dulu agar perbandingan lintas platform, genre, dan wilayah bisa dibaca dengan dasar yang konsisten.',
        },
        {
          title: 'Market Structure Analysis',
          description:
            'Distribusi penjualan tiap platform dibaca untuk melihat siapa yang benar-benar memegang porsi pasar terbesar.',
        },
        {
          title: 'Regional Genre Analysis',
          description:
            'Komposisi genre dibandingkan antarwilayah untuk melihat perbedaan selera yang tidak terlihat dari total global.',
        },
        {
          title: 'Platform Lifecycle Analysis',
          description:
            'Performa platform dibaca sepanjang waktu untuk melihat fase pertumbuhan, puncak, dan penurunannya.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Struktur Pasar',
          title: 'Pasar terkonsentrasi pada sedikit platform besar',
          description:
            'Penjualan global tidak tersebar merata. Sebagian besar volume pasar hanya berada pada beberapa platform utama, dengan PS2 sebagai yang paling dominan.',
          implication:
            'Pembacaan kompetisi lebih efektif bila dimulai dari platform yang benar-benar menggerakkan pasar.',
        },
        {
          eyebrow: 'Perilaku Wilayah',
          title: 'Selera genre berubah antarwilayah',
          description:
            'Jepang menunjukkan kekuatan pada genre Role-Playing, sementara wilayah lain cenderung lebih kuat pada Action.',
          implication:
            'Strategi konten atau pembacaan permintaan perlu dibedakan per pasar, bukan disamaratakan dari tren global.',
        },
        {
          eyebrow: 'Pola Waktu',
          title: 'Setiap platform punya ritme performa yang berbeda',
          description: 'Tidak semua platform tumbuh, memuncak, dan menurun dalam pola yang sama.',
          implication:
            'Evaluasi pasar menjadi lebih akurat jika mempertimbangkan momentum waktu di samping total penjualan.',
        },
      ],
      impact: [
        'Analisis ini membantu menentukan platform mana yang paling layak menjadi fokus saat membaca struktur pasar video game global.',
        'Perbedaan genre antarwilayah memberi dasar yang lebih kuat untuk memahami kebutuhan pasar secara lokal.',
        'Pembacaan siklus hidup platform membantu melihat apakah pasar sedang tumbuh, stabil, atau mulai menurun.',
      ],
      appPreview: {
        imageSrc: projectImage('global-video-game-dashboard-overview.webp'),
        imageAlt: 'Dashboard ringkasan dan perbandingan regional penjualan video game global',
        description:
          'Screenshot ini memperlihatkan dashboard utama yang merangkum penjualan global, dominasi platform, perbandingan regional, tren tahunan, dan performa genre.',
        images: [
          {
            src: projectImage('global-video-game-dashboard-overview.webp'),
            alt: 'Ringkasan penjualan, dominasi platform, dan perbandingan penjualan video game per wilayah',
            label: 'Overview Dashboard',
            caption:
              'Tampilan ini menyorot metrik ringkasan, platform dengan dominasi pasar tertinggi, serta perbandingan penjualan di North America, Japan, dan Europe.',
          },
          {
            src: projectImage('global-video-game-dashboard-trends.webp'),
            alt: 'Tren penjualan video game global per tahun dan performa genre per wilayah',
            label: 'Trend and Genre Analysis',
            caption:
              'Tampilan ini memperlihatkan tren penjualan global dari waktu ke waktu, heatmap performa genre per wilayah, dan ringkasan komposisi kontributor penjualan utama.',
          },
        ],
      },
    },
  },
  {
    id: 2,
    slug: 'analisis-perilaku-pembelian-pelanggan-suryamart-untuk-mendukung-strategi-penjualan',
    title: 'Analisis Perilaku Pembelian Pelanggan Suryamart untuk Mendukung Strategi Penjualan',
    category: 'Data Analytics',
    shortDescription:
      'Analisis data pelanggan retail Suryamart untuk memahami pola pembelian, kategori produk terkuat, serta faktor yang paling relevan untuk strategi peningkatan penjualan.',
    overview:
      'Proyek ini berfokus pada analisis data pelanggan retail Suryamart untuk memahami pola pembelian dan mendukung strategi peningkatan penjualan. Variabel yang diolah mencakup gender, income level, lokasi, kategori produk, frekuensi pembelian, pemakaian diskon, serta pengaruh media sosial terhadap perilaku transaksi.',
    problem: [
      'Suryamart ingin meningkatkan penjualan, tetapi belum memahami faktor utama yang mempengaruhi perilaku pembelian pelanggan.',
      'Analisis diarahkan untuk mengidentifikasi driver penjualan, pola antar segmen, kategori produk terbaik, serta efektivitas diskon dan sosial media.',
      'Pertanyaan bisnis utama mencakup pelanggan paling bernilai, produk paling berkontribusi terhadap revenue, area dengan aktivitas pembelian tertinggi, dampak diskon terhadap frekuensi pembelian, dan pengaruh sosial media terhadap transaksi.',
      'Dataset memuat Customer_ID, Age, Gender, Income_Level, Location, Purchase_Category, Purchase_Amount, Frequency_of_Purchase, Social_Media_Influence, dan Discount_Used.',
    ],
    approach: [
      'Melakukan data cleaning dan validasi untuk memastikan struktur dan nilai data konsisten.',
      'Melakukan exploratory data analysis untuk membaca distribusi pelanggan dan pola pembelian awal.',
      'Menyusun aggregation berdasarkan gender, lokasi, dan kategori produk untuk menemukan kontributor penjualan utama.',
      'Menganalisis frekuensi pembelian untuk melihat aktivitas transaksi antar segmen dan area.',
      'Membandingkan perilaku pembelian antara transaksi dengan diskon dan non diskon.',
      'Mengevaluasi pengaruh sosial media terhadap keputusan pembelian pelanggan.',
    ],
    tools: ['Microsoft Excel'],
    output:
      'Hasil analisis divisualisasikan dalam dashboard interaktif yang menampilkan total penjualan, distribusi gender, performa kategori produk, perbandingan diskon, dan tren frekuensi pembelian untuk membantu pembacaan kondisi bisnis secara cepat.',
    insights:
      'Rekomendasi utama dari analisis ini adalah memfokuskan campaign pada segmen female, menjadikan Jewelry & Accessories sebagai core revenue driver, menghindari strategi diskon massal, memakai diskon secara lebih targeted, dan menempatkan sosial media sebagai channel pendukung alih-alih channel utama.',
    cover: projectImage('suryamart-cover.webp'),
    hideUiPreview: true,
    links: {
      github: 'https://github.com/AlvitoDwiP/SpendWise.git',
    },
    caseStudy: {
      heroSummary:
        'Analisis ini memetakan perilaku pembelian pelanggan retail Suryamart untuk melihat segmen paling bernilai, kategori produk dengan kontribusi tertinggi, serta efektivitas diskon dan sosial media dalam mendorong penjualan.',
      context: [
        'Suryamart ingin meningkatkan penjualan, tetapi strategi yang dijalankan perlu ditopang oleh pemahaman yang lebih jelas tentang perilaku pelanggan. Karena itu, proyek ini membaca bagaimana karakteristik pelanggan dan pola transaksi saling berkaitan agar keputusan penjualan tidak berhenti pada asumsi umum.',
        'Analisis menggunakan data pelanggan retail yang mencakup gender, income level, lokasi, kategori produk, purchase amount, frequency of purchase, discount used, dan social media influence. Dengan kombinasi variabel ini, analisis diarahkan untuk menemukan pola pembelian yang paling relevan bagi strategi bisnis.',
      ],
      problemHighlights: [
        {
          title: 'Business Problem',
          description:
            'Bisnis ingin meningkatkan penjualan tetapi belum memahami faktor utama yang mempengaruhi perilaku pembelian pelanggan, sehingga strategi penjualan berisiko terlalu umum dan kurang tepat sasaran.',
        },
        {
          title: 'Objectives',
          description:
            'Mengidentifikasi driver utama penjualan, memahami pola pembelian antar segmen pelanggan, menentukan kategori produk dengan performa terbaik, mengevaluasi efektivitas diskon dan sosial media, serta menghasilkan insight untuk strategi bisnis.',
        },
        {
          title: 'Business Questions',
          description:
            'Siapa pelanggan paling bernilai bagi bisnis, produk mana yang paling berkontribusi terhadap revenue, area mana dengan aktivitas pembelian tertinggi, apakah diskon meningkatkan frekuensi pembelian, dan seberapa besar pengaruh sosial media terhadap transaksi.',
        },
      ],
      approachGroups: [
        {
          title: 'Data Cleaning dan Validasi',
          description:
            'Memeriksa konsistensi tipe data, kelengkapan kolom, serta validitas nilai agar analisis dilakukan pada data yang rapi dan dapat dipercaya.',
        },
        {
          title: 'Exploratory Data Analysis',
          description:
            'Membaca distribusi nilai pembelian, karakteristik pelanggan, dan pola awal transaksi untuk menemukan arah analisis yang paling relevan.',
        },
        {
          title: 'Aggregation Gender, Lokasi, dan Kategori',
          description:
            'Mengelompokkan data berdasarkan gender, lokasi, dan purchase category untuk melihat segmen serta kategori dengan kontribusi penjualan terbesar.',
        },
        {
          title: 'Analisis Frekuensi Pembelian',
          description:
            'Membandingkan tingkat aktivitas pembelian antar kota dan kelompok pelanggan untuk mengetahui area dengan loyalitas relatif lebih tinggi.',
        },
        {
          title: 'Evaluasi Pengaruh Sosial Media',
          description:
            'Menilai seberapa besar social media influence ikut mendorong transaksi dibanding faktor-faktor pembelian lainnya.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Segmen',
          title: 'Fokuskan campaign ke segmen female',
          description:
            'Female menunjukkan kontribusi pembelian lebih tinggi dibanding male, sehingga segmen ini menjadi peluang paling langsung untuk mendorong pertumbuhan penjualan.',
          implication:
            'Prioritaskan pesan kampanye, bundling produk, dan personalisasi promosi pada segmen female untuk memaksimalkan revenue.',
        },
        {
          eyebrow: 'Kategori',
          title: 'Gunakan Jewelry & Accessories sebagai core revenue driver',
          description:
            'Kategori Jewelry & Accessories menjadi kontributor revenue terbesar, sehingga layak dijadikan poros utama dalam perencanaan promosi dan penempatan produk.',
          implication:
            'Dorong kategori ini lewat campaign unggulan, cross-sell, dan penonjolan visual pada dashboard maupun materi pemasaran.',
        },
        {
          eyebrow: 'Diskon',
          title: 'Hindari strategi diskon massal',
          description:
            'Analisis menunjukkan diskon tidak meningkatkan frekuensi pembelian secara signifikan, sehingga diskon massal berisiko menekan margin tanpa dampak penjualan yang sepadan.',
          implication:
            'Gunakan diskon dengan cakupan terbatas dan tujuan yang jelas, bukan sebagai strategi default untuk semua pelanggan.',
        },
        {
          eyebrow: 'Targeting',
          title: 'Gunakan diskon secara lebih targeted',
          description:
            'Karena efek diskon tidak merata, strategi promosi lebih efektif jika diarahkan ke segmen, kategori, atau momen tertentu yang memang membutuhkan stimulus.',
          implication:
            'Rancang promo berdasarkan kategori unggulan, perilaku pelanggan tertentu, atau momentum penjualan agar efisiensi promosi tetap terjaga.',
        },
        {
          eyebrow: 'Channel',
          title: 'Jadikan sosial media sebagai channel pendukung',
          description:
            'Pengaruh sosial media terhadap transaksi relatif kecil, sehingga kanal ini lebih tepat diposisikan sebagai penguat awareness daripada motor utama penjualan.',
          implication:
            'Arahkan sosial media untuk edukasi produk, penguatan brand, dan dukungan campaign, sambil tetap mengandalkan driver penjualan yang lebih kuat.',
        },
      ],
      impact: [
        'Female memiliki total pembelian lebih tinggi dibanding male dengan selisih sekitar Rp300 juta.',
        'Income level tidak menunjukkan perbedaan signifikan terhadap jumlah pembelian.',
        'Jewelry & Accessories menjadi kategori dengan kontribusi terbesar.',
        'Perbedaan frekuensi pembelian antar kota sangat kecil.',
        'Diskon tidak meningkatkan frekuensi pembelian secara signifikan.',
      ],
      appPreview: {
        imageSrc: projectImage('suryamart-cover.webp'),
        imageAlt:
          'Cover project Analisis Perilaku Pembelian Pelanggan Suryamart untuk Mendukung Strategi Penjualan',
        description:
          'Galeri ini merangkum halaman presentasi analisis, tampilan dataset, serta dashboard Excel interaktif yang dipakai untuk membaca performa penjualan Suryamart.',
        images: [
          {
            src: projectImage('suryamart-overview.webp'),
            alt: 'Slide overview analisis pelanggan Suryamart',
            label: 'Overview',
            caption:
              'Slide ini menjelaskan latar analisis data pelanggan retail Suryamart dan variabel utama yang dipakai untuk membaca pola pembelian.',
          },
          {
            src: projectImage('suryamart-objectives.webp'),
            alt: 'Slide objectives analisis pelanggan Suryamart',
            label: 'Objectives',
            caption:
              'Bagian ini merinci tujuan analisis mulai dari identifikasi driver penjualan hingga evaluasi efektivitas diskon dan sosial media.',
          },
          {
            src: projectImage('suryamart-questions.webp'),
            alt: 'Slide business questions analisis pelanggan Suryamart',
            label: 'Business Questions',
            caption:
              'Slide business questions memuat pertanyaan inti yang dijawab oleh analisis untuk membantu pengambilan keputusan penjualan.',
          },
          {
            src: projectImage('suryamart-findings.webp'),
            alt: 'Slide key findings analisis pelanggan Suryamart',
            label: 'Key Findings',
            caption:
              'Ringkasan temuan utama menunjukkan gender, kategori produk, diskon, dan sosial media memiliki pengaruh yang berbeda terhadap penjualan.',
          },
          {
            src: projectImage('suryamart-dataset.webp'),
            alt: 'Tampilan dataset pelanggan retail Suryamart',
            label: 'Data Cleaning',
            caption:
              'Slide ini menampilkan data yang sudah melalui proses cleaning, termasuk pengecekan duplikat, missing value, konsistensi format, dan validasi kolom agar dataset siap dipakai untuk analisis.',
          },
          {
            src: projectImage('suryamart-dashboard-overview.webp'),
            alt: 'Dashboard KPI utama analisis pelanggan Suryamart',
            label: 'KPI',
            caption:
              'Slide KPI merangkum metrik utama seperti total penjualan, jumlah customer, rata-rata pembelian, dan frekuensi pembelian sebagai ringkasan cepat performa bisnis.',
          },
          {
            src: projectImage('suryamart-dashboard-details.webp'),
            alt: 'Visual dashboard detail kategori dan diskon Suryamart',
            label: 'Dashboard Details',
            caption:
              'Visual ini memperlihatkan distribusi gender, kota dengan aktivitas pembelian tertinggi, top kategori produk, dan perbandingan pembelian berdasarkan diskon.',
          },
          {
            src: projectImage('suryamart-frequency-trend.webp'),
            alt: 'Grafik tren frekuensi pembelian berdasarkan kelompok usia',
            label: 'Frequency Trend',
            caption:
              'Grafik tren ini membantu melihat perbedaan frekuensi pembelian antar kelompok usia sebagai konteks tambahan untuk segmentasi pelanggan.',
          },
          {
            src: projectImage('suryamart-insight-final.webp'),
            alt: 'Slide insight akhir analisis pelanggan Suryamart',
            label: 'Final Insight',
            caption:
              'Slide penutup ini merangkum insight dan rekomendasi utama untuk membantu Suryamart memfokuskan strategi penjualan pada segmen, kategori, dan channel yang paling relevan.',
          },
        ],
      },
    },
  },
  {
    id: 3,
    slug: 'sipanda-kph-sistem-informasi-kepegawaian-dan-monitoring-penugasan',
    title: 'SIPANDA-KPH (Sistem Informasi Kepegawaian dan Monitoring Penugasan)',
    category: 'Fullstack',
    shortDescription:
      'Sistem web internal untuk mengelola data pegawai, penugasan, dan aktivitas kerja dalam satu alur administrasi yang rapi.',
    overview:
      'SIPANDA-KPH adalah aplikasi web internal berbasis Laravel yang dipakai untuk mengelola data kepegawaian, penugasan, dan pelaporan aktivitas kerja. Sistem ini menyatukan akun pengguna, data pegawai, monitoring tugas, dan kontrol akses berdasarkan peran dalam satu tempat.',
    problem: [
      'Data pengguna, data pegawai, dan proses pelaporan sebelumnya belum terhubung dalam satu sistem yang tertata.',
      'Kondisi ini membuat verifikasi akun, pemantauan penugasan, dan pengawasan aktivitas kerja menjadi lebih lambat.',
      'Diperlukan sistem internal yang bisa menjaga data, alur kerja, dan hak akses tetap konsisten.',
    ],
    approach: [
      'Membangun aplikasi dengan arsitektur monolitik berbasis Laravel agar alur administrasi dapat dikelola dalam satu codebase.',
      'Memisahkan hak akses untuk admin, pegawai, dan KPH melalui middleware serta status akun.',
      'Menghubungkan data akun, pegawai, riwayat kepegawaian, penugasan, dan catatan kegiatan melalui relasi yang jelas.',
      'Menyiapkan lingkungan pengembangan dengan Docker agar setup lebih konsisten.',
    ],
    tools: ['Laravel', 'Blade', 'MySQL', 'Docker'],
    output:
      'Proyek ini menghasilkan aplikasi internal dengan dashboard berbasis peran, manajemen akun, data pegawai, referensi master, penugasan kerja, pencatatan kegiatan, log aktivitas, dan ekspor PDF untuk kebutuhan pelaporan.',
    insights:
      'Proyek ini menunjukkan bahwa sistem internal perlu kuat pada pengaturan peran dan relevansi alur kerja. Pemisahan dashboard dan middleware membantu menjaga keamanan akses sekaligus membuat tiap pengguna melihat fungsi yang memang mereka butuhkan. Saat modul kepegawaian, penugasan, dan pelaporan disatukan, proses administrasi menjadi lebih rapi dan lebih mudah dipantau.',
    cover: projectImage('sipanda-cover-presentation.webp'),
    links: {
      github: 'https://github.com/AlvitoDwiP/sipanda-kph.git',
    },
    caseStudy: {
      heroSummary:
        'SIPANDA-KPH dirancang sebagai sistem internal berbasis peran yang menghubungkan login, dashboard operasional, penugasan, dan validasi catatan kegiatan dalam satu alur administrasi yang lebih mudah dipantau.',
      context: [
        'Sebelum sistem disatukan, proses verifikasi akun, pencatatan pegawai, dan pemantauan tugas cenderung tersebar di beberapa alur terpisah. Akibatnya, admin sulit menjaga konsistensi data, pegawai tidak selalu melihat status kerja yang paling relevan, dan pimpinan unit membutuhkan waktu lebih lama untuk membaca progres keseluruhan.',
        'SIPANDA-KPH dibangun dalam satu aplikasi Laravel untuk menyatukan titik-titik administrasi tersebut. Setiap role mendapatkan tampilan sesuai kebutuhan kerjanya: admin untuk kontrol operasional, pegawai untuk eksekusi tugas dan laporan, serta KPH untuk monitoring lintas unit.',
      ],
      problemHighlights: [
        {
          title: 'Alur administrasi belum menyatu',
          description:
            'Akun pengguna, data pegawai, penugasan, dan laporan kegiatan sebelumnya belum berada dalam satu alur yang konsisten.',
        },
        {
          title: 'Setiap peran membutuhkan konteks yang berbeda',
          description:
            'Admin, pegawai, dan KPH tidak membutuhkan tampilan yang sama, sehingga dashboard generik berisiko membuat informasi penting tertutup.',
        },
        {
          title: 'Validasi dan monitoring butuh visibilitas yang cepat',
          description:
            'Tanpa ringkasan status dan akses cepat ke tindakan utama, proses verifikasi dan pemantauan progres menjadi lebih lambat.',
        },
      ],
      approachGroups: [
        {
          title: 'Role-based Information Architecture',
          description:
            'Struktur navigasi dipisahkan berdasarkan peran agar admin, pegawai, dan KPH langsung masuk ke konteks kerja masing-masing tanpa perlu menyaring menu yang tidak relevan.',
        },
        {
          title: 'Dashboard Ringkas untuk Keputusan Cepat',
          description:
            'Setiap dashboard dirancang dengan kartu ringkasan, grafik status, tabel aktivitas, dan shortcut aksi untuk mempercepat pembacaan kondisi sistem.',
        },
        {
          title: 'Alur Validasi Catatan Kegiatan',
          description:
            'Modul catatan kegiatan menampilkan status pengajuan, persetujuan, penolakan, dan ekspor PDF agar proses review administratif lebih jelas dan terdokumentasi.',
        },
        {
          title: 'Implementasi Laravel Monolith',
          description:
            'Laravel, Blade, dan MySQL dipakai untuk menjaga relasi antarentitas tetap sederhana, aman, dan mudah dirawat dalam satu codebase internal.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Akses Awal',
          title: 'Login dibuat bersih dan langsung ke tujuan',
          description:
            'Halaman login memakai pola sederhana dengan fokus tunggal pada autentikasi agar pengguna internal bisa masuk tanpa distraksi.',
          implication:
            'Untuk sistem operasional, kejelasan alur awal sering lebih penting daripada dekorasi visual yang berlebihan.',
        },
        {
          eyebrow: 'Dashboard Peran',
          title: 'Satu sistem, tetapi tiga sudut pandang kerja yang berbeda',
          description:
            'Admin melihat verifikasi akun dan aktivitas terbaru, pegawai melihat progres tugas pribadi, sedangkan KPH membaca monitoring lintas unit kerja.',
          implication:
            'Pemecahan dashboard berbasis peran membantu tiap pengguna menangkap informasi inti lebih cepat karena yang tampil memang sesuai tanggung jawabnya.',
        },
        {
          eyebrow: 'Pengawasan',
          title: 'Status dan tindakan dibuat terlihat dalam satu layar',
          description:
            'Daftar catatan kegiatan memadukan status pengajuan, tautan detail, dan unduhan PDF sehingga review administrasi tidak perlu berpindah konteks terlalu jauh.',
          implication:
            'Visibilitas status yang baik mengurangi friksi saat memvalidasi pekerjaan dan memudahkan pelacakan dokumen pendukung.',
        },
      ],
      impact: [
        'Admin mendapat kontrol yang lebih rapi untuk verifikasi akun, pengelolaan data pegawai, penugasan, dan validasi catatan dalam satu sistem.',
        'Pegawai dapat memantau tugas aktif, status progres, pembaruan tugas, dan pencatatan kegiatan langsung dari satu dashboard.',
        'KPH memperoleh ringkasan kondisi lintas unit kerja melalui dashboard monitoring yang menampilkan status tugas, keterlambatan, dan tingkat penyelesaian.',
      ],
      appPreview: {
        imageSrc: projectImage('sipanda-admin-dashboard.webp'),
        imageAlt: 'Dashboard admin SIPANDA-KPH',
        description:
          'Galeri ini menampilkan alur utama SIPANDA-KPH mulai dari login hingga dashboard dan halaman operasional untuk tiap peran.',
        images: [
          {
            src: projectImage('sipanda-login.webp'),
            alt: 'Halaman login SIPANDA-KPH',
            label: 'Login',
            caption:
              'Halaman masuk dengan form sederhana, fokus visual pada autentikasi, dan CTA utama yang jelas untuk pengguna internal.',
          },
          {
            src: projectImage('sipanda-admin-dashboard.webp'),
            alt: 'Dashboard admin SIPANDA-KPH',
            label: 'Dashboard Admin',
            caption:
              'Admin melihat ringkasan pegawai aktif, akun menunggu verifikasi, tugas berjalan, catatan menunggu validasi, serta shortcut tindakan utama.',
          },
          {
            src: projectImage('sipanda-catatan-validasi.webp'),
            alt: 'Halaman validasi catatan kegiatan pegawai SIPANDA-KPH',
            label: 'Validasi Catatan',
            caption:
              'Tabel catatan kegiatan memusatkan status pengajuan, detail dokumen, dan unduhan PDF untuk membantu proses review administratif.',
          },
          {
            src: projectImage('sipanda-pegawai-dashboard.webp'),
            alt: 'Dashboard pegawai SIPANDA-KPH',
            label: 'Dashboard Pegawai',
            caption:
              'Pegawai mendapat ringkasan tugas pribadi, progres bulanan, dan akses cepat untuk memperbarui status tugas atau membuat catatan kegiatan.',
          },
          {
            src: projectImage('sipanda-kph-dashboard.webp'),
            alt: 'Dashboard KPH SIPANDA-KPH',
            label: 'Dashboard KPH',
            caption:
              'KPH memantau performa lintas unit lewat ringkasan tugas, distribusi status keseluruhan, dan tabel monitoring tingkat penyelesaian.',
          },
        ],
      },
    },
  },
  {
    id: 4,
    slug: 'acc-carbon-emissions-analysis-dashboard',
    title: 'ACC - Carbon Emissions Analysis and Prediction',
    category: 'Data Analytics',
    shortDescription:
      'Analisis emisi CO2 di ASEAN untuk melihat pola historis, faktor yang berkaitan dengan cumulative CO2, dan proyeksi tren awal.',
    overview:
      'ACC atau Asian Carbon Counter adalah proyek analisis emisi CO2 di negara-negara ASEAN pada periode 1900 sampai 2020. Fokusnya adalah membaca pola emisi, melihat faktor yang paling berkaitan dengan cumulative CO2, memetakan segmentasi negara, dan menyiapkan proyeksi tren awal untuk beberapa tahun berikutnya.',
    problem: [
      'Data emisi karbon di ASEAN tersebar dalam rentang waktu panjang dan dipengaruhi banyak faktor.',
      'Perlu diketahui variabel mana yang paling berkaitan dengan cumulative CO2 agar pembacaan emisi tidak berhenti pada tren permukaan.',
      'Tanpa analisis yang rapi, data historis sulit diterjemahkan menjadi dasar pembacaan tren berikutnya.',
    ],
    approach: [
      'Mengumpulkan dan memfilter data negara ASEAN untuk periode 1900 sampai 2020, termasuk penanganan missing values dan penyederhanaan variabel.',
      'Melakukan exploratory data analysis untuk melihat distribusi data dan karakteristik emisi tiap negara.',
      'Menganalisis korelasi untuk mencari faktor yang paling berkaitan dengan cumulative CO2.',
      'Membangun model regresi, melakukan clustering, dan menyusun proyeksi awal tren emisi periode 2021 sampai 2025.',
    ],
    tools: ['Python', 'Google Colab', 'Scikit-learn', 'Looker Studio'],
    output:
      'Proyek ini menghasilkan dataset yang telah dibersihkan, visualisasi exploratory data analysis, analisis korelasi, model untuk membaca hubungan antarvariabel, segmentasi negara, proyeksi tren emisi, dan dashboard interaktif di Looker Studio.',
    insights:
      'Analisis menunjukkan bahwa cumulative CO2 di negara-negara ASEAN paling kuat berkaitan dengan population, total CO2 emissions, dan land use. Model regresi juga menunjukkan bahwa faktor waktu ikut berperan dalam perubahan emisi. Selain itu, hasil clustering membagi negara ASEAN ke dalam dua kelompok utama, yaitu emisi rendah dan emisi tinggi, yang menunjukkan distribusi emisi kawasan ini tidak merata.',
    cover: projectImage('acc-carbon-cover.webp'),
    links: {
      demo: 'https://lookerstudio.google.com/reporting/87cd1be2-40f6-4b0d-bc5e-974eb00e00c3',
      demoLabel: 'Looker Studio',
      notebook:
        'https://colab.research.google.com/drive/1_mOJTAeSPt1V0neNWeSkZKvGqCnNI8qI?usp=sharing',
      notebookLabel: 'Google Colab',
    },
    caseStudy: {
      appPreview: {
        imageSrc: projectImage('acc-carbon-preview-overview.webp'),
        imageAlt: 'Dashboard utama ACC untuk ringkasan emisi karbon ASEAN',
        description:
          'Preview ini menampilkan dashboard ACC mulai dari ringkasan utama, faktor pendorong emisi, tren antarnegara, peta distribusi, hingga hasil model prediksi.',
        images: [
          {
            src: projectImage('acc-carbon-preview-overview.webp'),
            alt: 'Ringkasan, tren historis, dan komposisi negara dengan emisi karbon tertinggi di ASEAN',
            label: 'Overview Dashboard',
            caption:
              'Tampilan utama ini merangkum metric cards, historical trends, hasil prediksi awal, dan komposisi negara dengan kontribusi emisi terbesar.',
          },
          {
            src: projectImage('acc-carbon-preview-factors.webp'),
            alt: 'Panel faktor penyumbang emisi, GDP per country, dan ringkasan emisi per dekade',
            label: 'Factors and Decades',
            caption:
              'Layar ini memperlihatkan hubungan GDP, distribusi faktor penyumbang emisi, serta ringkasan tabel emisi karbon per dekade untuk membaca pola secara lebih rinci.',
          },
          {
            src: projectImage('acc-carbon-preview-country-trends.webp'),
            alt: 'Tren carbon emissions dan gross domestic product per negara di kawasan ASEAN',
            label: 'Country Trends',
            caption:
              'Visual ini membandingkan pertumbuhan carbon emissions dan gross domestic product antarnegara ASEAN dari waktu ke waktu.',
          },
          {
            src: projectImage('acc-carbon-preview-map.webp'),
            alt: 'Peta distribusi carbon emissions di negara-negara ASEAN',
            label: 'Regional Map View',
            caption:
              'Peta ini membantu melihat distribusi intensitas emisi karbon secara geografis di kawasan ASEAN.',
          },
          {
            src: projectImage('acc-carbon-preview-predictive-model.webp'),
            alt: 'Grafik perbandingan actual carbon emissions dan predicted carbon emissions',
            label: 'Predictive Model',
            caption:
              'Grafik ini menunjukkan kedekatan antara nilai actual dan predicted carbon emissions sebagai gambaran performa model prediksi.',
          },
          {
            src: projectImage('acc-carbon-preview-comparison.webp'),
            alt: 'Ringkasan angka actual versus predicted carbon emissions',
            label: 'Actual vs Predicted',
            caption:
              'Ringkasan akhir ini menampilkan perbandingan total actual dan predicted carbon emissions dalam satu tampilan yang sangat cepat dibaca.',
          },
        ],
      },
    },
  },
  {
    id: 5,
    slug: 'sistem-operasional-hair-studio-transaksi-payroll-dan-laporan',
    title: 'Sistem Operasional Hair Studio',
    category: 'Fullstack',
    shortDescription:
      'Sistem web internal untuk mencatat transaksi, komisi, payroll, stok, dan laporan operasional hair studio.',
    overview:
      'Proyek ini adalah aplikasi web berbasis Laravel 11 yang dipakai untuk mengelola operasional hair studio dalam satu sistem. Fungsinya mencakup transaksi harian, payroll pegawai tetap dan freelance, komisi, pengeluaran, stok produk, serta laporan usaha.',
    problem: [
      'Operasional hair studio skala kecil sering tersebar di catatan manual, chat, atau spreadsheet.',
      'Akibatnya, transaksi harian sulit direkap, komisi rawan salah hitung, stok mudah tidak sinkron, dan laporan usaha memakan waktu.',
      'Diperlukan sistem yang bisa merapikan alur operasional dalam satu tempat.',
    ],
    approach: [
      'Menyesuaikan alur aplikasi dengan kebutuhan usaha kecil, termasuk pencatatan transaksi melalui daily batch input.',
      'Menyimpan item transaksi sebagai historical snapshot agar data lama tetap konsisten meskipun master data berubah.',
      'Menerapkan payroll berbasis open dan closed period agar transaksi yang sudah final tidak mudah diubah.',
      'Memindahkan logika bisnis utama ke service layer agar kode lebih modular dan mudah dirawat.',
    ],
    tools: [
      'PHP',
      'Laravel',
      'Blade',
      'Laravel Breeze',
      'Tailwind CSS',
      'Alpine.js',
      'Vite',
      'MySQL',
    ],
    output:
      'Proyek ini menghasilkan aplikasi internal yang membantu owner mengelola pegawai, layanan, produk, pengeluaran, transaksi harian, komisi, payroll, dan laporan operasional. Sistem juga mendukung ekspor laporan ke CSV untuk kebutuhan rekap.',
    insights:
      'Proyek ini menunjukkan bahwa sistem untuk usaha kecil tidak perlu rumit, tetapi harus tepat pada alur bisnisnya. Historical snapshot menjadi penting karena menjaga data transaksi dan payroll tetap konsisten. Pendekatan single owner juga membuat autentikasi dan permission bisa dibuat lebih sederhana, sehingga aplikasi tetap fokus pada pekerjaan inti.',
    cover: projectImage('hair-studio-cover-presentation.webp'),
    links: {
      github: 'https://github.com/AlvitoDwiP/barber-management.git',
    },
    caseStudy: {
      heroSummary:
        'Sistem Operasional Hair Studio dirancang sebagai aplikasi back-office internal untuk membantu owner mencatat transaksi, memantau performa usaha, menghitung payroll, dan mengelola pengeluaran dari satu dashboard.',
      context: [
        'Operasional usaha jasa seperti hair studio biasanya bergerak cepat dan penuh detail kecil, mulai dari transaksi layanan, penjualan produk, komisi barber, sampai pengeluaran harian. Jika alurnya tersebar di catatan manual atau spreadsheet terpisah, owner akan lebih sulit memastikan angka operasional tetap konsisten.',
        'Aplikasi ini dibangun untuk menyatukan titik-titik itu ke dalam satu sistem Laravel yang fokus pada pekerjaan inti owner. Pendekatannya bukan membuat ERP yang rumit, tetapi merancang alur transaksi, payroll, pengeluaran, dan laporan yang cukup ringkas untuk dipakai setiap hari.',
      ],
      problemHighlights: [
        {
          title: 'Data operasional mudah terpencar',
          description:
            'Transaksi, komisi, payroll, stok, dan pengeluaran memiliki ritme pencatatan yang berbeda, sehingga rawan tercerai jika tidak disatukan dalam satu sistem.',
        },
        {
          title: 'Perhitungan komisi dan payroll butuh konsistensi',
          description:
            'Begitu transaksi sudah tercatat, angka layanan, produk, dan komisi perlu tetap stabil meskipun master data di belakangnya berubah.',
        },
        {
          title: 'Owner perlu ringkasan cepat, bukan laporan yang bertele-tele',
          description:
            'Sistem operasional harian harus membantu membaca kondisi bisnis dengan cepat agar keputusan tidak tertunda oleh proses administrasi.',
        },
      ],
      approachGroups: [
        {
          title: 'Daily Transaction Workflow',
          description:
            'Alur transaksi dibuat dengan model input harian agar owner bisa merekam layanan dan penjualan produk dalam blok transaksi yang mudah dicek kembali.',
        },
        {
          title: 'Historical Snapshot for Payroll',
          description:
            'Item transaksi disimpan sebagai snapshot historis supaya perhitungan komisi dan payroll tetap konsisten walaupun data master layanan atau produk berubah.',
        },
        {
          title: 'Owner-first Dashboard and Monitoring',
          description:
            'Dashboard menampilkan ringkasan harian, bulanan, statistik bisnis, dan akses cepat ke modul penting sehingga owner langsung melihat angka yang paling relevan.',
        },
        {
          title: 'Service Layer for Business Rules',
          description:
            'Logika bisnis utama dipisahkan ke service layer agar aturan payroll, komisi, transaksi, dan laporan lebih mudah dirawat saat aplikasi berkembang.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Akses Awal',
          title: 'Login disederhanakan untuk satu konteks owner',
          description:
            'Halaman login memakai visual yang tenang dan langsung menegaskan bahwa sistem dipakai untuk transaksi, payroll, laporan, dan pengaturan aplikasi.',
          implication:
            'Untuk aplikasi internal single-owner, kejelasan konteks lebih penting daripada kompleksitas fitur autentikasi di permukaan.',
        },
        {
          eyebrow: 'Operasional',
          title: 'Transaksi dirancang agar tetap nyaman dipakai setiap hari',
          description:
            'Daftar transaksi, input item, dan ringkasan cepat diletakkan dalam alur yang dekat, sehingga pencatatan harian dan pengecekan hasilnya terasa menyambung.',
          implication:
            'Saat frekuensi input tinggi, UI yang menekan perpindahan konteks bisa sangat membantu menjaga disiplin pencatatan.',
        },
        {
          eyebrow: 'Kontrol Bisnis',
          title: 'Payroll dan pengeluaran dibuat transparan dalam satu layar',
          description:
            'Owner bisa melihat periode payroll, status terbuka atau tertutup, rincian komisi pegawai, serta daftar pengeluaran tanpa harus menyusun ulang angka secara manual.',
          implication:
            'Visibilitas yang baik pada angka operasional membantu owner mengecek kesehatan bisnis lebih cepat dan mengurangi risiko salah hitung.',
        },
      ],
      impact: [
        'Owner dapat memusatkan transaksi layanan, penjualan produk, pengeluaran, komisi, payroll, dan laporan usaha dalam satu aplikasi internal.',
        'Alur payroll menjadi lebih aman karena angka komisi diambil dari historical snapshot transaksi, alih-alih bergantung penuh pada master data yang dapat berubah sewaktu-waktu.',
        'Dashboard dan modul operasional yang ringkas membantu pembacaan kondisi bisnis harian maupun bulanan tanpa perlu rekap manual berulang.',
      ],
      appPreview: {
        imageSrc: projectImage('hair-studio-login.webp'),
        imageAlt: 'Halaman login owner Sistem Operasional Hair Studio',
        description:
          'Galeri ini menampilkan alur utama Sistem Operasional Hair Studio dari login owner sampai transaksi, payroll, dan pengeluaran.',
        images: [
          {
            src: projectImage('hair-studio-login.webp'),
            alt: 'Halaman login owner Sistem Operasional Hair Studio',
            label: 'Login Owner',
            caption:
              'Halaman masuk menegaskan konteks penggunaan untuk owner yang mengakses transaksi, payroll, laporan, dan pengaturan aplikasi.',
          },
          {
            src: projectImage('hair-studio-dashboard.webp'),
            alt: 'Dashboard Sistem Operasional Hair Studio',
            label: 'Dashboard',
            caption:
              'Dashboard merangkum kas masuk harian, performa bulanan, laba operasional, pegawai paling produktif, dan produk paling laku dalam satu layar.',
          },
          {
            src: projectImage('hair-studio-transaksi-list.webp'),
            alt: 'Daftar transaksi Sistem Operasional Hair Studio',
            label: 'Daftar Transaksi',
            caption:
              'Halaman transaksi memperlihatkan filter, ringkasan cepat hari ini, serta daftar transaksi tersimpan yang masih bisa dicek atau dikoreksi sebelum payroll final.',
          },
          {
            src: projectImage('hair-studio-input-transaksi.webp'),
            alt: 'Form input transaksi Sistem Operasional Hair Studio',
            label: 'Input Transaksi',
            caption:
              'Form input harian memadukan pegawai, metode pembayaran, item layanan atau produk, dan total transaksi dalam satu blok kerja yang mudah dipantau.',
          },
          {
            src: projectImage('hair-studio-payroll.webp'),
            alt: 'Detail payroll Sistem Operasional Hair Studio',
            label: 'Payroll',
            caption:
              'Owner dapat meninjau periode payroll, status periode, jumlah transaksi yang masuk, dan hasil komisi per pegawai dari satu halaman ringkas.',
          },
          {
            src: projectImage('hair-studio-pengeluaran.webp'),
            alt: 'Halaman pengeluaran Sistem Operasional Hair Studio',
            label: 'Pengeluaran',
            caption:
              'Modul pengeluaran menampilkan total expense, nominal akumulasi, tanggal terakhir dicatat, dan daftar pengeluaran yang siap diedit atau dihapus.',
          },
        ],
      },
    },
  },
  {
    id: 6,
    slug: 'analisis-efisiensi-ongkir-risiko-pembatalan-ecommerce-indonesia',
    title: 'Analisis Efisiensi Ongkir dan Risiko Pembatalan Transaksi E-Commerce Indonesia',
    category: 'Data Analytics',
    shortDescription:
      'Analisis biaya kirim, subsidi ongkir, dan risiko pembatalan transaksi untuk membaca efisiensi operasional e-commerce di Indonesia.',
    overview:
      'Proyek ini menganalisis biaya pengiriman, subsidi ongkir, dan risiko pembatalan transaksi pada operasional e-commerce di Indonesia. Analisis menggunakan 20.848 data transaksi untuk melihat efisiensi logistik, dominasi program gratis ongkir, dan segmen subsidi yang paling berisiko membebani biaya operasional.',
    problem: [
      'Efisiensi e-commerce dipengaruhi oleh volume transaksi, biaya pengiriman, serta kualitas setiap transaksi.',
      'Perlu diketahui struktur ongkir aktual pada transaksi berbayar dan seberapa besar dominasi gratis ongkir dalam total transaksi.',
      'Segmen subsidi dengan risiko pembatalan tertinggi perlu dipetakan agar evaluasi kebijakan ongkir lebih tepat.',
    ],
    approach: [
      'Melakukan preprocessing dan feature engineering, termasuk pembuatan cancel_flag, konversi berat, dan perhitungan ongkir_per_kg.',
      'Memisahkan transaksi free shipping dan paid shipping agar pola keduanya bisa dibaca dengan lebih jelas.',
      'Menganalisis struktur ongkir aktual, beban subsidi, simulasi penghematan, dan segmentasi risiko pembatalan.',
    ],
    tools: ['Python', 'Pandas', 'Jupyter Notebook', 'Tableau'],
    output:
      'Proyek ini menghasilkan dataset hasil preprocessing, data transaksi paid shipping dan free shipping, data agregat untuk visualisasi, notebook analisis, dan dashboard interaktif di Tableau Public.',
    insights:
      'Analisis menunjukkan bahwa gratis ongkir mendominasi 69,80 persen dari seluruh transaksi. Pada transaksi berbayar, median ongkir per kilogram berada di angka Rp10.000 dan memberi gambaran baseline biaya logistik aktual. Dari sisi risiko, segmen subsidi tinggi memiliki cancellation rate 24,81 persen, lebih tinggi dibanding segmen subsidi rendah yang berada di 15,26 persen. Beban subsidi juga banyak terkonsentrasi di Jawa Barat, Banten, dan DKI Jakarta.',
    cover: projectImage('ongkir-ecommerce-cover.webp'),
    links: {
      github: 'https://github.com/AlvitoDwiP/operasional_ecommers_indo',
      demo: 'https://public.tableau.com/views/E-commersShipping/Dashboard2?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
      demoLabel: 'Tableau Public',
    },
  },
  {
    id: 7,
    slug: 'findfe-aplikasi-mobile-pencarian-mitra-dan-informasi-produk-kopi',
    title: 'FindFe - Aplikasi Mobile Pencarian Mitra dan Informasi Produk Kopi',
    category: 'Fullstack',
    displayCategory: 'MOBILE APPS',
    cardVariant: 'mobile',
    cardBadgeLabel: 'APP',
    cardCoverLabel: 'Mobile Product',
    cardSummaryLabel: 'MOBILE APPS',
    shortDescription:
      'Aplikasi mobile untuk mencari mitra usaha kopi, melihat informasi produk, dan menelusuri lokasi dalam satu alur.',
    overview:
      'FindFe adalah aplikasi mobile berbasis Flutter yang saya kerjakan sebagai tugas akhir mata kuliah Pemrograman Berbasis Mobile. Aplikasi ini memusatkan pencarian mitra usaha kopi, informasi produk, data lokasi, dan konten artikel dalam satu pengalaman yang ringkas.',
    problem: [
      'Pengguna di bidang kopi sering harus berpindah tempat saat mencari mitra usaha, informasi produk, dan data lokasi.',
      'Data produk dan informasi pendukung kerap tersebar, sehingga kurang praktis untuk dipantau.',
      'Diperlukan aplikasi yang bisa menyatukan kebutuhan tersebut dalam alur yang sederhana.',
    ],
    approach: [
      'Menyusun alur aplikasi yang sederhana agar pengguna bisa berpindah antarfitur tanpa kebingungan.',
      'Membangun antarmuka mobile dengan Flutter agar pengalaman penggunaan tetap ringan dan konsisten.',
      'Menghubungkan autentikasi dan penyimpanan data dengan Firebase, lalu menambahkan fitur peta untuk pencarian lokasi.',
      'Menambahkan artikel sebagai konten pendukung agar aplikasi tidak berhenti pada fungsi pencarian saja.',
    ],
    tools: ['Flutter', 'Firebase', 'Flutter Map', 'Dart'],
    output:
      'Proyek ini menghasilkan aplikasi mobile yang mendukung login dan registrasi, pencarian serta penelusuran mitra kopi, pengelolaan data produk, informasi berbasis lokasi, dan artikel seputar kopi dengan penyimpanan data online melalui Firebase.',
    insights:
      'Kebutuhan pengguna pada aplikasi ini mencakup pencarian mitra sekaligus informasi produk, lokasi, dan konten pendukung dalam satu alur ringkas. Penggabungan fitur-fitur tersebut membuat pengalaman mobile tetap mudah dipahami.',
    cover: projectImage('findfe-ui.webp'),
    links: {
      github: 'https://github.com/AlvitoDwiP/AplikasiCariMitraKopi-main',
    },
    caseStudy: {
      appPreview: {
        imageSrc: projectImage('findfe-ui.webp'),
        imageAlt: 'Preview fitur utama aplikasi FindFe dalam beberapa layar',
        description:
          'Preview ini menunjukkan alur utama aplikasi, mulai dari pencarian mitra, informasi produk kopi, sampai penelusuran lokasi dalam satu tampilan yang mudah diikuti.',
      },
    },
  },
  {
    id: 8,
    slug: 'rentalps-management-system',
    title: 'RentalPS Management System',
    category: 'Fullstack',
    displayCategory: 'Fullstack Developer',
    type: 'Web App',
    shortDescription:
      'Sistem manajemen rental PlayStation berbasis web dengan kontrol console real-time, billing otomatis, dan dashboard analytics untuk operasional bisnis.',
    overview:
      'RentalPS Management System adalah aplikasi web berbasis React untuk mengelola operasional rental PlayStation secara real-time. Sistem ini menangani 15 console secara paralel dengan pendekatan component-driven agar tetap ringan saat dipakai kasir.',
    problem: [
      'Pencatatan manual menyebabkan error billing.',
      'Kasir sulit memonitor banyak console secara bersamaan.',
      'Perhitungan waktu OPEN tidak selalu akurat.',
      'Paket dengan durasi tetap perlu berhenti otomatis.',
      'Owner belum mendapat insight bisnis dari transaksi harian.',
      'Admin dan kasir membutuhkan hak akses yang berbeda.',
    ],
    approach: [
      'Membangun UI React berbasis component dan state management.',
      'Mengganti form CRUD utama dengan console grid interaktif.',
      'Membuat billing engine custom untuk transaksi OPEN dan PACKAGE.',
      'Menyimpan snapshot harga dan produk saat transaksi dimulai.',
      'Menampilkan transaksi aktif lewat side panel tanpa pindah halaman.',
      'Menerapkan role-based authentication menggunakan JWT.',
      'Membagi backend ke service, controller, dan ORM agar modular.',
      'Menggunakan timer berbasis state untuk simulasi real-time tanpa WebSocket.',
    ],
    tools: ['React.js', 'CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'JWT'],
    output:
      'Proyek ini menghasilkan aplikasi operasional dengan interactive console grid, start transaksi 1 klik, billing otomatis per detik, paket durasi tetap, dashboard admin, manajemen produk, manajemen harga, manajemen user, dan laporan transaksi.',
    insights:
      'Project ini menunjukkan bahwa UX operasional lebih penting daripada jumlah fitur. Snapshot data wajib dipakai untuk menjaga transaksi tetap konsisten. Real-time tidak selalu membutuhkan WebSocket jika kebutuhan utamanya adalah feedback cepat di dashboard.',
    cover: projectImage('rentalps-cover-card.webp'),
    links: {
      github: 'https://github.com/AlvitoDwiP/rentalps-management-.git',
    },
    caseStudy: {
      heroSummary:
        'RentalPS Management System dirancang untuk membantu kasir dan admin mengelola rental PlayStation dari satu sistem. Fokusnya ada pada monitoring 15 console, billing otomatis, dan pemisahan role yang jelas.',
      context: [
        'Operasional rental PlayStation bergerak cepat. Kasir perlu melihat status console, memulai transaksi, menambah produk, dan menyelesaikan billing tanpa berpindah halaman terlalu sering.',
        'Sistem ini dibuat sebagai web app React dengan backend modular. Admin mengelola produk, paket, harga, console, user, dan laporan. Kasir fokus pada transaksi aktif dan status console real-time.',
      ],
      problemHighlights: [
        {
          title: 'Billing manual rawan salah',
          description:
            'Perhitungan durasi, paket, produk tambahan, dan grand total sulit dijaga akurat jika masih dicatat manual.',
          implication:
            'Kesalahan kecil bisa langsung berdampak pada pendapatan dan kepercayaan pelanggan.',
        },
        {
          title: 'Monitoring banyak console tidak efisien',
          description:
            'Kasir perlu melihat status available, in use, dan maintenance untuk 15 console dalam satu tampilan.',
          implication: 'Tanpa visual state yang jelas, keputusan operasional menjadi lebih lambat.',
        },
        {
          title: 'Role admin dan kasir harus dipisah',
          description:
            'Admin membutuhkan kontrol data master dan laporan, sedangkan kasir membutuhkan alur transaksi harian.',
          implication:
            'Pemisahan akses membuat sistem lebih aman dan lebih mudah dipakai sesuai tugas masing-masing.',
        },
      ],
      approachGroups: [
        {
          title: 'Interactive Console Grid',
          description:
            'Console ditampilkan sebagai grid visual agar kasir bisa mulai transaksi 1 klik dan membaca status tiap unit dengan cepat.',
        },
        {
          title: 'Custom Billing Engine',
          description:
            'Billing OPEN dihitung per detik, sedangkan PACKAGE memakai durasi tetap dan snapshot harga saat transaksi dimulai.',
        },
        {
          title: 'Side Panel Transaksi Aktif',
          description:
            'Transaksi berjalan ditampilkan di sisi dashboard agar kasir bisa melihat detail, menambah produk, dan menyelesaikan pembayaran tanpa pindah halaman.',
        },
        {
          title: 'Modular Backend',
          description:
            'Backend Node.js dan Express.js dipisah ke controller, service, Prisma ORM, dan autentikasi JWT agar aturan bisnis lebih mudah dirawat.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'UX Operasional',
          title: 'Visual state lebih penting dari banyaknya menu',
          description:
            'Status console dibuat jelas lewat warna dan label agar kasir cepat tahu mana yang tersedia, dipakai, atau maintenance.',
          implication:
            'Dashboard yang mudah dipindai membantu keputusan operasional dibuat lebih cepat.',
        },
        {
          eyebrow: 'Billing',
          title: 'Snapshot menjaga transaksi tetap konsisten',
          description:
            'Harga rental, paket, dan produk disimpan saat transaksi dimulai sehingga histori tetap aman walau data master berubah.',
          implication:
            'Laporan dan grand total tidak ikut berubah karena update harga setelah transaksi berjalan.',
        },
        {
          eyebrow: 'Real-time',
          title: 'Timer state cukup untuk kebutuhan dashboard',
          description:
            'Simulasi real-time dibangun dari state dan timer karena kebutuhan utama adalah estimasi billing yang bergerak di layar kasir.',
          implication:
            'Pendekatan ini membuat sistem tetap ringan tanpa menambah kompleksitas infrastruktur.',
        },
      ],
      impact: [
        'Kasir dapat memonitor 15 console dalam satu dashboard.',
        'Start transaksi bisa dilakukan dengan 1 klik dari console grid.',
        'Billing berjalan otomatis per detik untuk transaksi OPEN.',
        'Dashboard admin membantu membaca revenue, transaksi, produk terlaris, dan stok kritis.',
        'Pemisahan role admin dan kasir membuat alur kerja lebih aman.',
      ],
      appPreview: {
        imageSrc: projectImage('rentalps-login-page.webp'),
        imageAlt: 'Halaman login RentalPS Management System',
        description:
          'Preview ini menampilkan alur utama RentalPS mulai dari login, dashboard admin, halaman kelola, dashboard kasir, transaksi aktif, dan riwayat transaksi.',
        images: [
          {
            src: projectImage('rentalps-login-page.webp'),
            alt: 'Halaman login RentalPS Management System',
            label: 'Login Page',
            caption:
              'Halaman login memisahkan akses admin dan kasir sebelum pengguna masuk ke dashboard kerja.',
          },
          {
            src: projectImage('rentalps-dashboard-admin.webp'),
            alt: 'Dashboard admin RentalPS Management System',
            label: 'Dashboard Admin',
            caption:
              'Dashboard admin merangkum pendapatan, transaksi, produk terlaris, stok kritis, dan akses cepat ke data master.',
          },
          {
            src: projectImage('rentalps-dashboard-kasir.webp'),
            alt: 'Dashboard kasir RentalPS Management System',
            label: 'Dashboard Kasir',
            caption:
              'Dashboard kasir menampilkan 15 console dengan status real-time untuk memulai dan memantau transaksi harian.',
          },
          {
            src: projectImage('rentalps-report-page.webp'),
            alt: 'Halaman laporan RentalPS Management System',
            label: 'Laporan',
            caption:
              'Halaman laporan menampilkan revenue, jumlah transaksi, pendapatan rental, pendapatan produk, dan transaksi selesai.',
          },
          {
            src: projectImage('rentalps-products-page.webp'),
            alt: 'Halaman produk RentalPS Management System',
            label: 'Produk',
            caption:
              'Halaman produk membantu admin mengelola stok, harga, status produk, dan item yang dijual saat transaksi berlangsung.',
          },
          {
            src: projectImage('rentalps-packages-page.webp'),
            alt: 'Halaman paket RentalPS Management System',
            label: 'Paket',
            caption:
              'Halaman paket mengatur durasi dan harga rental berdasarkan tipe console agar kasir bisa memilih paket dengan cepat.',
          },
          {
            src: projectImage('rentalps-pricing-page.webp'),
            alt: 'Halaman harga RentalPS Management System',
            label: 'Harga',
            caption:
              'Halaman harga dipakai admin untuk mengelola tarif OPEN per tipe console tanpa mengubah histori transaksi lama.',
          },
          {
            src: projectImage('rentalps-console-page.webp'),
            alt: 'Halaman console RentalPS Management System',
            label: 'Console',
            caption:
              'Halaman console menampilkan status available, in use, dan maintenance untuk membantu admin memantau unit.',
          },
          {
            src: projectImage('rentalps-users-page.webp'),
            alt: 'Halaman user RentalPS Management System',
            label: 'User',
            caption:
              'Halaman user memisahkan pengelolaan akun kasir, status aktif, dan proteksi akun admin.',
          },
          {
            src: projectImage('rentalps-active-transactions.webp'),
            alt: 'Panel transaksi aktif RentalPS Management System',
            label: 'Transaksi Aktif',
            caption:
              'Panel transaksi aktif membantu kasir melihat detail billing, produk tambahan, dan tombol penyelesaian transaksi.',
          },
          {
            src: projectImage('rentalps-transaction-history.webp'),
            alt: 'Halaman riwayat transaksi RentalPS Management System',
            label: 'Riwayat Transaksi',
            caption:
              'Halaman riwayat transaksi menampilkan daftar transaksi selesai dengan durasi, rental, produk, dan grand total.',
          },
        ],
      },
    },
  },
  {
    id: 9,
    slug: 'spendwise-web-app',
    title: 'SpendWise Web App',
    category: 'Fullstack',
    displayCategory: 'WEB APPS',
    cardVariant: 'web',
    type: 'Web App',
    shortDescription:
      'Aplikasi web untuk mencatat income dan expense, memantau ringkasan keuangan, serta membaca laporan periodik guna mendukung keputusan finansial.',
    overview:
      'SpendWise dibangun untuk membantu pengguna melacak pemasukan dan pengeluaran secara konsisten dalam satu tempat. Sebelum aplikasi ini ada, pencatatan keuangan cenderung manual, tersebar di banyak media, dan sulit dianalisis, sehingga kondisi finansial harian tidak terlihat secara jelas.',
    problem: [
      'Pencatatan pemasukan dan pengeluaran tidak rutin sehingga transaksi sering lupa dicatat.',
      'Data keuangan tersebar di catatan, chat, dan spreadsheet sehingga proses rekap memakan waktu.',
      'Pengguna tidak memiliki ringkasan serta laporan yang cepat dibaca untuk mengambil keputusan finansial.',
    ],
    approach: [
      'Pengguna mencatat transaksi pemasukan dan pengeluaran dengan kategori yang sesuai.',
      'Sistem menyimpan data per pengguna secara aman melalui API terproteksi JWT.',
      'Dashboard menghitung ringkasan kondisi keuangan seperti balance, income, expense, dan transaksi terbaru.',
      'Report menyajikan tren serta breakdown periodik agar kebiasaan finansial lebih mudah dievaluasi.',
    ],
    tools: ['Next.js ', 'TypeScript', 'Go Lang', 'GORM', 'PostgreSQL', 'JWT', 'Validation Helpers'],
    output:
      'SpendWise menyediakan alur lengkap untuk mencatat transaksi income atau expense, mengelola kategori, melihat dashboard ringkasan, memantau report periodik, serta fitur akun seperti login atau register, reset data, dan delete account.',
    insights:
      'SpendWise mencatat transaksi sekaligus mengolah data finansial harian menjadi laporan dan insight yang bisa langsung dipakai untuk evaluasi anggaran.',
    cover: projectImage('spendwise-cover-card.webp'),
    links: {
      github: 'https://github.com/AlvitoDwiP/SpendWise.git',
    },
    caseStudy: {
      heroSummary:
        'SpendWise memusatkan aktivitas pencatatan keuangan pribadi dari transaksi harian sampai report periodik agar pengguna bisa membaca kondisi finansial secara cepat dan akurat.',
      context: [
        'Kebiasaan pencatatan keuangan pribadi sering terhenti karena proses manual terasa merepotkan dan tidak konsisten. Saat data tersebar di banyak tempat, pengguna kehilangan visibilitas terhadap kondisi kas yang sebenarnya.',
        'SpendWise dirancang sebagai web app yang menyatukan pencatatan, pengelolaan kategori, ringkasan dashboard, dan report periodik dalam satu alur yang mudah dipakai setiap hari.',
      ],
      problemHighlights: [
        {
          title: 'Pencatatan tidak konsisten',
          description:
            'Transaksi pemasukan dan pengeluaran sering tidak tercatat pada waktu kejadian.',
          implication:
            'Data historis menjadi tidak lengkap, sehingga evaluasi arus kas harian sulit dipercaya.',
        },
        {
          title: 'Data tersebar di banyak media',
          description:
            'Informasi keuangan tersebar di catatan manual, chat, dan spreadsheet terpisah.',
          implication:
            'Rekap bulanan menjadi lambat dan rawan salah karena pengguna harus menggabungkan data secara manual.',
        },
        {
          title: 'Tidak ada ringkasan cepat',
          description:
            'Pengguna kesulitan membaca posisi keuangan tanpa dashboard dan report yang ringkas.',
          implication: 'Keputusan finansial sering berbasis perkiraan, bukan data aktual.',
        },
      ],
      approachGroups: [
        {
          title: 'Pencatatan Transaksi',
          description:
            'Pengguna mencatat income dan expense dengan kategori yang jelas agar data keuangan tersusun rapi sejak awal.',
        },
        {
          title: 'Keamanan Data Pengguna',
          description:
            'Autentikasi JWT dan API terproteksi memastikan data transaksi tersimpan aman untuk setiap akun pengguna.',
        },
        {
          title: 'Dashboard Ringkasan',
          description:
            'Sistem menghitung balance, total income, total expense, serta transaksi terbaru untuk pembacaan kondisi keuangan secara cepat.',
        },
        {
          title: 'Report Periodik',
          description:
            'Laporan tren dan breakdown kategori membantu pengguna mengevaluasi kebiasaan finansial dari waktu ke waktu.',
        },
      ],
      insightHighlights: [
        {
          eyebrow: 'Nilai Utama',
          title: 'Data transaksi berubah menjadi insight yang dapat ditindaklanjuti',
          description:
            'SpendWise menerjemahkan catatan transaksi harian menjadi ringkasan praktis untuk evaluasi finansial.',
          implication:
            'Pengguna bisa mengambil keputusan keuangan dengan dasar data yang lebih jelas.',
        },
        {
          eyebrow: 'Konsistensi',
          title: 'Alur sederhana membantu kebiasaan pencatatan tetap berjalan',
          description:
            'Form input transaksi yang cepat dan rapi mendorong pengguna lebih rutin mencatat pemasukan dan pengeluaran harian.',
          implication:
            'Data keuangan menjadi lebih lengkap sehingga evaluasi bulanan tidak lagi bergantung pada ingatan.',
        },
        {
          eyebrow: 'Kontrol Pengeluaran',
          title: 'Ringkasan periodik mempercepat deteksi pengeluaran berulang',
          description:
            'Dashboard dan report memudahkan pengguna melihat kategori dengan beban biaya terbesar dan pola pengeluaran yang meningkat.',
          implication:
            'Pengguna bisa segera melakukan penyesuaian anggaran sebelum kebocoran biaya menjadi lebih besar.',
        },
      ],
      impact: [
        'Pengguna lebih sadar arus kas karena pemasukan dan pengeluaran tercatat rapi.',
        'Kebocoran pengeluaran lebih cepat terdeteksi melalui dashboard ringkasan dan report.',
        'Keputusan keuangan menjadi lebih objektif karena mengacu pada data transaksi, alih-alih perkiraan semata.',
      ],
      appPreview: {
        imageSrc: projectImage('spendwise-login-modal.webp'),
        imageAlt: 'Login page SpendWise dengan opsi Google dan email/password',
        description:
          'Preview aplikasi menampilkan alur utama mulai dari autentikasi, input transaksi, manajemen kategori, dashboard ringkasan, hingga report periodik.',
        images: [
          {
            src: projectImage('spendwise-login-modal.webp'),
            alt: 'Modal login SpendWise dengan Google sign-in dan email/password',
            label: 'Login Page',
            caption:
              'Halaman autentikasi menyediakan opsi login Google maupun email/password untuk mendukung akses akun yang fleksibel.',
          },
          {
            src: projectImage('spendwise-dashboard-populated.webp'),
            alt: 'Dashboard SpendWise setelah data transaksi masuk',
            label: 'Dashboard Overview',
            caption:
              'Halaman utama menampilkan ringkasan kondisi finansial, insight pengeluaran, grafik spending overview, dan daftar transaksi terbaru dalam satu layar.',
          },
          {
            src: projectImage('spendwise-add-transaction-manual.webp'),
            alt: 'Modal tambah transaksi manual di SpendWise',
            label: 'Add Transaction (Manual)',
            caption:
              'Form manual untuk mencatat tipe, nominal, kategori, tanggal, dan catatan transaksi agar input harian tetap cepat.',
          },
          {
            src: projectImage('spendwise-add-transaction-receipt.webp'),
            alt: 'Modal Receipt Assist untuk scan struk transaksi di SpendWise',
            label: 'Add Transaction (Receipt Assist)',
            caption:
              'Fitur Receipt Assist memberi opsi upload atau foto struk untuk membantu percepatan input transaksi dari bukti belanja.',
          },
          {
            src: projectImage('spendwise-transactions-page.webp'),
            alt: 'Halaman daftar transaksi SpendWise dengan filter dan pencarian',
            label: 'Transactions Page',
            caption:
              'Halaman transaksi menyediakan filter income/expense/all dan kolom pencarian agar pengguna lebih mudah menelusuri histori transaksi.',
          },
          {
            src: projectImage('spendwise-categories-page.webp'),
            alt: 'Halaman manajemen kategori pemasukan dan pengeluaran di SpendWise',
            label: 'Categories Management',
            caption:
              'Pengguna dapat mengelola kategori income dan expense agar proses pencatatan transaksi tetap rapi dan konsisten.',
          },
          {
            src: projectImage('spendwise-report-page.webp'),
            alt: 'Halaman report SpendWise dengan periode, ringkasan, dan tren pengeluaran',
            label: 'Report Page',
            caption:
              'Report periodik menampilkan ringkasan income, expense, net, jumlah transaksi, serta breakdown kategori dan tren pengeluaran.',
          },
          {
            src: projectImage('spendwise-guest-dashboard.webp'),
            alt: 'Tampilan dashboard SpendWise untuk pengguna guest sebelum login',
            label: 'Guest State',
            caption:
              'Kondisi guest menunjukkan empty state dengan ajakan sign-in sehingga alur onboarding pengguna baru menjadi lebih jelas.',
          },
        ],
      },
    },
  },
  {
    id: 10,
    slug: 'analisis-aktifitas-penayangan-pengguna-vidio',
    title: 'Analisis Aktifitas Penayangan Pengguna Vidio',
    category: 'Data Analytics',
    shortDescription:
      'Analisis perilaku penayangan pengguna Vidio untuk memahami pola konsumsi konten, waktu tonton, dan preferensi kategori tayangan.',
    overview:
      'Proyek ini menganalisis aktivitas penayangan pengguna platform Vidio untuk membaca pola watch time, frekuensi penayangan, dan preferensi konten berdasarkan segmen pengguna dan periode waktu tertentu.',
    problem: [
      'Perubahan kebiasaan menonton pengguna tidak selalu terlihat jelas hanya dari total view.',
      'Tim membutuhkan pemetaan konten dan periode waktu dengan engagement tertinggi.',
      'Diperlukan insight yang bisa dipakai untuk optimasi strategi konten dan retensi pengguna.',
    ],
    approach: [
      'Melakukan data cleaning dan validasi data aktivitas penayangan agar metrik dapat dihitung konsisten.',
      'Menganalisis pola durasi tonton, frekuensi sesi, dan kategori konten yang paling sering diakses.',
      'Menyusun visualisasi tren penayangan per periode untuk menemukan puncak dan penurunan aktivitas pengguna.',
      'Meringkas insight utama untuk rekomendasi optimasi konten dan pengalaman pengguna.',
    ],
    tools: ['Python', 'Pandas', 'Google Colab'],
    output:
      'Proyek menghasilkan analisis perilaku penayangan, visualisasi tren aktivitas pengguna, serta rekomendasi berbasis data untuk peningkatan engagement.',
    insights:
      'Hasil analisis menunjukkan bahwa pola penayangan dipengaruhi kombinasi jenis konten dan waktu akses. Pemahaman atas segmen dan periode paling aktif membantu penjadwalan publikasi konten secara lebih tepat.',
    cover: projectImage('vidio-analysis-cover-card.webp'),
    caseStudy: {
      appPreview: {
        imageSrc: projectImage('vidio-analysis-02.webp'),
        imageAlt: 'Slide latar belakang dan tujuan analisis aktivitas penayangan pengguna Vidio',
        description:
          'Preview ini merangkum alur analisis aktivitas penayangan pengguna Vidio, mulai dari konteks dataset, data preparation, analisis perilaku pengguna, hingga kesimpulan dan rekomendasi.',
        images: [
          {
            src: projectImage('vidio-analysis-02.webp'),
            alt: 'Slide latar belakang dan tujuan analisis aktivitas penayangan pengguna Vidio',
            label: 'Latar Belakang & Tujuan',
            caption:
              'Slide pembuka menjelaskan konteks dataset, tujuan utama analisis, fokus analisis, dan output yang diharapkan.',
          },
          {
            src: projectImage('vidio-analysis-03.webp'),
            alt: 'Slide ringkasan dataset aktivitas pengguna Vidio',
            label: 'Ringkasan Dataset',
            caption:
              'Ringkasan metrik dasar dataset selama 15 hari, termasuk total penayangan, unique users, unique sessions, dan jumlah konten unik.',
          },
          {
            src: projectImage('vidio-analysis-04.webp'),
            alt: 'Slide persiapan data dan proses cleaning',
            label: 'Persiapan Data',
            caption:
              'Menjelaskan tahapan cleaning, konversi tipe data, penanganan duplikat, dan pembuatan kolom turunan untuk analisis waktu.',
          },
          {
            src: projectImage('vidio-analysis-05.webp'),
            alt: 'Slide insight missing values pada dataset',
            label: 'Insight Missing Values',
            caption:
              'Menunjukkan bahwa missing values bersifat structural missing sesuai konteks tipe konten dan platform, bukan data rusak.',
          },
          {
            src: projectImage('vidio-analysis-06.webp'),
            alt: 'Slide gambaran umum metrik aktivitas pengguna',
            label: 'Gambaran Umum Aktivitas',
            caption:
              'Menampilkan metrik utama penayangan dan insight perbedaan mean vs median durasi tonton.',
          },
          {
            src: projectImage('vidio-analysis-07.webp'),
            alt: 'Slide tren aktivitas harian selama periode analisis',
            label: 'Tren Aktivitas Harian',
            caption:
              'Visualisasi tren total penayangan dan users per hari untuk melihat puncak aktivitas dalam periode observasi.',
          },
          {
            src: projectImage('vidio-analysis-08.webp'),
            alt: 'Slide pola aktivitas pengguna per jam',
            label: 'Pola Aktivitas Per Jam',
            caption:
              'Distribusi penayangan per jam yang menyorot prime time dan momentum terbaik untuk publikasi konten.',
          },
          {
            src: projectImage('vidio-analysis-09.webp'),
            alt: 'Slide distribusi durasi tonton per rentang waktu',
            label: 'Distribusi Durasi Tonton',
            caption:
              'Membaca pola durasi sesi dari sangat singkat hingga loyal viewers untuk memahami karakter perilaku menonton.',
          },
          {
            src: projectImage('vidio-analysis-10.webp'),
            alt: 'Slide distribusi platform akses pengguna Vidio',
            label: 'Distribusi Platform',
            caption:
              'Menunjukkan dominasi ekosistem mobile dalam volume penayangan dan implikasinya terhadap prioritas optimasi produk.',
          },
          {
            src: projectImage('vidio-analysis-11.webp'),
            alt: 'Slide engagement per platform berdasarkan volume dan durasi',
            label: 'Engagement Per Platform',
            caption:
              'Membandingkan volume penayangan dan rata-rata durasi tonton per platform untuk melihat kualitas engagement.',
          },
          {
            src: projectImage('vidio-analysis-12.webp'),
            alt: 'Slide performa kategori konten berdasarkan jumlah penayangan',
            label: 'Performa Kategori Konten',
            caption:
              'Menganalisis kategori konten paling banyak ditonton dan gap antar kategori dalam menarik traffic.',
          },
          {
            src: projectImage('vidio-analysis-13.webp'),
            alt: 'Slide tingkat penyelesaian tontonan per kategori',
            label: 'Tingkat Penyelesaian Tontonan',
            caption:
              'Membandingkan completion rate antar kategori untuk mengukur kualitas konsumsi konten di samping volume tayangan.',
          },
          {
            src: projectImage('vidio-analysis-14.webp'),
            alt: 'Slide perbandingan perilaku user login dan tidak login',
            label: 'Login vs Non-Login',
            caption:
              'Menunjukkan perbedaan durasi dan completion rate antara user login dan non-login sebagai dasar strategi konversi.',
          },
          {
            src: projectImage('vidio-analysis-15.webp'),
            alt: 'Slide perbandingan perilaku user premium dan gratis',
            label: 'Premium vs Gratis',
            caption:
              'Menyorot bahwa user premium memiliki engagement lebih dalam walau volume tayang lebih kecil.',
          },
          {
            src: projectImage('vidio-analysis-16.webp'),
            alt: 'Slide analisis sumber trafik berdasarkan volume dan completion rate',
            label: 'Analisis Sumber Trafik',
            caption:
              'Mengevaluasi kualitas sumber trafik dari sisi completion rate agar keputusan akuisisi lebih efektif.',
          },
          {
            src: projectImage('vidio-analysis-17.webp'),
            alt: 'Slide ringkasan insight kunci analisis aktivitas pengguna Vidio',
            label: 'Ringkasan Insight Kunci',
            caption:
              'Merangkum temuan utama yang dapat langsung diterjemahkan menjadi prioritas strategi produk dan konten.',
          },
          {
            src: projectImage('vidio-analysis-18.webp'),
            alt: 'Slide kesimpulan dan rekomendasi analisis',
            label: 'Kesimpulan & Rekomendasi',
            caption:
              'Slide penutup berisi rekomendasi aksi prioritas dari hasil analisis untuk optimasi engagement pengguna.',
          },
        ],
      },
    },
    links: {
      notebook:
        'https://colab.research.google.com/drive/1y4gubQiYT3VJ09iCrKobJM2Tg7F3fDNY?usp=sharing',
      notebookLabel: 'Google Colab',
      ppt: 'https://canva.link/pam545jqkyhhdgu',
      pptLabel: 'PPT Canva',
    },
  },
].sort((a, b) => b.id - a.id)
