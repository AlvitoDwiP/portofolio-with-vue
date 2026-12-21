<script setup>
import { ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import EducationCard from '@/components/EducationCard.vue'
import BaseContainer from '@/components/BaseContainer.vue'
import { siteConfig } from '@/data/site'
import pythonLogo from '@/assets/images/tool-logos/python2.ico'
import pandasLogo from '@/assets/images/tool-logos/pandas.svg'
import numpyLogo from '@/assets/images/tool-logos/numpy.svg'
import powerbiLogo from '@/assets/images/tool-logos/powerbi.webp'
import tableauLogo from '@/assets/images/tool-logos/tableau.ico'
import mysqlLogo from '@/assets/images/tool-logos/mysql2.ico'
import excelLogo from '@/assets/images/tool-logos/excel.webp'
import lookerStudioLogo from '@/assets/images/tool-logos/lookerstudio.ico'
import colabLogo from '@/assets/images/tool-logos/googlecolab2.webp'
import vueLogo from '@/assets/images/tool-logos/vue.svg'
import reactLogo from '@/assets/images/tool-logos/react.svg'
import nextjsLogo from '@/assets/images/tool-logos/nextjs.webp'
import laravelLogo from '@/assets/images/tool-logos/laravel.svg'
import nestjsLogo from '@/assets/images/tool-logos/nestjs.webp'
import fastapiLogo from '@/assets/images/tool-logos/fastapi.webp'
import nodejsLogo from '@/assets/images/tool-logos/nodejs.svg'
import tailwindLogo from '@/assets/images/tool-logos/tailwind.svg'
import postgresqlLogo from '@/assets/images/tool-logos/postgresql.webp'
import javascriptLogo from '@/assets/images/tool-logos/javascript2.webp'
import typescriptLogo from '@/assets/images/tool-logos/typescript.webp'
import gitLogo from '@/assets/images/tool-logos/git.svg'

const activeExpertiseTab = ref('01')

const expertiseGroups = [
  {
    index: '01',
    title: 'Data analyst',
    summary:
      'Pengolahan data harian, otomasi alur ekstraksi, pemeriksaan kualitas dan rekonsiliasi lintas sumber, serta pembuatan dashboard yang mudah dibaca.',
    capabilities: [
      'Data cleaning & rekonsiliasi',
      'Otomasi alur pengolahan data',
      'Audit kualitas & query SQL',
      'Visualisasi & dashboarding',
    ],
    toolGroups: [
      {
        label: 'Tools utama',
        items: [
          { name: 'Python', src: pythonLogo },
          { name: 'Pandas', src: pandasLogo },
          { name: 'NumPy', src: numpyLogo },
          { name: 'Power BI', src: powerbiLogo },
          { name: 'Tableau', src: tableauLogo },
          { name: 'MySQL', src: mysqlLogo },
          { name: 'Excel', src: excelLogo },
          { name: 'Looker Studio', src: lookerStudioLogo },
          { name: 'Colab', src: colabLogo },
        ],
      },
    ],
  },
  {
    index: '02',
    title: 'Fullstack developer',
    summary:
      'Pengembangan aplikasi web operasional multi-peran, portal data, REST API, serta sistem pemantauan dan pelaporan otomatis dalam berbagai format.',
    capabilities: [
      'Aplikasi web & alur multi-peran',
      'REST API & backend logic',
      'Database relasional & kontrol akses',
      'Pemantauan & ekspor laporan',
    ],
    toolGroups: [
      {
        label: 'Framework & library',
        items: [
          { name: 'Vue.js', src: vueLogo },
          { name: 'React', src: reactLogo },
          { name: 'Next.js', src: nextjsLogo },
          { name: 'Laravel', src: laravelLogo },
          { name: 'NestJS', src: nestjsLogo },
          { name: 'FastAPI', src: fastapiLogo },
          { name: 'Tailwind CSS', src: tailwindLogo },
        ],
      },
      {
        label: 'Bahasa & lainnya',
        items: [
          { name: 'JavaScript', src: javascriptLogo },
          { name: 'TypeScript', src: typescriptLogo },
          { name: 'Python', src: pythonLogo },
          { name: 'Node.js', src: nodejsLogo },
          { name: 'PostgreSQL', src: postgresqlLogo },
          { name: 'Git', src: gitLogo },
        ],
      },
    ],
  },
]
</script>

<template>
  <section
    id="tentang-saya"
    class="relative overflow-hidden bg-canvas py-12 md:py-16 lg:py-24 scroll-mt-24"
  >
    <BaseContainer class="[--container-width:80rem]">
      <div class="border-t border-border pt-10 md:pt-14">
        <!-- Part 1: Tentang Saya + Pendidikan (left column pinned on desktop) -->
        <div class="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <div class="space-y-5 lg:sticky lg:top-28 lg:col-span-5">
            <h2
              class="font-display text-3xl font-semibold tracking-tight text-textPrimary sm:text-4xl lg:text-5xl"
            >
              Tentang saya
            </h2>
            <p
              class="border-b border-border pb-5 font-display text-lg font-medium leading-relaxed text-textPrimary sm:text-xl lg:text-2xl"
            >
              {{ siteConfig.headline }}
            </p>

            <div class="hidden flex-wrap gap-2 pt-1 lg:flex">
              <a
                href="#proyek"
                class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-surface px-3 py-1.5 text-xs font-medium"
              >
                <span>Lihat proyek</span>
                <ArrowRight class="h-3.5 w-3.5 text-accent" :stroke-width="1.5" />
              </a>
              <a
                href="#pengalaman"
                class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-surface px-3 py-1.5 text-xs font-medium"
              >
                <span>Riwayat pengalaman</span>
                <ArrowRight class="h-3.5 w-3.5 text-accent" :stroke-width="1.5" />
              </a>
              <a
                href="#kontak"
                class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-surface px-3 py-1.5 text-xs font-medium"
              >
                <span>Hubungi saya</span>
                <ArrowRight class="h-3.5 w-3.5 text-accent" :stroke-width="1.5" />
              </a>
            </div>
          </div>

          <div class="space-y-5 lg:col-span-7 lg:pt-8">
            <p class="max-w-[65ch] text-sm leading-7 text-textSecondary sm:text-base">
              Saya lulusan Teknologi Informasi Universitas Jember (IPK 3.76/4.00) dengan fokus pada
              data analytics dan fullstack web development. Sebelum menulis query atau kode, saya
              terbiasa memetakan alur bisnis dan masalah yang ingin dijawab, lalu menyajikannya
              lewat laporan, dashboard, atau aplikasi web agar mudah dipakai tim.
            </p>
            <p class="max-w-[65ch] text-sm leading-7 text-textSecondary sm:text-base">
              Pengalaman sebagai Asisten Dosen GIS, Asisten Lab Smart Agriculture, serta magang di
              Perum Perhutani melatih saya melakukan data cleaning di lapangan dan menjelaskan
              konsep teknis secara ringkas kepada rekan kerja lintas divisi.
            </p>

            <!-- Merged Education Card -->
            <div class="pt-2">
              <EducationCard />
            </div>
          </div>
        </div>

        <!-- Divider -->
        <div class="my-10 border-t border-border md:my-14"></div>

        <!-- Part 2: Keahlian & Stack (Tabbed on mobile, 2-column on desktop) -->
        <div class="mb-5 md:mb-8">
          <h3
            class="font-display text-2xl font-semibold tracking-tight text-textPrimary sm:text-3xl"
          >
            Keahlian &amp; stack
          </h3>
        </div>

        <!-- Mobile tab switcher -->
        <div
          class="mb-5 grid grid-cols-2 gap-2 rounded-sm border border-border bg-secondaryBg p-1 md:hidden"
        >
          <button
            v-for="group in expertiseGroups"
            :key="group.index"
            type="button"
            class="min-h-[40px] rounded-sm px-3 text-xs font-medium transition-colors duration-200"
            :class="
              activeExpertiseTab === group.index
                ? 'bg-surface text-textPrimary'
                : 'text-textSecondary hover:text-textPrimary'
            "
            @click="activeExpertiseTab = group.index"
          >
            {{ group.title }}
          </button>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-10">
          <article
            v-for="group in expertiseGroups"
            :key="group.index"
            class="flex flex-col rounded-sm border border-border bg-surface p-5 sm:p-7"
            :class="activeExpertiseTab === group.index ? 'flex' : 'hidden md:flex'"
          >
            <div class="flex items-baseline gap-2.5 border-b border-border pb-3.5">
              <span class="text-xs font-medium text-accent tabular-nums">{{ group.index }}</span>
              <h4 class="font-display text-xl font-semibold text-textPrimary">
                {{ group.title }}
              </h4>
            </div>

            <p class="mt-3.5 text-sm leading-6 text-textSecondary">
              {{ group.summary }}
            </p>

            <ul class="mt-4 grid grid-cols-1 gap-1.5 text-sm text-textPrimary sm:grid-cols-2">
              <li v-for="item in group.capabilities" :key="item" class="flex items-center gap-2">
                <span class="h-1 w-1 shrink-0 rounded-full bg-accent"></span>
                <span>{{ item }}</span>
              </li>
            </ul>

            <div class="mt-5 space-y-4 border-t border-border pt-4">
              <div v-for="toolGroup in group.toolGroups" :key="toolGroup.label">
                <p class="mb-2 text-xs font-medium text-textMuted">{{ toolGroup.label }}</p>
                <div class="flex flex-wrap gap-1.5 sm:gap-2">
                  <span
                    v-for="tool in toolGroup.items"
                    :key="tool.name"
                    class="inline-flex items-center gap-1.5 rounded-sm border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-textPrimary"
                  >
                    <img
                      v-if="tool.src"
                      :src="tool.src"
                      :alt="tool.name"
                      class="h-3.5 w-3.5 shrink-0 object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{{ tool.name }}</span>
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>
