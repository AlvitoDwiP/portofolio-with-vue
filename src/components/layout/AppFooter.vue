<script setup>
import BaseContainer from '@/components/BaseContainer.vue'
import { siteConfig } from '@/data/site'
</script>

<template>
  <footer class="relative z-10 mt-10 border-t border-border bg-canvas pb-10 md:mt-16 md:pb-14">
    <BaseContainer class="max-w-[80rem] space-y-6 pt-8 md:space-y-10 md:pt-12">
      <!-- Upper part: Profile & availability -->
      <div class="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div class="space-y-1">
          <p class="text-sm font-semibold text-textPrimary">
            {{ siteConfig.name }}
          </p>
          <p class="text-xs text-textSecondary">
            {{ siteConfig.role }}
          </p>
        </div>
        <div class="flex items-center gap-2 text-xs text-textSecondary">
          <span class="inline-block h-2 w-2 rounded-full bg-[#2E6F4E]"></span>
          <span>{{ siteConfig.availability }}</span>
        </div>
      </div>

      <!-- Divider line -->
      <div class="border-t border-border"></div>

      <!-- Lower part: copyright and minimal anchors -->
      <div
        class="flex flex-col gap-6 text-xs text-textMuted sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© 2026 {{ siteConfig.name }}. Seluruh hak cipta dilindungi.</p>
        <div class="hidden flex-wrap gap-x-6 gap-y-2 font-medium text-textSecondary sm:flex">
          <a href="#proyek" class="footer-link transition-colors duration-200 hover:text-accent"
            >Proyek</a
          >
          <a href="#pengalaman" class="footer-link transition-colors duration-200 hover:text-accent"
            >Pengalaman</a
          >
          <a
            href="#tentang-saya"
            class="footer-link transition-colors duration-200 hover:text-accent"
            >Tentang Saya</a
          >
          <a
            href="#sertifikasi"
            class="footer-link transition-colors duration-200 hover:text-accent"
            >Sertifikasi</a
          >
          <a href="#kontak" class="footer-link transition-colors duration-200 hover:text-accent"
            >Kontak</a
          >
        </div>
      </div>
    </BaseContainer>
  </footer>
</template>

<style scoped>
.footer-link {
  position: relative;
}
.footer-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.25s ease;
}
.footer-link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
</style>
