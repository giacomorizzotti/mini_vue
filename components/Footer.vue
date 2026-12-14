<script setup>
  // These props are unused: Footer only wraps its slot in footer#footer. Put
  // FooterLogo and FooterCopy (which take the same details) inside it. They
  // are kept so callers that pass them don't break, and not rendered, because
  // their defaults would then appear in every footer that doesn't pass them.
  const props = defineProps({
    logoUrl: {
      type: [String],
      default: 'https://mini.uwa.agency/img/brand/mini_emblem.svg'
    },
    siteTitle: {
      type: [String],
      default: 'mini'
    },
    company: {type: [String], default: "UWA.agency"},
    phone: {type: [String], default: "+345 329 7079"},
    email: {type: [String], default: "ciao@uwa.agency"},
    address: {type: [String], default: "Via Sant'Andrea Apostolo 32"},
    addressTwo: {type: [String], default: "28100, Novara [NO], Italy"},
    TaxNumber: {type: [String]},
    idCode: {type: [String]},
  })
</script>

<template>
  <footer id="footer">
    <slot/>
  </footer>
</template>

<style lang="scss" scoped>
</style>
