<script setup>
import { onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { ArrowUp } from 'lucide-vue-next'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppNavbar from '@/components/layout/AppNavbar.vue'

gsap.registerPlugin(ScrollTrigger)

const showBackToTop = ref(false)
let lenis = null
let gsapContext = null
let tickerCallback = null

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 320
}

const scrollToTop = () => {
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  if (lenis && !prefersReduced) {
    lenis.scrollTo(0, { duration: 0.9 })
    return
  }

  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? 'auto' : 'smooth',
  })
}

const scrollToElement = (target, offset = -72) => {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) {
    return
  }

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  if (lenis && !prefersReduced) {
    lenis.scrollTo(el, { offset, duration: 0.9 })
  } else {
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
  }
}

provide('scrollToElement', scrollToElement)

const handleAnchorClick = (event) => {
  const link = event.target.closest?.('a[href^="#"]')
  if (!link) {
    return
  }
  const hash = link.getAttribute('href')
  if (!hash || hash === '#') {
    return
  }
  const target = document.querySelector(hash)
  if (!target) {
    return
  }

  event.preventDefault()
  scrollToElement(target)
}

onMounted(() => {
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const sections = document.querySelectorAll('.reveal-section')

  if (prefersReduced) {
    sections.forEach((el) => el.classList.add('revealed'))
  } else {
    lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    tickerCallback = (time) => {
      lenis?.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    gsapContext = gsap.context(() => {
      sections.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('revealed')
          return
        }

        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            el.classList.add('revealed')
          },
        })
      })
    })

    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }

  document.addEventListener('click', handleAnchorClick)
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onBeforeUnmount(() => {
  gsapContext?.revert()
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback)
  }
  lenis?.destroy()
  lenis = null
  document.removeEventListener('click', handleAnchorClick)
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-canvas text-text">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:border focus:border-border focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-textPrimary"
    >
      Lewati ke konten utama
    </a>

    <AppNavbar />

    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <AppFooter />

    <Transition name="back-to-top">
      <button
        v-if="showBackToTop"
        type="button"
        aria-label="Kembali ke atas"
        title="Kembali ke atas"
        class="fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary shadow-sm transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:bottom-7 sm:right-7"
        @click="scrollToTop"
      >
        <ArrowUp class="h-4 w-4" :stroke-width="1.5" />
      </button>
    </Transition>
  </div>
</template>

<style scoped>
.back-to-top-enter-active,
.back-to-top-leave-active {
  transition:
    opacity 180ms ease,
    transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.back-to-top-enter-from,
.back-to-top-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .back-to-top-enter-active,
  .back-to-top-leave-active {
    transition: none;
  }
}
</style>
