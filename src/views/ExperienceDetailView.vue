<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useHead } from '@vueuse/head'
import { ArrowLeft, ArrowUpRight, MapPin, X } from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import AppShell from '@/components/layout/AppShell.vue'
import BaseContainer from '@/components/BaseContainer.vue'
import { useExperiences } from '@/composables/useExperiences'
import { createPageTitle } from '@/utils/createPageTitle'

const route = useRoute()
const { findExperienceBySlug } = useExperiences()

const experience = computed(() => findExperienceBySlug(route.params.slug))

const experienceMeta = computed(() => {
  if (!experience.value) {
    return ''
  }

  return [experience.value.period, experience.value.location].filter(Boolean).join(' · ')
})

const mediaCaption = computed(() =>
  experience.value?.mediaType === 'certificate' ? 'Sertifikat' : 'Dokumentasi kegiatan'
)

const mediaItems = computed(() => {
  if (!experience.value) {
    return []
  }
  if (experience.value.images?.length) {
    return experience.value.images.map((item) => ({
      src: item.src,
      alt: item.alt || `Dokumentasi ${experience.value.role}`,
      caption: item.caption || mediaCaption.value,
    }))
  }
  if (experience.value.image) {
    return [
      {
        src: experience.value.image,
        alt: experience.value.imageAlt || `Dokumentasi ${experience.value.role}`,
        caption: mediaCaption.value,
      },
    ]
  }
  return []
})

const activeMedia = ref(null)

const openMedia = (item) => {
  activeMedia.value = item
}

const closeMedia = () => {
  activeMedia.value = null
}

const handleLightboxKeydown = (event) => {
  if (event.key === 'Escape') {
    closeMedia()
  }
}

watch(activeMedia, (item) => {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return
  }
  if (item) {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleLightboxKeydown)
  } else {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', handleLightboxKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleLightboxKeydown)
  }
})

useHead(() => ({
  title: createPageTitle(experience.value?.role ?? 'Pengalaman'),
  meta: [
    {
      name: 'description',
      content:
        experience.value?.shortDescription ??
        'Halaman detail pengalaman untuk portofolio personal berbasis Vue 3.',
    },
  ],
}))
</script>

