<script setup>
import { ref, computed } from 'vue'
import { useMenuState } from '@/mini/composables/useMenuState'
const { menuStateClass } = useMenuState()
import { useScrollState } from '@/mini/composables/useScrollState'
const { scrollClass } = useScrollState()

const props = defineProps({
  fixed: {
    type: [Boolean],
    default: true
  },
  // true, 'top' (inverted only at the top of the page) or 'scroll' (only once
  // scrolled). String accepted since 2026-12-14: before, 'top' and 'scroll'
  // failed the type check with a warning.
  invert: {
    type: [Boolean, String],
    default: null
  },
  open: {
    type: Boolean,
    default: false
  },
})

const headerClasses = computed(() => {
  const classes = [menuStateClass.value, scrollClass.value]
  if (props.fixed === true) classes.push("fixed")
  if (props.invert === true) classes.push("invert")
  // mini's CSS styles top-inv and scroll-inv; invert-top and invert-scrolled
  // are kept for sites that style them (until 2026-12-14 they were the only ones).
  if (props.invert === 'top') classes.push("invert-top", "top-inv")
  if (props.invert === 'scroll' || props.invert === 'scrolled') classes.push("invert-scrolled", "scroll-inv")
  if (props.open === true) classes.push("open")
  return classes
})

</script>

<template>
<header id="header" :class="headerClasses">
  <slot/>
</header>
</template>

<style lang="scss" scoped>
</style>
