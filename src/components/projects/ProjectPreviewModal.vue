<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import { resolveProjectCardVariant } from '@/components/projects/projectCardVariants'
import { useHorizontalSwipe } from '@/composables/useHorizontalSwipe'
import { createProjectThumbnail } from '@/utils/createProjectThumbnail'
import { normalizeProjectScreenshots } from '@/utils/normalizeProjectScreenshots'

const props = defineProps({
  project: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const activeIndex = ref(0)
const thumbnailRefs = ref([])

const scrollActiveThumbnailIntoView = async (index, behavior = 'smooth') => {
  await nextTick()
  const el = thumbnailRefs.value[index]
  el?.scrollIntoView({ behavior, inline: 'center', block: 'nearest' })
}

const cardVariant = computed(() => resolveProjectCardVariant(props.project))
const primaryScreenshotMeta = computed(() => {
  if (!props.project?.caseStudy?.appPreview?.imageSrc) {
    return null
  }

  return (
    props.project.caseStudy.appPreview.images?.find(
      (item) =>
        item?.src === props.project.caseStudy.appPreview.imageSrc ||
        item?.image === props.project.caseStudy.appPreview.imageSrc
    ) ?? null
  )
})

const basePreviewImage = computed(() => {
  if (!props.project) {
    return null
  }

  return {
    src:
      props.project.caseStudy?.appPreview?.imageSrc ||
      props.project.cover ||
      createProjectThumbnail(props.project),
    alt: props.project.caseStudy?.appPreview?.imageAlt || `Preview project ${props.project.title}`,
    title:
      primaryScreenshotMeta.value?.title || primaryScreenshotMeta.value?.label || 'Preview Utama',
    description:
      primaryScreenshotMeta.value?.description ||
      primaryScreenshotMeta.value?.caption ||
      props.project.caseStudy?.appPreview?.description ||
      '',
  }
})

const previewImages = computed(() => {
  if (!props.project) {
    return []
  }

  const galleryImages = props.project.caseStudy?.appPreview?.images ?? []

  return normalizeProjectScreenshots(
    galleryImages.length ? galleryImages : [basePreviewImage.value],
    basePreviewImage.value
  )
})

const activeImage = computed(() => previewImages.value[activeIndex.value] ?? basePreviewImage.value)
const projectDescription = computed(
  () => props.project?.shortDescription || props.project?.overview || ''
)
const activeImageTitle = computed(() => activeImage.value?.title || 'Preview Utama')
const activeImageDescription = computed(
  () => activeImage.value?.description || props.project?.caseStudy?.appPreview?.description || ''
)
const projectTools = computed(() => props.project?.tools?.filter(Boolean) ?? [])

const closeModal = () => {
  emit('close')
}

const setActiveIndex = (index) => {
  if (!previewImages.value.length) {
    activeIndex.value = 0
    return
  }

  const total = previewImages.value.length
  activeIndex.value = ((index % total) + total) % total
}

const showPrevious = () => {
  setActiveIndex(activeIndex.value - 1)
}

const showNext = () => {
  setActiveIndex(activeIndex.value + 1)
}

const handleKeydown = (event) => {
  if (event.key === 'Escape') {
    closeModal()
    return
  }

  if (event.key === 'ArrowLeft') {
    showPrevious()
  }

  if (event.key === 'ArrowRight') {
    showNext()
  }
}

const { handleTouchStart, handleTouchMove, handleTouchEnd, handleTouchCancel } = useHorizontalSwipe(
  {
    onNext: showNext,
    onPrevious: showPrevious,
  }
)

watch(activeIndex, (index) => {
  scrollActiveThumbnailIntoView(index)
})

watch(
  () => props.project,
  (project) => {
    activeIndex.value = 0
    thumbnailRefs.value = []

    if (typeof document === 'undefined') {
      return
    }

    if (project) {
      document.body.style.overflow = 'hidden'
      document.body.style.overflowX = 'hidden'
    } else {
      document.body.style.overflow = ''
      document.body.style.overflowX = ''
    }

    if (typeof window === 'undefined') {
      return
    }

    if (project) {
      window.addEventListener('keydown', handleKeydown)
      return
    }

    window.removeEventListener('keydown', handleKeydown)
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
    document.body.style.overflowX = ''
  }

  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="project-preview">
      <div
        v-if="project"
        class="project-preview fixed inset-0 z-[95] box-border flex min-h-[100dvh] items-center justify-center bg-textPrimary/35 p-3 backdrop-blur-sm sm:p-4"
        @click.self="closeModal"
      >
        <div
          class="project-preview__panel relative box-border min-w-0 max-w-full overflow-y-auto overflow-x-hidden rounded-md border border-border bg-surface p-5 sm:p-6 lg:p-8"
          style="width: min(1120px, calc(100vw - 32px)); max-height: calc(100dvh - 32px)"
          role="dialog"
          aria-modal="true"
          :aria-label="project.title"
        >
          <button
            type="button"
            class="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-canvas text-textSecondary transition-colors duration-200 hover:border-accent hover:text-textPrimary"
            aria-label="Tutup preview proyek"
            @click="closeModal"
          >
            <X class="h-4 w-4" :stroke-width="1.5" />
          </button>

          <div
            class="grid min-w-0 max-w-full grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)] lg:gap-8"
          >
            <div class="min-w-0 max-w-full space-y-4">
              <div
                class="swipe-surface relative w-full min-w-0 max-w-full overflow-hidden rounded-sm border border-border bg-canvas"
                tabindex="0"
                @keydown.left.prevent="showPrevious"
                @keydown.right.prevent="showNext"
                @touchstart="handleTouchStart"
                @touchmove="handleTouchMove"
                @touchend="handleTouchEnd"
                @touchcancel="handleTouchCancel"
              >
                <Transition name="preview-image" mode="out-in">
                  <div
                    :key="activeImage?.src || project.slug"
                    class="flex aspect-[16/9] w-full min-w-0 items-center justify-center p-3 sm:p-4 lg:min-h-[360px] lg:p-6"
                  >
                    <img
                      :src="activeImage?.src"
                      :alt="activeImage?.alt || project.title"
                      class="block h-full w-full object-contain"
                    />
                  </div>
                </Transition>

                <button
                  v-if="previewImages.length > 1"
                  type="button"
                  class="preview-nav-button absolute left-3 top-1/2 z-[2] -translate-y-1/2"
                  aria-label="Gambar sebelumnya"
                  @click="showPrevious"
                >
                  <ChevronLeft class="h-4 w-4" :stroke-width="1.5" />
                </button>

                <button
                  v-if="previewImages.length > 1"
                  type="button"
                  class="preview-nav-button absolute right-3 top-1/2 z-[2] -translate-y-1/2"
                  aria-label="Gambar berikutnya"
                  @click="showNext"
                >
                  <ChevronRight class="h-4 w-4" :stroke-width="1.5" />
                </button>

                <div
                  v-if="previewImages.length > 1"
                  class="pointer-events-none absolute inset-x-0 bottom-3 z-[2] flex justify-center"
                >
                  <span
                    class="inline-flex items-center rounded-sm border border-border bg-surface/95 px-2.5 py-1 text-xs font-medium text-textSecondary tabular-nums"
                  >
                    {{ String(activeIndex + 1).padStart(2, '0') }}/{{
                      String(previewImages.length).padStart(2, '0')
                    }}
                  </span>
                </div>
              </div>

              <div
                v-if="previewImages.length > 1"
                class="project-preview-thumbnails mt-4 flex min-w-0 max-w-full gap-3 overflow-x-auto overflow-y-hidden pb-2 scroll-smooth snap-x snap-mandatory whitespace-nowrap"
              >
                <button
                  v-for="(item, index) in previewImages"
                  :key="`${item.src}-${index}`"
                  :ref="
                    (el) => {
                      if (el) thumbnailRefs[index] = el
                    }
                  "
                  type="button"
                  class="project-preview-thumbnail box-border w-32 shrink-0 snap-start overflow-hidden rounded-sm border transition-colors duration-200 sm:w-40 lg:w-44"
                  :class="
                    index === activeIndex
                      ? 'border-accent bg-secondaryBg'
                      : 'border-border bg-surface hover:border-textMuted'
                  "
                  @click="setActiveIndex(index)"
                >
                  <div class="flex aspect-[4/3] items-center justify-center bg-canvas p-2">
                    <img
                      :src="item.src"
                      :alt="item.alt || project.title"
                      class="block h-full w-full object-contain"
                    />
                  </div>
                  <div class="px-3 pb-3 pt-2.5 text-left">
                    <p class="project-preview__thumb-title text-sm text-textPrimary">
                      {{ item.title || `Screen ${index + 1}` }}
                    </p>
                    <p
                      class="project-preview__thumb-copy mt-1 text-xs leading-5 text-textSecondary"
                    >
                      {{ item.description || 'Preview tampilan proyek.' }}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <div class="min-w-0 max-w-full">
              <div class="flex flex-col gap-5 sm:gap-6">
                <span
                  class="order-2 inline-flex w-fit items-center rounded-sm border border-border bg-secondaryBg px-2.5 py-1 text-xs font-medium text-accent sm:order-1"
                >
                  {{ project.category || cardVariant.label }}
                </span>

                <div class="order-3 min-w-0 max-w-full space-y-3 sm:order-2">
                  <h3
                    class="font-display text-2xl font-semibold leading-tight text-textPrimary break-words sm:text-3xl"
                  >
                    {{ project.title }}
                  </h3>
                  <p
                    v-if="projectDescription"
                    class="project-preview__project-copy text-sm leading-relaxed text-textSecondary sm:text-base"
                  >
                    {{ projectDescription }}
                  </p>
                </div>

                <div
                  class="order-1 space-y-2 border-b border-border pb-5 sm:order-3 sm:border-b-0 sm:border-t sm:pb-0 sm:pt-5"
                >
                  <p v-if="activeImageTitle" class="text-sm font-semibold text-textPrimary">
                    {{ activeImageTitle }}
                  </p>
                  <p
                    v-if="activeImageDescription"
                    class="project-preview__active-copy text-sm leading-relaxed text-textSecondary"
                  >
                    {{ activeImageDescription }}
                  </p>
                </div>

                <div
                  v-if="projectTools.length"
                  class="order-4 space-y-3 border-t border-border py-5"
                >
                  <p class="text-xs font-medium text-textMuted">Teknologi &amp; tools</p>

                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="tool in projectTools"
                      :key="tool"
                      class="inline-flex items-center rounded-sm border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-textPrimary"
                    >
                      {{ tool }}
                    </span>
                  </div>
                </div>

                <div class="order-5 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row">
                  <RouterLink
                    :to="{ name: 'project-detail', params: { slug: project.slug } }"
                    class="section-button-primary inline-flex w-full items-center justify-center rounded-sm px-4 py-2.5 text-sm font-medium sm:w-auto"
                    @click="closeModal"
                  >
                    <span>Lihat studi kasus</span>
                    <ArrowRight class="ml-2 h-4 w-4" :stroke-width="1.5" />
                  </RouterLink>

                  <button
                    type="button"
                    class="section-button-secondary inline-flex w-full items-center justify-center rounded-sm px-4 py-2.5 text-sm font-medium sm:w-auto"
                    @click="closeModal"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
@media (max-width: 639px) {
  .project-preview__panel {
    width: calc(100vw - 24px) !important;
    max-height: calc(100dvh - 24px) !important;
  }
}

.project-preview-enter-active,
.project-preview-leave-active {
  transition: opacity 220ms ease;
}

.project-preview-enter-active .project-preview__panel,
.project-preview-leave-active .project-preview__panel {
  transition:
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms ease;
}

.project-preview-enter-from,
.project-preview-leave-to {
  opacity: 0;
}

.project-preview-enter-from .project-preview__panel,
.project-preview-leave-to .project-preview__panel {
  opacity: 0;
  transform: translateY(12px) scale(0.97);
}

.project-preview__project-copy {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
}

.project-preview__active-copy {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
}

.project-preview__thumb-title {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.35;
}

.project-preview__thumb-copy {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 0.7rem;
  line-height: 1.45;
}

.project-preview-thumbnails {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.project-preview-thumbnails::-webkit-scrollbar {
  display: none;
}

.preview-nav-button {
  display: inline-flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  border: 1px solid var(--color-border);
  background: var(--color-surface-base);
  color: var(--color-text-primary);
  transition:
    background-color 180ms ease,
    border-color 180ms ease,
    color 180ms ease;
}

.preview-nav-button:hover {
  background: var(--color-bg-secondary);
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.preview-image-enter-active,
.preview-image-leave-active {
  transition:
    opacity 220ms ease,
    transform 220ms ease;
}

.preview-image-enter-from,
.preview-image-leave-to {
  opacity: 0;
  transform: scale(0.985);
}

.swipe-surface {
  touch-action: pan-y;
}
</style>
