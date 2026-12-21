<script setup>
defineProps({
  categories: {
    type: Array,
    required: true,
  },
  activeCategory: {
    type: String,
    required: true,
  },
})

defineEmits(['change'])
</script>

<template>
  <div class="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
    <button
      v-for="category in categories"
      :key="category"
      type="button"
      :aria-pressed="activeCategory === category"
      class="filter-tab relative py-1.5 transition-colors duration-200 hover:text-textPrimary"
      :class="
        activeCategory === category
          ? 'active-tab text-textPrimary font-semibold'
          : 'text-textSecondary'
      "
      @click="$emit('change', category)"
    >
      {{ category }}
    </button>
  </div>
</template>

<style scoped>
.filter-tab::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1.5px;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.25s ease;
}

.filter-tab:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.active-tab::after {
  transform: scaleX(1);
  background-color: var(--color-accent);
}
</style>
