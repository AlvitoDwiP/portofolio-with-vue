<script setup>
import { ArrowLeft } from 'lucide-vue-next'

defineProps({
  backTo: {
    type: Object,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  summary: {
    type: String,
    required: true,
  },
  tools: {
    type: Array,
    default: () => [],
  },
  links: {
    type: Array,
    default: () => [],
  },
  uiPreviewTarget: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['view-ui'])
</script>

<template>
  <section class="rounded-sm border border-border bg-surface p-5 sm:p-8 lg:p-10">
    <RouterLink
      :to="backTo"
      class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-canvas px-3 py-1.5 text-xs font-medium"
    >
      <ArrowLeft class="h-3.5 w-3.5" :stroke-width="1.5" />
      <span>Kembali ke proyek</span>
    </RouterLink>

    <div class="mt-5 max-w-3xl space-y-3 sm:mt-7 sm:space-y-4">
      <p class="text-xs font-medium text-accent">
        {{ category }}
      </p>

      <h1
        class="font-display text-2xl font-semibold leading-snug tracking-tight text-textPrimary sm:text-4xl lg:text-5xl"
      >
        {{ title }}
      </h1>

      <p class="max-w-2xl text-sm leading-6 text-textSecondary sm:text-base sm:leading-7">
        {{ summary }}
      </p>

      <div v-if="tools.length" class="flex flex-wrap gap-1.5 pt-1 sm:gap-2">
        <span
          v-for="tool in tools"
          :key="tool"
          class="inline-flex items-center rounded-sm border border-border bg-canvas px-2 py-1 text-xs font-medium text-textSecondary sm:px-2.5"
        >
          {{ tool }}
        </span>
      </div>
    </div>

    <div
      v-if="uiPreviewTarget || links.length"
      class="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-border pt-5 sm:mt-8 sm:justify-start sm:gap-3"
    >
      <button
        v-if="uiPreviewTarget"
        type="button"
        class="section-button-secondary inline-flex items-center justify-center rounded-sm px-3.5 py-2 text-xs font-medium sm:px-4 sm:py-2.5 sm:text-sm"
        @click="emit('view-ui')"
      >
        <span>Lihat UI</span>
      </button>

      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center justify-center rounded-sm px-3.5 py-2 text-xs font-medium sm:px-4 sm:py-2.5 sm:text-sm"
        :class="link.variant === 'primary' ? 'section-button-primary' : 'section-button-secondary'"
      >
        <span>{{ link.label }}</span>
      </a>
    </div>
  </section>
</template>
