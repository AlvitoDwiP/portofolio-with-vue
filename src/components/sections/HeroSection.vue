<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ArrowRight, Download } from 'lucide-vue-next'
import BaseContainer from '@/components/BaseContainer.vue'
import BaseButton from '@/components/BaseButton.vue'
import { useSectionNavigation } from '@/composables/useSectionNavigation'
import { siteConfig } from '@/data/site'

const hasPortraitError = ref(false)
const heroRef = ref(null)
const resumeMenuRef = ref(null)
const isResumeMenuOpen = ref(false)
const scrollOffset = ref(0)
let scrollFrameId = 0
let prefersReducedMotion = false
let heroGsapContext = null

const portraitAlt = computed(
  () => siteConfig.portrait?.alt ?? `Foto profesional ${siteConfig.name}`
)

const fallbackInitials = computed(() =>
  siteConfig.name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
)

const resumeDownloads = computed(() => siteConfig.resumeDownloads?.options ?? [])
const resumeMenuId = 'hero-resume-download-menu'

const { navigateToSection } = useSectionNavigation(['#proyek'])

const watermarkStyle = computed(() => ({
  transform: prefersReducedMotion ? 'none' : `translate3d(0, ${scrollOffset.value * 0.14}px, 0)`,
}))

const circleBackdropStyle = computed(() => ({
  transform: prefersReducedMotion
    ? 'translate(-50%, -50%)'
    : `translate3d(-50%, calc(-50% + ${scrollOffset.value * 0.08}px), 0)`,
}))

const portraitCardStyle = computed(() => ({
  transform: prefersReducedMotion ? 'none' : `translate3d(0, ${scrollOffset.value * -0.05}px, 0)`,
}))

const handleScroll = () => {
  if (prefersReducedMotion || scrollFrameId) {
    return
  }
  scrollFrameId = window.requestAnimationFrame(() => {
    scrollFrameId = 0
    scrollOffset.value = Math.min(Math.max(window.scrollY, 0), 700)
  })
}

const toggleResumeMenu = () => {
  isResumeMenuOpen.value = !isResumeMenuOpen.value
}

const closeResumeMenu = () => {
  isResumeMenuOpen.value = false
}

const handleDocumentPointerDown = (event) => {
  if (!isResumeMenuOpen.value || !resumeMenuRef.value) {
    return
  }

  if (!resumeMenuRef.value.contains(event.target)) {
    closeResumeMenu()
  }
}

const handleDocumentKeydown = (event) => {
  if (event.key === 'Escape') {
    closeResumeMenu()
  }
}

const downloadResume = (option) => {
  if (!option?.url || typeof document === 'undefined') {
    closeResumeMenu()
    return
  }

  const link = document.createElement('a')
  link.href = option.url
  link.download = option.downloadName ?? ''
  link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  closeResumeMenu()
}

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', handleDocumentPointerDown)
    document.addEventListener('keydown', handleDocumentKeydown)
  }

  if (typeof window !== 'undefined') {
    prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (!prefersReducedMotion) {
      window.addEventListener('scroll', handleScroll, { passive: true })
      handleScroll()

      heroGsapContext = gsap.context(() => {
        gsap.from('[data-hero-stagger]', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }, heroRef.value)
    }
  }
})

onBeforeUnmount(() => {
  heroGsapContext?.revert()
  if (scrollFrameId && typeof window !== 'undefined') {
    window.cancelAnimationFrame(scrollFrameId)
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll)
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', handleDocumentPointerDown)
    document.removeEventListener('keydown', handleDocumentKeydown)
  }
})
</script>

