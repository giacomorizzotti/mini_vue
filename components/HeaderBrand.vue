<script setup>
import { ref, computed, inject } from 'vue'
import { RouterLink, routerKey } from 'vue-router'
import Boxes from '@/mini/components/Boxes.vue';
import Box from '@/mini/components/Box.vue';
import { useMenuState } from '@/mini/composables/useMenuState'
const { menuStateClass } = useMenuState()
import { useScrollState } from '@/mini/composables/useScrollState'
const { scrollClass } = useScrollState()

const props = defineProps({
  logo: {
    type: [null, Boolean, String],
    default: 'https://mini.uwa.agency/img/brand/mini_emblem.svg'
  },
  title: {
    type: [String, null],
    default: undefined
  },
  // Unused: the menu toggle is HeaderMenu's (its menuToggle prop). Kept so
  // callers that pass it don't break.
  menuToggle: {
    type: [Boolean],
    default: true
  },
  invert: {
    type: [Boolean, String],
    default: null
  },
  logoFrame: {
    type: [Boolean],
    default: false
  },
  homeRouteName: {
    type: [String],
    default: 'home'
  },
})

const DEFAULT_LOGO = 'https://mini.uwa.agency/img/brand/mini_emblem.svg'
const router = inject(routerKey, null)

function resolveWithBaseUrl(path) {
  const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '/')
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path
  return `${baseUrl}${normalizedPath}`
}

const resolvedLogo = computed(() => {
  if (props.logo === false) return false

  const rawLogo = typeof props.logo === 'string' ? props.logo.trim() : ''
  const logoToUse = rawLogo || DEFAULT_LOGO

  if (/^(https?:)?\/\//.test(logoToUse) || logoToUse.startsWith('data:') || logoToUse.startsWith('blob:')) {
    return logoToUse
  }

  return resolveWithBaseUrl(logoToUse)
})

// The title prop is HTML, written by the app (`<span class='light'>mini</span>`).
const titleIsHtml = computed(() => typeof props.title === 'string' && props.title.trim() !== '')
const resolvedTitle = computed(() => {
  // Explicit null = suppress title entirely
  if (props.title === null) return ''
  // Non-empty string = use it
  if (titleIsHtml.value) return props.title
  // Not passed (undefined) = fall back to document.title, which is plain text
  // and may hold what a user wrote (a page named after a record), so it's
  // rendered as text, not HTML (since 2026-12-14).
  if (typeof document !== 'undefined' && typeof document.title === 'string' && document.title.trim()) {
    return document.title
  }
  return ''
})

const brandLinkComponent = computed(() => (router ? RouterLink : 'a'))
const brandLinkProps = computed(() => (router ? { to: { name: props.homeRouteName } } : { href: resolveWithBaseUrl('/') }))

const headerBrandClasses = computed(() => {
  const classes = [ 'p-0', scrollClass.value, menuStateClass.value ]
  if (props.invert === true) classes.push("invert")
  // mini's CSS styles top-inv and scroll-inv; invert-top and invert-scrolled
  // are kept for sites that style them (until 2026-12-14 they were the only ones).
  if (props.invert === 'top') classes.push("invert-top", "top-inv")
  if (props.invert === 'scroll' || props.invert === 'scrolled') classes.push("invert-scrolled", "scroll-inv")
  return classes
})
const headerBrandLogoBoxClasses = computed(() => {
  const classes = [ 'logo-box' ]
  if (props.logoFrame === true) classes.push("white-bg")
  return classes
})

</script>

<template>
  <Box id="brand" :class="headerBrandClasses">
    <Boxes class="g-0 align-items-center">
      <Box :class="headerBrandLogoBoxClasses" v-if="props.logo && props.logo !== false">
        <component :is="brandLinkComponent" v-bind="brandLinkProps" class="">
            <img :src="resolvedLogo" class="header-logo" alt="logo"/>
        </component>
      </Box>
      <Box class="title-box" v-if="resolvedTitle">
        <component :is="brandLinkComponent" v-bind="brandLinkProps" class="">
          <h3 v-if="titleIsHtml" class="site-title" v-html="resolvedTitle"/>
          <h3 v-else class="site-title">{{ resolvedTitle }}</h3>
        </component>
      </Box>
    </Boxes>
  </Box>
</template>

<style lang="scss" scoped>
</style>
