import { createAssetUrl } from '@/utils/createAssetUrl'

export const siteConfig = {
  name: 'Alvito Dwinova Permana',
  brandName: 'Alvito',
  role: 'Data Analyst & Fullstack Developer',
  location: 'Indonesia',
  email: 'vdwinova@gmail.com',
  githubUrl: 'https://github.com/AlvitoDwiP',
  linkedinUrl: 'https://www.linkedin.com/in/alvito-dwinova-permana-90a7b82ab',
  resumeDownloads: {
    buttonLabel: 'Download Resume',
    options: [
      {
        id: 'fullstack',
        label: 'Resume (Fullstack Dev)',
        url: createAssetUrl('resume-fullstack-dev.pdf'),
        downloadName: 'Alvito Dwinova P. - Resume Fullstack Dev.pdf',
      },
      {
        id: 'data-analyst',
        label: 'Resume (Data Analyst)',
        url: createAssetUrl('resume-data-analyst-en.pdf'),
        downloadName: 'Alvito Dwinova P. - Resume Data Analyst.pdf',
      },
      {
        id: 'it-officer',
        label: 'Resume (IT Officer)',
        languages: [
          {
            id: 'it-officer-en',
            label: 'EN',
            title: 'Download Resume IT Officer (English)',
            url: createAssetUrl('resume-it-officer-en.pdf'),
            downloadName: 'Alvito Dwinova P. - Resume IT Officer (EN).pdf',
          },
          {
            id: 'it-officer-id',
            label: 'ID',
            title: 'Download Resume IT Officer (Indonesia)',
            url: createAssetUrl('resume-it-officer-id.pdf'),
            downloadName: 'Alvito Dwinova P. - Resume IT Officer (ID).pdf',
          },
        ],
      },
      {
        id: 'it-support',
        label: 'Resume (IT Support)',
        url: createAssetUrl('resume-it-support.pdf'),
        downloadName: 'Alvito Dwinova P. - Resume IT Support.pdf',
      },
    ],
  },
  portrait: {
    src: createAssetUrl('profile-photo-hero.webp'),
    alt: 'Foto profesional Alvito Dwinova Permana',
  },
  eyebrow: 'Portofolio',
  headline: 'Analisis data dan pengembangan web untuk kebutuhan operasional harian',
  summary:
    'Mengubah data operasional menjadi laporan dan dashboard terukur, serta mengembangkan aplikasi web untuk mendukung pengambilan keputusan.',
  description:
    'Portofolio Alvito Dwinova Permana yang berisi proyek data analytics, pengembangan web fullstack, dan pengalaman kerja.',
  availability: 'Terbuka untuk posisi full-time, freelance, dan kolaborasi proyek',
  stack: ['Python', 'SQL', 'Tableau', 'Laravel', 'Vue'],
}
