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
</script>

<template>
  <section v-if="items.length" class="min-w-0 space-y-4 sm:space-y-7">
    <div class="flex items-end justify-between gap-3">
      <h2 class="min-w-0 font-display text-2xl font-semibold text-textPrimary sm:text-4xl">
        Impact
      </h2>

      <div v-if="items.length > 1" class="flex shrink-0 items-center gap-1.5 sm:hidden">
        <span class="pr-1 text-xs font-medium text-textMuted tabular-nums">{{ counterLabel }}</span>
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors hover:border-accent hover:text-accent"
          aria-label="Dampak sebelumnya"
          @click="prev"
        >
          <ChevronLeft class="h-4 w-4" :stroke-width="1.5" />
        </button>
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors hover:border-accent hover:text-accent"
          aria-label="Dampak berikutnya"
          @click="next"
        >
          <ChevronRight class="h-4 w-4" :stroke-width="1.5" />
        </button>
      </div>
    </div>

    <div
      ref="trackRef"
      class="no-scrollbar flex w-full min-w-0 snap-x snap-mandatory overflow-x-auto scroll-smooth sm:block sm:overflow-visible sm:rounded-sm sm:border sm:border-border sm:bg-surface sm:p-7"
      @scroll.passive="onScroll"
    >
      <div
        v-for="(item, index) in items"
        :key="`${item}-${index}`"
        class="w-full shrink-0 snap-center rounded-sm border border-border bg-surface p-5 sm:grid sm:w-auto sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4 sm:rounded-none sm:border-x-0 sm:border-b-0 sm:border-t sm:bg-transparent sm:px-0 sm:py-5 sm:first:border-t-0 sm:first:pt-0 sm:last:pb-0"
      >
        <div class="text-xs font-medium text-accent tabular-nums sm:pt-1">
          {{ String(index + 1).padStart(2, '0') }}
        </div>
        <p class="mt-2.5 text-sm leading-6 text-textSecondary sm:mt-0 sm:text-base sm:leading-7">
          {{ item }}
        </p>
      </div>
    </div>
  </section>
</template>
