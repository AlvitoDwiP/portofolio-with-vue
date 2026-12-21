<script setup>
import { computed, inject, ref } from 'vue'
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-vue-next'
import BaseContainer from '@/components/BaseContainer.vue'
import { certificationAttachment, certifications } from '@/data/certifications'

const INITIAL_VISIBLE_COUNT = 3
const isExpanded = ref(false)
const sectionRef = ref(null)
const scrollToElement = inject('scrollToElement', null)

const visibleCertifications = computed(() =>
  isExpanded.value ? certifications : certifications.slice(0, INITIAL_VISIBLE_COUNT)
)

const remainingCount = computed(() => Math.max(0, certifications.length - INITIAL_VISIBLE_COUNT))

const toggleExpanded = () => {
  const collapsing = isExpanded.value
  isExpanded.value = !isExpanded.value
  if (collapsing) {
    if (scrollToElement && sectionRef.value) {
      scrollToElement(sectionRef.value)
    } else {
      sectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}
</script>

<template>
  <section
    id="sertifikasi"
    ref="sectionRef"
    class="relative overflow-hidden bg-canvas py-12 md:py-16 lg:py-24 scroll-mt-24"
  >
    <BaseContainer class="[--container-width:80rem]">
      <!-- Section Header (Editorial, without subtitle clutter) -->
      <div class="border-t border-border pt-8 md:pt-14">
        <div class="mb-6 border-b border-border pb-4 md:mb-10 md:pb-6">
          <h2
            class="font-display text-2xl font-semibold tracking-tight text-textPrimary sm:text-4xl lg:text-5xl"
          >
            Sertifikasi
          </h2>
        </div>
      </div>

      <!-- Attachment Banner -->
      <div
        class="mb-8 flex flex-col gap-3 rounded-sm border border-border bg-surface p-5 sm:mb-12 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div class="max-w-2xl space-y-1">
          <p class="text-xs font-medium text-accent">Lampiran tambahan</p>
          <h3 class="font-display text-base font-semibold leading-snug text-textPrimary sm:text-lg">
            {{ certificationAttachment.title }}
          </h3>
          <p class="text-sm leading-6 text-textSecondary">
            {{ certificationAttachment.description }}
          </p>
        </div>
        <a
          :href="certificationAttachment.ctaUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="section-button-secondary inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-sm bg-canvas px-3.5 py-2 text-xs font-medium sm:self-center"
        >
          <span>{{ certificationAttachment.ctaLabel }}</span>
          <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
        </a>
      </div>

      <!-- Certifications Grid (compact list on mobile, 3-column grid on desktop) -->
      <TransitionGroup
        tag="div"
        name="cert-list"
        class="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2 md:gap-y-8 lg:grid-cols-3"
      >
        <article
          v-for="cert in visibleCertifications"
          :key="cert.id"
          class="flex flex-col justify-between space-y-2.5 border-t border-border pt-4 md:space-y-3 md:pt-5"
        >
          <div class="space-y-2.5">
            <div class="flex items-start gap-3">
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-border bg-surface p-1"
              >
                <img
                  v-if="cert.thumbnail"
                  :src="cert.thumbnail"
                  :alt="cert.thumbnailAlt ?? cert.title"
                  class="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <span v-else class="text-xs font-semibold text-accent">{{
                  cert.badge || 'C'
                }}</span>
              </div>

              <div class="min-w-0">
                <p class="text-xs font-medium text-accent">
                  {{ cert.provider }}
                </p>
                <h3 class="font-display text-base font-semibold leading-snug text-textPrimary">
                  <a
                    v-if="cert.url"
                    :href="cert.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="transition-colors duration-200 hover:text-accent"
                  >
                    {{ cert.title }}
                  </a>
                  <span v-else>{{ cert.title }}</span>
                </h3>
              </div>
            </div>

            <p class="hidden text-sm leading-6 text-textSecondary sm:block">
              {{ cert.description }}
            </p>
          </div>

          <p v-if="cert.skills?.length" class="text-xs text-textMuted">
            {{ cert.skills.join(' · ') }}
          </p>
        </article>
      </TransitionGroup>

      <!-- Expand / Collapse Toggle (compact, right-aligned for thumb reach) -->
      <div v-if="remainingCount > 0" class="mt-6 flex justify-end md:mt-10">
        <button
          type="button"
          class="inline-flex min-h-[40px] w-auto items-center gap-1.5 rounded-sm border border-border bg-surface px-4 py-2 text-xs font-medium text-textPrimary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm"
          @click="toggleExpanded"
        >
          <span v-if="!isExpanded">Lihat {{ remainingCount }} lainnya</span>
          <span v-else>Lebih sedikit</span>
          <ChevronUp v-if="isExpanded" class="h-4 w-4" :stroke-width="1.5" />
          <ChevronDown v-else class="h-4 w-4" :stroke-width="1.5" />
        </button>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.cta-link {
  position: relative;
  padding-bottom: 2px;
}

.cta-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 200ms ease;
}

.cta-link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.cert-list-enter-active {
  transition:
    opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.cert-list-leave-active {
  transition:
    opacity 140ms ease-in,
    transform 140ms ease-in;
}

.cert-list-enter-from,
.cert-list-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .cert-list-enter-active,
  .cert-list-leave-active {
    transition: none;
  }
}
</style>
