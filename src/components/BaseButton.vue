<script setup>
import { computed } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  type: {
    type: String,
    default: 'button',
  },
})

const buttonClass = computed(() => {
  const baseClass =
    'inline-flex cursor-pointer items-center justify-center rounded-sm border px-4 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

  const variants = {
    primary: 'section-button-primary',
    secondary: 'section-button-secondary',
  }

  return [baseClass, variants[props.variant] ?? variants.primary]
})
</script>

<template>
  <button v-bind="$attrs" :type="type" :class="buttonClass">
    <slot />
  </button>
</template>
