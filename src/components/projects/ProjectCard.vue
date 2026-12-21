<script setup>
import { computed } from 'vue'
import { ArrowRight, ArrowUpRight, Eye } from 'lucide-vue-next'
import { resolveProjectCardVariant } from '@/components/projects/projectCardVariants'
import { createProjectThumbnail } from '@/utils/createProjectThumbnail'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['preview'])

const cardVariant = computed(() => resolveProjectCardVariant(props.project))
const previewImage = computed(() => props.project.cover || createProjectThumbnail(props.project))
const isDataProject = computed(() => cardVariant.value.key === 'data')
const githubLink = computed(() => props.project.links?.github || '')

const externalAction = computed(() => {
  const href =
    props.project.links?.demo ||
    (isDataProject.value ? props.project.links?.notebook || props.project.links?.ppt || '' : '')

  if (!href) {
    return null
  }

  return {
    href,
    label:
      props.project.links?.demoLabel ||
      props.project.links?.notebookLabel ||
      props.project.links?.pptLabel ||
      'Demo',
  }
})

const openPreview = () => {
  emit('preview', props.project)
}
</script>

<template>
  <article class="group flex flex-col border-t border-border pt-6">
    <!-- 1. Thumbnail button (avoids nested interactive elements inside role=button) -->
    <button
      type="button"
      class="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-surface text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      :aria-label="`Buka preview proyek ${project.title}`"
      @click="openPreview"
    >
      <img
        :src="previewImage"
        :alt="`Thumbnail proyek ${project.title}`"
        class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        loading="lazy"
        decoding="async"
      />
      <span
        class="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm bg-textPrimary/90 px-3 py-1.5 text-xs font-medium text-surface shadow-sm transition-colors duration-200 group-hover:bg-accent"
      >
        <Eye class="h-3.5 w-3.5" :stroke-width="1.5" />
        <span>Lihat preview</span>
      </span>
    </button>

    <!-- 2. Project details -->
    <div class="flex flex-1 flex-col space-y-3">
      <span class="text-xs font-medium text-accent">
        {{ project.category || cardVariant.label }}
      </span>

      <h3
        class="font-display text-xl font-semibold tracking-tight text-textPrimary transition-colors duration-200 group-hover:text-accent line-clamp-2 lg:text-2xl"
      >
        <RouterLink
          :to="{ name: 'project-detail', params: { slug: project.slug } }"
          class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {{ project.title }}
        </RouterLink>
      </h3>

      <p class="line-clamp-2 text-sm leading-6 text-textSecondary sm:line-clamp-3">
        {{ project.shortDescription }}
      </p>

      <p v-if="project.tools?.length" class="text-xs text-textMuted">
        {{ project.tools.join(' · ') }}
      </p>

      <!-- Actions pinned to bottom -->
      <div class="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <RouterLink
          :to="{ name: 'project-detail', params: { slug: project.slug } }"
          class="section-button-primary inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>Detail studi kasus</span>
          <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" />
        </RouterLink>

        <a
          v-if="githubLink"
          :href="githubLink"
          target="_blank"
          rel="noreferrer"
          class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-surface px-3 py-1.5 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>GitHub</span>
          <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
        </a>

        <a
          v-if="externalAction"
          :href="externalAction.href"
          target="_blank"
          rel="noreferrer"
          class="section-button-secondary inline-flex items-center gap-1.5 rounded-sm bg-surface px-3 py-1.5 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>{{ externalAction.label }}</span>
          <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
        </a>
      </div>
    </div>
  </article>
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
</style>
