<script setup>
import { computed, inject, nextTick, ref, watch } from 'vue'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutGrid,
  SlidersHorizontal,
} from 'lucide-vue-next'
import ProjectCard from '@/components/projects/ProjectCard.vue'
import ProjectPreviewModal from '@/components/projects/ProjectPreviewModal.vue'
import ProjectFilter from '@/components/projects/ProjectFilter.vue'
import BaseContainer from '@/components/BaseContainer.vue'
import { resolveProjectCardVariant } from '@/components/projects/projectCardVariants'
import { createProjectThumbnail } from '@/utils/createProjectThumbnail'

const props = defineProps({
  projects: {
    type: Array,
    required: true,
  },
})

const activeFilter = ref('Semua')
const showAllGrid = ref(false)
const activeSlide = ref(0)
const selectedProject = ref(null)
const carouselRef = ref(null)
const sectionRef = ref(null)
const scrollToElement = inject('scrollToElement', null)

const categories = computed(() => [
  'Semua',
  ...new Set(props.projects.map((project) => project.category)),
])

const filteredProjects = computed(() =>
  activeFilter.value === 'Semua'
    ? props.projects
    : props.projects.filter((project) => project.category === activeFilter.value)
)

const totalSlides = computed(() => filteredProjects.value.length)

const progressRatio = computed(() => {
  if (!totalSlides.value) {
    return 0
  }
  return Math.min(Math.max((activeSlide.value + 1) / totalSlides.value, 0), 1)
})

const formattedCounter = computed(() => {
  if (!totalSlides.value) {
    return '00 / 00'
  }
  const current = String(activeSlide.value + 1).padStart(2, '0')
  const total = String(totalSlides.value).padStart(2, '0')
  return `${current} / ${total}`
})

const getProjectThumbnail = (project) => project.cover || createProjectThumbnail(project)

const getExternalAction = (project) => {
  const variant = resolveProjectCardVariant(project)
  const href =
    project.links?.demo ||
    (variant.key === 'data' ? project.links?.notebook || project.links?.ppt || '' : '')
  if (!href) {
    return null
  }
  return {
    href,
    label:
      project.links?.demoLabel || project.links?.notebookLabel || project.links?.pptLabel || 'Demo',
  }
}

const scrollToSlide = (index, behavior = 'smooth') => {
  if (!carouselRef.value || !totalSlides.value) {
    return
  }
  const clamped = ((index % totalSlides.value) + totalSlides.value) % totalSlides.value
  activeSlide.value = clamped
  const targetLeft = carouselRef.value.clientWidth * clamped
  carouselRef.value.scrollTo({ left: targetLeft, behavior })
}

const handlePrev = () => scrollToSlide(activeSlide.value - 1)
const handleNext = () => scrollToSlide(activeSlide.value + 1)

let scrollFrameId = 0
const handleCarouselScroll = () => {
  if (scrollFrameId || !carouselRef.value) {
    return
  }
  scrollFrameId = window.requestAnimationFrame(() => {
    scrollFrameId = 0
    const el = carouselRef.value
    if (!el || !el.clientWidth) {
      return
    }
    const index = Math.round(el.scrollLeft / el.clientWidth)
    if (index >= 0 && index < totalSlides.value && index !== activeSlide.value) {
      activeSlide.value = index
    }
  })
}

const handleFilterChange = (category) => {
  activeFilter.value = category
}

