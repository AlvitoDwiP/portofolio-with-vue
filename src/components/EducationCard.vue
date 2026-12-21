<script setup>
import unejLogo from '@/assets/images/unej-logo.webp'
</script>

<template>
  <article
    v-motion
    :initial="{ opacity: 0, y: 12 }"
    :visible-once="{ opacity: 1, y: 0, transition: { duration: 420 } }"
    class="group flex w-full items-center gap-3.5 rounded-sm border border-border bg-surface p-4 text-left transition-colors duration-200 hover:border-accent sm:gap-5 sm:p-6"
  >
    <div class="min-w-0 flex-1 space-y-1">
      <p class="text-xs font-medium text-textMuted tabular-nums">2021 — 2026</p>

      <h3 class="font-display text-lg font-semibold leading-snug text-textPrimary sm:text-2xl">
        Sarjana Komputer (S.Kom)
      </h3>

      <p class="text-xs leading-5 text-textSecondary sm:text-sm sm:leading-6">
        Teknologi Informasi, Fakultas Ilmu Komputer — Universitas Jember
      </p>

      <div class="pt-1.5">
        <span
          class="inline-flex items-center rounded-sm border border-border bg-secondaryBg px-2.5 py-1 text-xs font-medium text-textPrimary tabular-nums"
        >
          IPK 3.76 / 4.00
        </span>
      </div>
    </div>

    <img
      :src="unejLogo"
      alt="Universitas Jember"
      class="h-14 w-14 shrink-0 select-none object-contain opacity-80 transition-opacity duration-200 group-hover:opacity-100 sm:h-20 sm:w-20"
      loading="lazy"
      decoding="async"
    />
  </article>
</template>
