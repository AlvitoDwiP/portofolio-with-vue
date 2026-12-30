<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-vue-next'
import BaseContainer from '@/components/BaseContainer.vue'

gsap.registerPlugin(ScrollTrigger)

defineProps({
  experiences: {
    type: Array,
    required: true,
  },
})

const listRef = ref(null)
let matchMedia = null

const getDisplayYear = (period = '') => {
  const years = period.match(/\d{4}/g)
  return years?.length ? years[years.length - 1] : period
}

onMounted(() => {
  if (!listRef.value || typeof window === 'undefined') {
    return
  }

  matchMedia = gsap.matchMedia()
  matchMedia.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
    const items = listRef.value.querySelectorAll('[data-exp-item]')
    items.forEach((el) => {
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      })
    })
  })
})

onBeforeUnmount(() => {
  matchMedia?.revert()
})
</script>

<template>
  <section
    id="pengalaman"
    class="relative overflow-hidden bg-canvas py-12 md:py-16 lg:py-24 scroll-mt-24"
  >
    <BaseContainer class="[--container-width:80rem]">
      <!-- Section Header (Editorial, without subtitle clutter) -->
      <div class="border-t border-border pt-8 md:pt-14">
        <div class="mb-6 border-b border-border pb-4 md:mb-10 md:pb-6">
          <h2
            class="font-display text-2xl font-semibold tracking-tight text-textPrimary sm:text-4xl lg:text-5xl"
          >
            Pengalaman
          </h2>
        </div>
      </div>

      <!-- Experience List (Compact on mobile, Editorial on desktop) -->
      <div ref="listRef" class="divide-y divide-border">
        <div
          v-for="exp in experiences"
          :key="exp.slug"
          data-exp-item
          class="py-6 first:pt-0 last:pb-0 lg:py-9"
        >
          <RouterLink
            :to="{ name: 'experience-detail', params: { slug: exp.slug } }"
            class="group grid cursor-pointer grid-cols-1 gap-y-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:grid-cols-12 lg:gap-x-12 lg:gap-y-4"
          >
            <!-- 1. Year Visual (large numeral desktop only) -->
            <div class="flex flex-col justify-start lg:col-span-3">
              <span
                class="hidden font-display text-4xl font-semibold tracking-tight text-textPrimary/15 tabular-nums transition-colors duration-200 group-hover:text-accent/35 lg:block lg:text-5xl"
              >
                {{ getDisplayYear(exp.period) }}
              </span>
              <span class="block text-xs font-medium text-textMuted tabular-nums lg:mt-1">
                {{ exp.period }}
              </span>
            </div>

            <!-- 2. Position & Company -->
            <div class="space-y-1 lg:col-span-4 lg:space-y-1.5">
              <h3
                class="font-display text-base font-semibold leading-snug tracking-tight text-textPrimary transition-colors duration-200 group-hover:text-accent sm:text-lg lg:text-xl"
              >
                {{ exp.role }}
              </h3>
              <p class="text-xs font-medium text-accent">
                {{ exp.company }}
              </p>
              <p v-if="exp.location" class="hidden text-xs text-textMuted sm:block">
                {{ exp.location }}
              </p>
            </div>

            <!-- 3. Description & Stack -->
            <div class="space-y-2 pt-1 lg:col-span-5 lg:space-y-3 lg:pt-0">
              <p class="text-sm leading-6 text-textSecondary">
                {{ exp.shortDescription }}
              </p>

              <p v-if="exp.tools?.length" class="text-xs text-textMuted">
                {{ exp.tools.join(' · ') }}
              </p>

              <div class="pt-1">
                <span
                  class="section-button-secondary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium group-hover:border-textPrimary group-hover:bg-secondaryBg"
                >
                  <span>Lihat detail</span>
                  <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" />
                </span>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>