const toggleViewMode = async () => {
  const switchingToSlider = showAllGrid.value
  showAllGrid.value = !showAllGrid.value
  if (switchingToSlider) {
    if (scrollToElement && sectionRef.value) {
      scrollToElement(sectionRef.value)
    } else {
      sectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    await nextTick()
    scrollToSlide(activeSlide.value, 'auto')
  }
}

watch(carouselRef, (el) => {
  if (el) {
    scrollToSlide(activeSlide.value, 'auto')
  }
})

watch(activeFilter, async () => {
  activeSlide.value = 0
  if (!showAllGrid.value) {
    await nextTick()
    scrollToSlide(0, 'auto')
  }
})

const openPreview = (project) => {
  selectedProject.value = project
}

const closePreview = () => {
  selectedProject.value = null
}
</script>

<template>
  <section
    id="proyek"
    ref="sectionRef"
    class="relative overflow-hidden bg-canvas py-10 md:py-16 lg:py-24 scroll-mt-24"
  >
    <BaseContainer class="[--container-width:80rem]">
      <!-- Section Header (Editorial, compact without subtitle clutter) -->
      <div class="border-t border-border pt-6 md:pt-14">
        <div
          class="mb-5 flex flex-col gap-3 border-b border-border pb-4 md:mb-10 md:flex-row md:items-end md:justify-between md:pb-6"
        >
          <h2
            class="font-display text-2xl font-semibold tracking-tight text-textPrimary sm:text-4xl lg:text-5xl"
          >
            Proyek pilihan
          </h2>
          <ProjectFilter
            :categories="categories"
            :active-category="activeFilter"
            class="shrink-0"
            @change="handleFilterChange"
          />
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-if="!filteredProjects.length"
        class="rounded-sm border border-dashed border-border bg-surface p-8 text-center text-sm leading-7 text-textSecondary"
      >
        Belum ada proyek pada kategori ini.
      </div>

      <!-- Mode 1 & 2 wrapped in smooth view-switch transition -->
      <Transition v-else name="view-switch" mode="out-in">
        <!-- Mode 1: Single-Card Horizontal Spotlight Carousel -->
        <div v-if="!showAllGrid" key="carousel-view" class="space-y-4 sm:space-y-6">
          <!-- Scrollable Track (supports touch swipe + arrow keys) -->
          <div
            ref="carouselRef"
            tabindex="0"
            class="carousel-track flex snap-x snap-mandatory overflow-x-auto scroll-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            role="region"
            aria-roledescription="carousel"
            aria-label="Daftar proyek pilihan"
            @scroll.passive="handleCarouselScroll"
            @keydown.left.prevent="handlePrev"
            @keydown.right.prevent="handleNext"
          >
            <article
              v-for="project in filteredProjects"
              :key="project.slug"
              class="group grid w-full shrink-0 snap-center grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-12"
            >
              <!-- Thumbnail (compact on phone so whole spotlight fits 1 screen) -->
              <button
                type="button"
                class="relative aspect-[16/9] max-h-[12rem] w-full overflow-hidden rounded-sm border border-border bg-surface text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:aspect-[16/10] sm:max-h-none lg:col-span-7"
                :aria-label="`Buka preview proyek ${project.title}`"
                @click="openPreview(project)"
              >
                <img
                  :src="getProjectThumbnail(project)"
                  :alt="`Thumbnail proyek ${project.title}`"
                  class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
                <span
                  class="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm bg-textPrimary/90 px-3 py-1.5 text-xs font-medium text-surface shadow-sm transition-colors duration-200 group-hover:bg-accent"
                >
                  <Eye class="h-3.5 w-3.5" :stroke-width="1.5" />
                  <span>Lihat preview</span>
                </span>
              </button>

              <!-- Details (5 cols on desktop) -->
              <div class="flex flex-col space-y-2 sm:space-y-4 lg:col-span-5">
                <span class="text-xs font-medium text-accent">
                  {{ project.category }}
                </span>

                <h3
                  class="line-clamp-2 font-display text-xl font-semibold leading-snug tracking-tight text-textPrimary transition-colors duration-200 group-hover:text-accent sm:line-clamp-none sm:text-3xl"
                >
                  <RouterLink
                    :to="{ name: 'project-detail', params: { slug: project.slug } }"
                    class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {{ project.title }}
                  </RouterLink>
                </h3>

                <p
                  class="line-clamp-3 text-xs leading-5 text-textSecondary sm:line-clamp-none sm:text-base sm:leading-7"
                >
                  {{ project.shortDescription }}
                </p>

                <p
                  v-if="project.tools?.length"
                  class="truncate text-xs text-textMuted sm:whitespace-normal"
                >
                  {{ project.tools.join(' · ') }}
                </p>

                <div class="flex flex-wrap items-center gap-2 pt-2">
                  <RouterLink
                    :to="{ name: 'project-detail', params: { slug: project.slug } }"
                    class="section-button-primary inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>Detail studi kasus</span>
                    <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" />
                  </RouterLink>

                  <a
                    v-if="project.links?.github"
                    :href="project.links.github"
                    target="_blank"
                    rel="noreferrer"
                    class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-surface px-3 py-2 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
                  </a>

                  <a
                    v-if="getExternalAction(project)"
                    :href="getExternalAction(project).href"
                    target="_blank"
                    rel="noreferrer"
                    class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-surface px-3 py-2 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>{{ getExternalAction(project).label }}</span>
                    <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
                  </a>
                </div>
              </div>
            </article>
          </div>

          <!-- Horizontal Scroll Progress Hairline -->
          <div
            v-if="totalSlides > 1"
            aria-hidden="true"
            class="h-[2px] w-full overflow-hidden bg-border"
          >
            <div
              class="h-full origin-left bg-accent transition-transform duration-300 ease-out"
              :style="{ transform: `scaleX(${progressRatio})` }"
            />
          </div>

          <!-- Carousel Controls Bar (single compact row on phone, action anchored right) -->
          <div
            class="flex items-center justify-between gap-2 border-t border-border pt-4 sm:gap-4 sm:pt-5"
          >
            <div class="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                class="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-40 sm:h-10 sm:w-10"
                aria-label="Proyek sebelumnya"
                :disabled="totalSlides <= 1"
                @click="handlePrev"
              >
                <ChevronLeft class="h-4 w-4" :stroke-width="1.5" />
              </button>
              <button
                type="button"
                class="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-40 sm:h-10 sm:w-10"
                aria-label="Proyek berikutnya"
                :disabled="totalSlides <= 1"
                @click="handleNext"
              >
                <ChevronRight class="h-4 w-4" :stroke-width="1.5" />
              </button>
              <span class="pl-0.5 text-xs font-medium text-textSecondary tabular-nums sm:pl-1">
                {{ formattedCounter }}
              </span>

              <!-- Subtle indicator dots -->
              <div v-if="totalSlides > 1" class="hidden items-center gap-1.5 pl-2 sm:flex">
                <button
                  v-for="(item, idx) in filteredProjects"
                  :key="item.slug"
                  type="button"
                  class="h-1.5 rounded-full transition-[width,background-color] duration-200"
                  :class="
                    idx === activeSlide ? 'w-5 bg-accent' : 'w-1.5 bg-border hover:bg-textMuted'
                  "
                  :aria-label="`Tampilkan proyek ${idx + 1}`"
                  @click="scrollToSlide(idx)"
                />
              </div>
            </div>

            <button
              type="button"
              class="inline-flex min-h-[36px] w-auto shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-surface px-3 py-1.5 text-xs font-medium text-textPrimary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:min-h-[40px] sm:gap-2 sm:px-4 sm:py-2"
              @click="toggleViewMode"
            >
              <LayoutGrid class="h-3.5 w-3.5 sm:h-4 sm:w-4" :stroke-width="1.5" />
              <span class="sm:hidden">Semua ({{ filteredProjects.length }})</span>
              <span class="hidden sm:inline">Lihat semua ({{ filteredProjects.length }})</span>
            </button>
          </div>
        </div>

        <!-- Mode 2: Full 2-Column Grid View -->
        <div v-else key="grid-view" class="space-y-8">
          <div class="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
            <ProjectCard
              v-for="(project, index) in filteredProjects"
              :key="project.slug"
              :project="project"
              :featured="index === 0"
              @preview="openPreview"
            />
          </div>

          <div class="flex justify-end border-t border-border pt-6">
            <button
              type="button"
              class="inline-flex min-h-[40px] w-auto items-center gap-2 rounded-sm border border-border bg-surface px-4 py-2 text-xs font-medium text-textPrimary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm"
              @click="toggleViewMode"
            >
              <SlidersHorizontal class="h-4 w-4" :stroke-width="1.5" />
              <span>Tampilan slider</span>
            </button>
          </div>
        </div>
      </Transition>
    </BaseContainer>

    <ProjectPreviewModal :project="selectedProject" @close="closePreview" />
  </section>
</template>

<style scoped>
.carousel-track {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.carousel-track::-webkit-scrollbar {
  display: none;
}

.cta-link {
  position: relative;
  padding-bottom: 2px;
}

.cta-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 200ms ease;
}

.cta-link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.view-switch-enter-active {
  transition:
    opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

.view-switch-leave-active {
  transition:
    opacity 150ms ease-in,
    transform 150ms ease-in;
}

.view-switch-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.view-switch-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .view-switch-enter-active,
  .view-switch-leave-active {
    transition: none;
  }
}
</style>
