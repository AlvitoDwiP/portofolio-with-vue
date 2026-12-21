<script setup>
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useScrollCarousel } from '@/composables/useScrollCarousel'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  summary: {
    type: String,
    default: '',
  },
})

const totalSlides = computed(() => (props.summary ? 1 : 0) + props.items.length)

const { trackRef, counterLabel, prev, next, onScroll } = useScrollCarousel(() => totalSlides.value)
</script>

<template>
  <section v-if="items.length || summary" class="min-w-0 space-y-4 sm:space-y-7">
    <div class="flex items-end justify-between gap-3">
      <h2 class="min-w-0 font-display text-2xl font-semibold text-textPrimary sm:text-4xl">
        Insights
      </h2>

      <div v-if="totalSlides > 1" class="flex shrink-0 items-center gap-1.5 sm:hidden">
        <span class="pr-1 text-xs font-medium text-textMuted tabular-nums">{{ counterLabel }}</span>
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors hover:border-accent hover:text-accent"
          aria-label="Insight sebelumnya"
          @click="prev"
        >
          <ChevronLeft class="h-4 w-4" :stroke-width="1.5" />
        </button>
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors hover:border-accent hover:text-accent"
          aria-label="Insight berikutnya"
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
        v-if="summary"
        class="flex w-full shrink-0 snap-center flex-col rounded-sm border border-border bg-surface p-5 sm:col-span-full sm:w-auto sm:p-7"
      >
        <p class="text-xs font-medium text-accent">Ringkasan</p>
        <p
          class="mt-2.5 max-w-4xl text-sm leading-6 text-textPrimary sm:mt-3 sm:text-lg sm:leading-8"
        >
          {{ summary }}
        </p>
      </article>

      <article
        v-for="(item, index) in items"
        :key="`${item.title}-${index}`"
        class="flex w-full shrink-0 snap-center flex-col rounded-sm border border-border bg-surface p-5 sm:w-auto sm:p-6"
      >
        <p v-if="item.eyebrow" class="text-xs font-medium text-accent">
          {{ item.eyebrow }}
        </p>
        <h3
          class="mt-2.5 font-display text-lg font-semibold leading-snug text-textPrimary sm:mt-3 sm:text-xl"
        >
          {{ item.title }}
        </h3>
        <p class="mt-2 text-sm leading-6 text-textSecondary">
          {{ item.description }}
        </p>
        <p
          v-if="item.implication"
          class="mt-4 border-t border-border pt-3.5 text-sm leading-6 text-textPrimary"
        >
          {{ item.implication }}
        </p>
      </article>
    </div>
  </section>
</template>
