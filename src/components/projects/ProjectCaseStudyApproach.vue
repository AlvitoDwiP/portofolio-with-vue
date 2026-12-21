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

const isGenericTitle = (title = '') => /^step\s+\d+$/i.test(title.trim())

const getDisplayTitle = (item) =>
  !item?.title || isGenericTitle(item?.title) ? item?.description : item?.title

const getDisplayDescription = (item) =>
  !item?.title || isGenericTitle(item?.title) ? '' : item?.description
</script>

<template>
  <section v-if="items.length" class="min-w-0 space-y-4 sm:space-y-7">
    <div class="flex items-end justify-between gap-3">
      <h2 class="min-w-0 font-display text-2xl font-semibold text-textPrimary sm:text-4xl">
        Approach
      </h2>

      <div v-if="items.length > 1" class="flex shrink-0 items-center gap-1.5 sm:hidden">
        <span class="pr-1 text-xs font-medium text-textMuted tabular-nums">{{ counterLabel }}</span>
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors hover:border-accent hover:text-accent"
          aria-label="Langkah sebelumnya"
          @click="prev"
        >
          <ChevronLeft class="h-4 w-4" :stroke-width="1.5" />
        </button>
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors hover:border-accent hover:text-accent"
          aria-label="Langkah berikutnya"
          @click="next"
        >
          <ChevronRight class="h-4 w-4" :stroke-width="1.5" />
        </button>
      </div>
    </div>

    <div
      ref="trackRef"
      class="no-scrollbar flex w-full min-w-0 snap-x snap-mandatory overflow-x-auto scroll-smooth sm:block sm:space-y-0 sm:overflow-visible"
      @scroll.passive="onScroll"
    >
      <article
        v-for="(item, index) in items"
        :key="`${item.title}-${index}`"
        class="w-full shrink-0 snap-center rounded-sm border border-border bg-surface p-5 sm:grid sm:w-auto sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-8 sm:rounded-none sm:border-x-0 sm:border-b-0 sm:border-t sm:bg-transparent sm:px-0 sm:py-6"
      >
        <div class="text-xs font-medium text-accent tabular-nums sm:pt-1">
          {{ String(index + 1).padStart(2, '0') }}
        </div>

        <div class="mt-3 space-y-2 sm:mt-0 sm:space-y-3">
          <h3 class="font-display text-lg font-semibold leading-snug text-textPrimary sm:text-xl">
            {{ getDisplayTitle(item) }}
          </h3>
          <p
            v-if="getDisplayDescription(item)"
            class="max-w-3xl text-sm leading-6 text-textSecondary sm:text-base sm:leading-7"
          >
            {{ getDisplayDescription(item) }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
