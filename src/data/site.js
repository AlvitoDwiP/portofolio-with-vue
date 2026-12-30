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
        languages: [
          {
            id: 'fullstack-en',
            label: 'EN',
            title: 'Download Resume Software Engineer / Fullstack Dev (English)',
            url: createAssetUrl('resume-fullstack-dev-en.pdf'),
            downloadName: 'Alvito Dwinova P. - Resume Software Engineer (EN).pdf',
          },
          {
            id: 'fullstack-id',
            label: 'ID',
            title: 'Download Resume Software Engineer / Fullstack Dev (Indonesia)',
            url: createAssetUrl('resume-fullstack-dev-id.pdf'),
            downloadName: 'Alvito Dwinova P. - Resume Software Engineer (ID).pdf',
          },
        ],
      },
      {
        id: 'data-analyst',
        label: 'Resume (Data Analyst)',
        languages: [
          {
            id: 'data-analyst-en',
            label: 'EN',
            title: 'Download Resume Data Analyst (English)',
            url: createAssetUrl('resume-data-analyst-en.pdf'),
            downloadName: 'Alvito Dwinova P. - Resume Data Analyst (EN).pdf',
          },
          {
            id: 'data-analyst-id',
            label: 'ID',
            title: 'Download Resume Data Analyst (Indonesia)',
            url: createAssetUrl('resume-data-analyst-id.pdf'),
            downloadName: 'Alvito Dwinova P. - Resume Data Analyst (ID).pdf',
          },
        ],
      },
      {
        id: 'it-support',
        label: 'Resume (IT Support / Officer)',
        languages: [
          {
            id: 'it-support-en',
            label: 'EN',
            title: 'Download Resume IT Support / Officer (English)',
            url: createAssetUrl('resume-it-support-en.pdf'),
            downloadName: 'Alvito Dwinova P. - Resume IT Support (EN).pdf',
          },
          {
            id: 'it-support-id',
            label: 'ID',
            title: 'Download Resume IT Support / Officer (Indonesia)',
            url: createAssetUrl('resume-it-support-id.pdf'),
            downloadName: 'Alvito Dwinova P. - Resume IT Support (ID).pdf',
          },
        ],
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
