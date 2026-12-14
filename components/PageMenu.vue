<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useMenuState } from '@/mini/composables/useMenuState'
const { menuStateClass, isMenuOpen, menuClose } = useMenuState()
import { useScrollState } from '@/mini/composables/useScrollState'
import { PageSearch } from '@iconoir/vue'
const { scrollClass } = useScrollState()

const props = defineProps({
  // Close the side menu when a link is picked, as Menu's menuCloseOnClick
  // does (wired 2026-12-14; until then it did nothing).
  menuToggleOnClick: {
    type: [Boolean],
    default: false
  },
  direction: {
    type: [String],
    default: 'row'
  },
  // true, 'top' (inverted only at the top of the page) or 'scroll' (only once
  // scrolled). String accepted since 2026-12-14: before, 'top' and 'scroll'
  // failed the type check with a warning.
  invert: {
    type: [Boolean, String],
    default: null
  }
})

const directionClass = computed(() => {
  const classes = []
  if (props.direction === 'row') {
    classes.push('row')
  }
  return classes
})

const menuClass = computed(() => {
  const classes = [ scrollClass.value, menuStateClass.value ]
  if (props.invert === true) classes.push("invert")
  // mini's CSS styles top-inv and scroll-inv; invert-top and invert-scrolled
  // are kept for sites that style them (until 2026-12-14 they were the only ones).
  if (props.invert === 'top') classes.push("invert-top", "top-inv")
  if (props.invert === 'scroll' || props.invert === 'scrolled') classes.push("invert-scrolled", "scroll-inv")
  return classes
})

function onItemClick() {
  if (props.menuToggleOnClick && isMenuOpen.value) menuClose()
}

const menuItems = ref([])
const activeSection = ref(null)

function updateMenuItems() {
  const sections = document.querySelectorAll('section.page-menu')
  menuItems.value = Array.from(sections).map(section => ({
    title: section.getAttribute('title'),
    link: '#' + section.id,
    id: section.id
  }))
}

// Intersection Observer to track active section
let observer = null
function observeSections() {
  if (observer) observer.disconnect()
  const sections = document.querySelectorAll('section.page-menu')
  if (!sections.length) return
  observer = new window.IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      activeSection.value = visible[0]?.target.id ?? null
    },
    {
      threshold: [0.3, 0.6, 1.0],
      rootMargin: '0px 0px -40% 0px'
    }
  )
  sections.forEach(section => observer.observe(section))
}

async function refresh() {
  await nextTick()
  updateMenuItems()
  observeSections()
}

const route = useRoute()
watch(() => route.path, refresh)

onMounted(refresh)
onUnmounted(() => { if (observer) observer.disconnect() })
</script>

<template>
  <nav id="page-menu" class="menu" :class="menuClass">
    <ul class="menu page-menu m-0" :class="directionClass">
      <li class="icon flex flex-column">
        <PageSearch width="20px" height="20px"style="vertical-align: middle;"/>
        <span class="XXS icon-label">IN PAGE</span>
      </li>
      <li
        v-for="item in menuItems"
        class="item"
        :class="{ active: activeSection === item.id }"
        :key="item.id"
      >
        <a :href="item.link" @click="onItemClick">{{ item.title }}</a>
      </li>
    </ul>
  </nav>
</template>

<style lang="scss" scoped>
</style>
