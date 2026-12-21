<script setup>
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useScrollCarousel } from '@/composables/useScrollCarousel'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

const { trackRef, counterLabel, prev, next, onScroll } = useScrollCarousel(() => props.items.length)

const isGenericTitle = (title = '') => /^problem\s+\d+$/i.test(title.trim())

const hasExplicitTitle = (item) => Boolean(item?.title && !isGenericTitle(item.title))

const getDisplayTitle = (item) => (hasExplicitTitle(item) ? item.title : '')

const getDisplayDescription = (item) =>
  hasExplicitTitle(item) ? item?.description : item?.description || item?.title || ''
</script>

<template>
  <section v-if="items.length" class="min-w-0 space-y-4 sm:space-y-7">
    <div class="flex items-end justify-between gap-3">
      <h2 class="min-w-0 font-display text-2xl font-semibold text-textPrimary sm:text-4xl">
        Problem
      </h2>

      <div v-if="items.length > 1" class="flex shrink-0 items-center gap-1.5 sm:hidden">
        <span class="pr-1 text-xs font-medium text-textMuted tabular-nums">{{ counterLabel }}</span>
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors hover:border-accent hover:text-accent"
          aria-label="Masalah sebelumnya"
          @click="prev"
        >
          <ChevronLeft class="h-4 w-4" :stroke-width="1.5" />
        </button>
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors hover:border-accent hover:text-accent"
          aria-label="Masalah berikutnya"
          @click="next"
        >
          <ChevronRight class="h-4 w-4" :stroke-width="1.5" />
        </button>
      </div>
    </div>

    <div
      ref="trackRef"
      class="no-scrollbar flex w-full min-w-0 snap-x snap-mandatory overflow-x-auto scroll-smooth sm:grid sm:gap-5 sm:overflow-visible lg:grid-cols-3"
      @scroll.passive="onScroll"
    >
      <article
        v-for="(item, index) in items"
        :key="`${item.title}-${index}`"
        class="flex w-full shrink-0 snap-center flex-col rounded-sm border border-border bg-surface p-5 sm:h-full sm:w-auto sm:p-6"
      >
        <p class="text-xs font-medium text-accent tabular-nums">
          {{ String(index + 1).padStart(2, '0') }}
        </p>

        <div class="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
          <h3
            v-if="getDisplayTitle(item)"
            class="font-display text-lg font-semibold leading-snug text-textPrimary sm:text-xl"
          >
            {{ getDisplayTitle(item) }}
          </h3>
          <p
            v-if="getDisplayDescription(item)"
            class="text-sm leading-6 text-textSecondary sm:leading-7"
            :class="getDisplayTitle(item) ? '' : 'font-medium text-textPrimary'"
          >
            {{ getDisplayDescription(item) }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
