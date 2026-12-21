import { computed, onBeforeUnmount, ref } from 'vue'

export function useScrollCarousel(getTotal) {
  const trackRef = ref(null)
  const activeIndex = ref(0)
  let frameId = 0

  const total = computed(() => {
    const value = typeof getTotal === 'function' ? getTotal() : 0
    return Math.max(0, Number(value) || 0)
  })

  const counterLabel = computed(() => {
    if (!total.value) {
      return '00 / 00'
    }
    return `${String(activeIndex.value + 1).padStart(2, '0')} / ${String(total.value).padStart(2, '0')}`
  })

  const scrollTo = (index) => {
    const el = trackRef.value
    if (!el || !total.value) {
      return
    }
    const clamped = ((index % total.value) + total.value) % total.value
    activeIndex.value = clamped
    el.scrollTo({ left: el.clientWidth * clamped, behavior: 'smooth' })
  }

  const prev = () => scrollTo(activeIndex.value - 1)
  const next = () => scrollTo(activeIndex.value + 1)

  const onScroll = () => {
    if (frameId || !trackRef.value) {
      return
    }
    frameId = window.requestAnimationFrame(() => {
      frameId = 0
      const el = trackRef.value
      if (!el || !el.clientWidth) {
        return
      }
      const nextIndex = Math.round(el.scrollLeft / el.clientWidth)
      if (nextIndex >= 0 && nextIndex < total.value && nextIndex !== activeIndex.value) {
        activeIndex.value = nextIndex
      }
    })
  }

  onBeforeUnmount(() => {
    if (frameId) {
      window.cancelAnimationFrame(frameId)
    }
  })

  return {
    trackRef,
    activeIndex,
    counterLabel,
    scrollTo,
    prev,
    next,
    onScroll,
  }
}
