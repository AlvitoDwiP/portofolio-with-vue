import { createAssetUrl } from '@/utils/createAssetUrl'
import digitalTalentAcademyLogo from '@/assets/images/certifications/digital-talent-academy-logo.webp'
import dsareaLogo from '@/assets/images/certifications/dsarea-logo.webp'
import hariseninLogo from '@/assets/images/certifications/harisenin-logo.webp'
import myskillLogo from '@/assets/images/certifications/myskill-logo.webp'
import revouLogo from '@/assets/images/certifications/revou-logo.webp'
import udemyLogo from '@/assets/images/certifications/udemy-logo.webp'

export const certifications = [
  {
    id: 'cisco-ccnav7-switching-routing-wireless-essentials',
    title: 'CCNAv7: Switching, Routing, and Wireless Essentials',
    provider: 'Cisco Networking Academy',
    description:
      'Dasar switching, VLAN, routing statis dan dinamis, serta konfigurasi jaringan nirkabel (selesai 09 Jul 2023, Cert ID: d25aa62e-718b-489b-93c8-fcba3a4102af).',
    skills: ['Switching', 'Routing', 'VLAN', 'Wireless', 'Cisco IOS'],
    badge: 'CN',
    url: createAssetUrl('certificates/ccnav7-srwe-cisco.pdf'),
  },
  {
    id: 'harisenin-bootcamp-hbsc-data-analyst-batch-4',
    title: 'Bootcamp HBSC Data Analyst Batch 4',
    provider: 'Harisenin.com',
    description:
      'Bootcamp analisis data end-to-end dengan proyek simulasi: eksplorasi data memakai Excel dan SQL, pengolahan data dengan Python, pembuatan dashboard di Looker Studio, serta penyusunan laporan.',
    skills: ['Excel', 'SQL', 'Python', 'Looker Studio', 'Data Visualization'],
    thumbnail: hariseninLogo,
    thumbnailAlt: 'Logo Harisenin.com',
    url: 'https://www.linkedin.com/in/alvito-dwinova-permana-90a7b82ab/overlay/Position/2890020286/treasury/?profileId=ACoAAEqw-hoBpjb7XA9CfY5bxB8UNItRwmFw6Rw',
  },
  {
    id: 'revou-data-analytics-mini-course',
    title: 'Data Analytics Mini Course',
    provider: 'RevoU',
    description:
      'Dasar analisis data, studi kasus bisnis, dan pembacaan metrik untuk mendukung keputusan.',
    skills: ['Data Analytics', 'Business Case Study', 'Career Preparation'],
    thumbnail: revouLogo,
    thumbnailAlt: 'Logo RevoU',
  },
  {
    id: 'dsarea-bootcamp-data-analytics-visualization',
    title: 'Bootcamp Data Analytics & Visualization',
    provider: 'Dsarea',
    description:
      'Pengolahan data, visualisasi, statistik dasar, dan penyusunan dashboard dengan Excel, SQL, Python, dan Power BI.',
    skills: ['Excel', 'SQL', 'Python', 'Power BI'],
    thumbnail: dsareaLogo,
    thumbnailAlt: 'Logo Dsarea',
  },
  {
    id: 'associate-data-scientist',
    title: 'Associate Data Scientist',
    provider: 'Digital Talent Academy',
    description:
      'Fondasi data science dan penyusunan alur analisis data dari pembersihan hingga pemodelan dasar.',
    skills: ['Data Science', 'Analytics Thinking'],
    thumbnail: digitalTalentAcademyLogo,
    thumbnailAlt: 'Logo Digital Talent Academy',
  },
  {
    id: 'natural-language-processing',
    title: 'Natural Language Processing',
    provider: 'Udemy',
    description: 'Pemrosesan teks, pipeline NLP, dan teknik dasar mengolah data bahasa.',
    skills: ['NLP', 'Text Processing'],
    thumbnail: udemyLogo,
    thumbnailAlt: 'Logo Udemy',
  },
  {
    id: 'microsoft-excel-advanced',
    title: 'Microsoft Excel Advanced',
    provider: 'Udemy',
    description:
      'Teknik Excel lanjutan untuk pembersihan data, pelaporan otomatis, dan analisis tabel.',
    skills: ['Excel', 'Reporting'],
    thumbnail: udemyLogo,
    thumbnailAlt: 'Logo Udemy',
  },
  {
    id: 'fullstack-devops',
    title: 'Fullstack DevOps',
    provider: 'Udemy',
    description:
      'Alur pengembangan web modern, deployment aplikasi, dan koordinasi antara pengembangan serta operasional.',
    skills: ['DevOps', 'Deployment'],
    thumbnail: udemyLogo,
    thumbnailAlt: 'Logo Udemy',
  },
  {
    id: 'data-science-mastery',
    title: 'Data Science Mastery',
    provider: 'Udemy',
    description: 'Eksplorasi data, metode analisis, dan cara menyampaikan temuan secara ringkas.',
    skills: ['Data Science', 'Insight Generation'],
    thumbnail: udemyLogo,
    thumbnailAlt: 'Logo Udemy',
  },
  {
    id: 'ai-engineer-explorer',
    title: 'AI Engineer Explorer',
    provider: 'Udemy',
    description:
      'Pengenalan peran AI engineer, contoh penggunaan praktis, dan pola integrasi AI pada produk digital.',
    skills: ['AI Fundamentals', 'Applied AI'],
    thumbnail: udemyLogo,
    thumbnailAlt: 'Logo Udemy',
  },
  {
    id: 'sql-complete-guide',
    title: 'SQL Complete Guide',
    provider: 'Udemy',
    description:
      'Query relasional, filtering, agregasi, dan pembacaan data lintas tabel untuk kebutuhan pelaporan.',
    skills: ['SQL', 'Relational Data'],
    thumbnail: udemyLogo,
    thumbnailAlt: 'Logo Udemy',
  },
  {
    id: 'python-data-analysis',
    title: 'Python Data Analysis',
    provider: 'MySkill',
    description:
      'Penggunaan Python untuk pembersihan data, eksplorasi awal, dan penyiapan dataset.',
    skills: ['Python', 'Data Analysis'],
    thumbnail: myskillLogo,
    thumbnailAlt: 'Logo MySkill',
  },
  {
    id: 'python-fundamental',
    title: 'Python Fundamental',
    provider: 'MySkill',
    description: 'Dasar pemrograman Python sebagai fondasi automasi dan pengolahan data.',
    skills: ['Python', 'Programming Basics'],
    thumbnail: myskillLogo,
    thumbnailAlt: 'Logo MySkill',
  },
  {
    id: 'data-science-data-analysis',
    title: 'Data Science & Data Analysis',
    provider: 'MySkill',
    description:
      'Penerapan dasar data analysis dan data science untuk pengambilan keputusan berbasis data.',
    skills: ['Data Analysis', 'Decision Making'],
    thumbnail: myskillLogo,
    thumbnailAlt: 'Logo MySkill',
  },
]

export const certificationAttachment = {
  title: 'Lampiran Sertifikat',
  description: 'Seluruh sertifikat dapat dilihat melalui profil LinkedIn saya.',
  ctaLabel: 'Lihat Sertifikat',
  ctaUrl: 'https://www.linkedin.com/in/alvito-dwinova-permana-90a7b82ab/details/certifications/',
}