<template>
  <section
    id="home"
    ref="heroRef"
    class="relative overflow-hidden bg-canvas py-6 sm:py-12 md:py-16 xl:py-20 scroll-mt-24"
  >
    <BaseContainer class="relative z-10 flex flex-col items-center">
      <!-- Editorial Display Backdrop with gentle parallax (desktop/tablet) -->
      <div
        aria-hidden="true"
        :style="watermarkStyle"
        class="mb-2 hidden w-full select-none pointer-events-none text-center will-change-transform sm:block lg:mb-4"
      >
        <span
          class="block font-display text-[11.5vw] font-semibold leading-none tracking-[-0.03em] text-accent opacity-40"
        >
          Portofolio
        </span>
      </div>

      <!-- Main Columns Grid -->
      <div
        class="grid w-full gap-y-6 sm:gap-y-10 lg:mt-2 lg:grid-cols-12 lg:items-center lg:gap-x-12 xl:gap-x-16"
      >
        <!-- Column Left: Text Content -->
        <div class="order-2 space-y-3 sm:space-y-6 lg:order-1 lg:col-span-7 lg:pt-12">
          <div class="space-y-2 sm:space-y-4">
            <h1
              data-hero-stagger
              class="font-display text-[1.85rem] font-semibold leading-[1.08] tracking-tight text-textPrimary sm:text-5xl lg:text-6xl"
            >
              {{ siteConfig.name }}
            </h1>

            <p data-hero-stagger class="text-sm font-medium text-textSecondary sm:text-lg">
              {{ siteConfig.role }}
            </p>

            <p
              data-hero-stagger
              class="max-w-xl text-sm leading-6 text-textSecondary sm:text-base sm:leading-8"
            >
              {{ siteConfig.summary }}
            </p>
          </div>

          <!-- Primary & Secondary Actions: [Download Resume] [Lihat Proyek →] -->
          <div
            data-hero-stagger
            class="flex flex-nowrap items-center justify-end gap-2 pt-2 sm:justify-start sm:gap-3"
          >
            <div ref="resumeMenuRef" class="relative w-auto shrink-0">
              <Transition name="resume-menu">
                <div
                  v-if="isResumeMenuOpen"
                  :id="resumeMenuId"
                  class="resume-menu absolute bottom-[calc(100%+0.5rem)] right-0 z-30 w-[18.5rem] overflow-hidden rounded-sm border border-border bg-surface p-1.5 shadow-sm sm:left-0 sm:right-auto sm:w-[19.5rem]"
                  role="menu"
                  :aria-label="siteConfig.resumeDownloads.buttonLabel"
                >
                  <template v-for="option in resumeDownloads" :key="option.id">
                    <div
                      v-if="option.languages?.length"
                      class="resume-menu__option flex w-full items-center justify-between gap-2 rounded-sm px-3.5 py-2 text-left text-xs font-medium text-textPrimary"
                    >
                      <span>{{ option.label }}</span>
                      <div class="flex shrink-0 items-center gap-1">
                        <button
                          v-for="lang in option.languages"
                          :key="lang.id"
                          type="button"
                          role="menuitem"
                          :title="lang.title"
                          :aria-label="lang.title"
                          class="inline-flex items-center gap-1 rounded-sm border border-border bg-canvas px-2 py-1 text-[11px] font-semibold text-textPrimary transition-colors duration-200 hover:border-accent hover:bg-secondaryBg hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
                          @click="downloadResume(lang)"
                        >
                          <span>{{ lang.label }}</span>
                          <Download class="h-3 w-3" :stroke-width="1.5" />
                        </button>
                      </div>
                    </div>

                    <button
                      v-else
                      type="button"
                      class="resume-menu__option group flex w-full items-center justify-between rounded-sm px-3.5 py-2 text-left text-xs font-medium text-textPrimary transition-colors duration-200 hover:bg-secondaryBg hover:text-accent"
                      role="menuitem"
                      @click="downloadResume(option)"
                    >
                      <span>{{ option.label }}</span>
                      <Download
                        class="h-4 w-4 text-textSecondary transition-colors duration-200 group-hover:text-accent"
                        :stroke-width="1.5"
                      />
                    </button>
                  </template>
                </div>
              </Transition>

              <BaseButton
                variant="secondary"
                class="w-auto whitespace-nowrap px-3.5 py-2 text-xs sm:px-4 sm:py-2.5 sm:text-sm"
                :aria-controls="resumeMenuId"
                aria-haspopup="menu"
                :aria-expanded="isResumeMenuOpen"
                @click="toggleResumeMenu"
              >
                <span class="sm:hidden">Resume</span>
                <span class="hidden sm:inline">{{ siteConfig.resumeDownloads.buttonLabel }}</span>
                <Download class="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4" :stroke-width="1.5" />
              </BaseButton>
            </div>

            <BaseButton
              variant="primary"
              class="w-auto shrink-0 whitespace-nowrap px-3.5 py-2 text-xs sm:px-4 sm:py-2.5 sm:text-sm"
              @click="navigateToSection('#proyek')"
            >
              <span>Lihat Proyek</span>
              <ArrowRight class="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4" :stroke-width="1.5" />
            </BaseButton>
          </div>
        </div>

        <!-- Column Right: Editorial Portrait Frame with layered parallax -->
        <div class="relative order-1 flex items-center justify-center lg:order-2 lg:col-span-5">
          <!-- Warm Terracotta Backdrop Circle -->
          <div
            aria-hidden="true"
            :style="circleBackdropStyle"
            class="pointer-events-none absolute left-1/2 top-1/2 h-[12.5rem] w-[12.5rem] select-none rounded-full bg-[#C77B54] opacity-75 will-change-transform sm:h-[22rem] sm:w-[22rem] lg:h-[26rem] lg:w-[26rem]"
          />

          <!-- Portrait Card Box -->
          <div
            :style="portraitCardStyle"
            class="relative z-10 w-full max-w-[13.5rem] rounded-sm border border-border bg-surface p-1.5 will-change-transform sm:max-w-[24rem] sm:p-2.5"
          >
            <div
              class="relative flex aspect-[4/5] w-full flex-1 overflow-hidden rounded-sm border border-border bg-secondaryBg sm:aspect-auto sm:min-h-[26rem]"
            >
              <img
                v-if="!hasPortraitError"
                :src="siteConfig.portrait.src"
                :alt="portraitAlt"
                class="h-full w-full object-cover object-top"
                @error="hasPortraitError = true"
              />

              <!-- Fallback Profile Box -->
              <div
                v-else
                class="flex h-full w-full flex-col items-center justify-center bg-canvas px-6 text-center"
              >
                <div
                  class="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface text-lg font-semibold tracking-wider text-textPrimary sm:h-20 sm:w-20 sm:text-xl"
                >
                  {{ fallbackInitials }}
                </div>
                <p class="mt-3 text-sm font-semibold text-textPrimary">
                  {{ siteConfig.name }}
                </p>
                <p class="mt-1 max-w-xs text-xs leading-6 text-textSecondary">
                  {{ siteConfig.role }}
                </p>
              </div>

              <!-- Focus Work Info Card Overlay (solid surface for crisp readability) -->
              <div class="absolute bottom-0 left-0 right-0 hidden p-4 sm:block">
                <div
                  class="max-w-[19rem] rounded-sm border border-border bg-surface p-3.5 shadow-sm"
                >
                  <p class="text-xs font-medium text-accent">Fokus kerja</p>
                  <p class="mt-1 text-xs leading-5 text-textSecondary">
                    Analisis data yang akurat dan pengembangan aplikasi web untuk efisiensi
                    operasional.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.resume-menu {
  transform-origin: center bottom;
}

.resume-menu__option + .resume-menu__option {
  margin-top: 2px;
}

.resume-menu-enter-active,
.resume-menu-leave-active {
  transition:
    opacity 150ms ease,
    transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.resume-menu-enter-from,
.resume-menu-leave-to {
  opacity: 0;
  transform: translate3d(0, 4px, 0) scale(0.98);
}

.resume-menu-enter-to,
.resume-menu-leave-from {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

@media (prefers-reduced-motion: reduce) {
  .resume-menu-enter-active,
  .resume-menu-leave-active {
    transition: none !important;
    transform: none !important;
  }
}
</style>