<template>
  <AppShell>
    <section class="bg-canvas">
      <BaseContainer class="[--container-width:78rem] py-6 sm:py-12 lg:py-16">
        <div v-if="experience" class="space-y-6 sm:space-y-8">
          <!-- Header Card -->
          <section class="rounded-sm border border-border bg-surface p-5 sm:p-8 lg:p-10">
            <RouterLink
              :to="{ name: 'home', hash: '#pengalaman' }"
              class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-canvas px-3 py-1.5 text-xs font-medium"
            >
              <ArrowLeft class="h-3.5 w-3.5" :stroke-width="1.5" />
              <span>Kembali ke pengalaman</span>
            </RouterLink>

            <div class="mt-5 grid grid-cols-1 items-center gap-6 lg:mt-7 lg:grid-cols-12 lg:gap-10">
              <div
                class="space-y-3 sm:space-y-4"
                :class="mediaItems.length ? 'lg:col-span-7' : 'lg:col-span-12'"
              >
                <p class="text-xs font-medium text-accent">
                  {{ experience.category }}
                </p>
                <h1
                  class="font-display text-2xl font-semibold leading-snug tracking-tight text-textPrimary sm:text-4xl lg:text-5xl"
                >
                  {{ experience.role }}
                </h1>
                <p class="text-sm font-medium text-textPrimary sm:text-base">
                  {{ experience.company }}
                </p>
                <p v-if="experienceMeta" class="text-xs text-textMuted tabular-nums sm:text-sm">
                  {{ experienceMeta }}
                </p>
                <p class="max-w-2xl text-sm leading-6 text-textSecondary sm:text-base sm:leading-7">
                  {{ experience.shortDescription }}
                </p>
              </div>

              <!-- Documentation / Certificate Media (click/tap to enlarge) -->
              <div v-if="mediaItems.length" class="space-y-3 lg:col-span-5">
                <figure
                  v-for="(item, idx) in mediaItems"
                  :key="item.src || idx"
                  class="overflow-hidden rounded-sm border border-border bg-canvas transition-colors duration-200 hover:border-accent"
                >
                  <button
                    type="button"
                    class="block w-full cursor-zoom-in text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    :aria-label="`Perbesar ${item.caption}`"
                    @click="openMedia(item)"
                  >
                    <div
                      class="w-full overflow-hidden"
                      :class="
                        experience.mediaFit === 'contain' ? 'bg-surface p-2' : 'aspect-[16/10]'
                      "
                    >
                      <img
                        :src="item.src"
                        :alt="item.alt"
                        class="w-full"
                        :class="
                          experience.mediaFit === 'contain'
                            ? 'h-auto object-contain'
                            : 'h-full object-cover object-center'
                        "
                      />
                    </div>
                  </button>
                  <figcaption
                    class="flex items-center justify-between border-t border-border bg-surface px-3 py-2 text-xs text-textMuted"
                  >
                    <span>{{ item.caption }}</span>
                    <button
                      type="button"
                      class="font-medium text-accent transition-colors hover:text-accent-hover"
                      @click="openMedia(item)"
                    >
                      Perbesar
                    </button>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          <!-- Content Grid -->
          <div
            class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]"
          >
            <div class="rounded-sm border border-border bg-surface p-5 sm:p-8">
              <section class="space-y-3">
                <p class="text-xs font-medium text-accent">Ringkasan</p>
                <p class="text-sm leading-7 text-textSecondary sm:text-base sm:leading-8">
                  {{ experience.detail.overview }}
                </p>
              </section>

              <section
                v-if="experience.detail.responsibilities?.length"
                class="mt-7 border-t border-border pt-7"
              >
                <p class="text-xs font-medium text-accent">Tanggung jawab</p>
                <ul class="mt-4 space-y-2.5">
                  <li
                    v-for="item in experience.detail.responsibilities"
                    :key="item"
                    class="flex items-start gap-2.5 text-sm leading-6 text-textPrimary"
                  >
                    <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </section>
            </div>

            <aside
              v-if="
                experience.detail.impact?.length ||
                experience.tools?.length ||
                experience.certificate?.url ||
                experience.location
              "
              class="rounded-sm border border-border bg-surface p-5 sm:p-6"
            >
              <section v-if="experience.detail.impact?.length" class="space-y-3">
                <p class="text-xs font-medium text-accent">Dampak</p>
                <ul class="space-y-2.5">
                  <li
                    v-for="item in experience.detail.impact"
                    :key="item"
                    class="flex items-start gap-2.5 text-sm leading-6 text-textPrimary"
                  >
                    <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </section>

              <section v-if="experience.tools?.length" class="mt-6 border-t border-border pt-6">
                <p class="text-xs font-medium text-accent">Tools</p>
                <div class="mt-3 flex flex-wrap gap-1.5">
                  <span
                    v-for="item in experience.tools"
                    :key="item"
                    class="rounded-sm border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-textSecondary"
                  >
                    {{ item }}
                  </span>
                </div>
              </section>

              <section v-if="experience.certificate?.url" class="mt-6 border-t border-border pt-6">
                <p class="text-xs font-medium text-accent">Sertifikat</p>
                <a
                  :href="experience.certificate.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka sertifikat pengalaman ini"
                  class="mt-3 inline-flex w-full items-center justify-between rounded-sm border border-border bg-canvas px-3.5 py-2.5 text-xs font-medium text-textPrimary transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  <span>{{ experience.certificate.label || 'Lihat Sertifikat' }}</span>
                  <ArrowUpRight class="h-4 w-4 shrink-0" :stroke-width="1.5" />
                </a>
              </section>

              <section v-if="experience.location" class="mt-6 border-t border-border pt-6">
                <p class="text-xs font-medium text-accent">Lokasi</p>
                <p class="mt-3 inline-flex items-center gap-2 text-sm text-textSecondary">
                  <MapPin class="h-4 w-4 shrink-0 text-accent" :stroke-width="1.5" />
                  <span>{{ experience.location }}</span>
                </p>
              </section>
            </aside>
          </div>
        </div>

        <div
          v-else
          class="rounded-sm border border-dashed border-border bg-surface p-8 text-center sm:p-10"
        >
          <h1 class="font-display text-2xl font-semibold text-textPrimary sm:text-3xl">
            Pengalaman tidak ditemukan
          </h1>
          <p class="mx-auto mt-3 max-w-xl text-sm leading-7 text-textSecondary">
            Halaman yang Anda buka tidak cocok dengan data pengalaman yang tersedia. Silakan kembali
            ke daftar pengalaman untuk melihat detail lainnya.
          </p>
          <RouterLink
            :to="{ name: 'home', hash: '#pengalaman' }"
            class="section-button-secondary mt-6 inline-flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-medium"
          >
            <ArrowLeft class="h-4 w-4" :stroke-width="1.5" />
            <span>Kembali ke beranda</span>
          </RouterLink>
        </div>
      </BaseContainer>
    </section>

    <Teleport to="body">
      <div
        v-if="activeMedia"
        class="fixed inset-0 z-[95] flex items-center justify-center bg-textPrimary/70 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="activeMedia.caption"
        @click.self="closeMedia"
      >
        <div
          class="relative w-full max-w-4xl overflow-hidden rounded-sm border border-border bg-surface"
        >
          <button
            type="button"
            class="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-surface/95 text-textPrimary transition-colors hover:border-accent hover:text-accent"
            aria-label="Tutup gambar"
            @click="closeMedia"
          >
            <X class="h-4 w-4" :stroke-width="1.5" />
          </button>

          <div class="flex max-h-[80dvh] items-center justify-center bg-canvas p-3 sm:p-5">
            <img
              :src="activeMedia.src"
              :alt="activeMedia.alt"
              class="max-h-[74dvh] w-full object-contain"
            />
          </div>

          <p class="border-t border-border bg-surface px-4 py-2.5 text-xs text-textSecondary">
            {{ activeMedia.caption }}
          </p>
        </div>
      </div>
    </Teleport>
  </AppShell>
</template>
