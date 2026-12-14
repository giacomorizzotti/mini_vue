<script setup>
  import { computed } from 'vue'
  import { boxBackgroundClass } from '../composables/boxBackground'

  const props = defineProps({
    size: {
      type: [Number, String],
      default: null
    },
    background: [String],
    square: {
      type:[Boolean], 
      default:false
    },
    padding: {
      type: [Number, String],
      default: null
    },
    margin: {
      type: [Number, String],
      default: null
    },
  })

  // Size mapping
  const sizeClassMap = {
    8: '8', 10: '10', 12: '12', 15: '15', 16: '16', 20: '20',
    25: '25', 30: '30', 33: '33', 40: '40', 50: '50',
    60: '60', 66: '66', 70: '70', 75: '75', 80: '80',
    88: '88', 90: '90', 100: '100'
  }
  // Mirror mini's _margins_paddings.scss $paddingThickness/$marginThickness labels
  const paddingClassMap = {
    0:'0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5',
    '025': '025', '05': '05', '075': '075', 15: '15', 25: '25'
  }
  const marginClassMap = {
    ...paddingClassMap,
    '-1': '-1', '-075': '-075', '-05': '-05', '-025': '-025', auto: 'auto'
  }

  const boxClass = computed(() => {
    const classes = []

    // Size
    const sizeClass = props.size && sizeClassMap[props.size] ? 'box-'+sizeClassMap[props.size] : 'box'
    classes.push(sizeClass)

    // Margins and paddings
    const paddingClass = paddingClassMap[props.padding] ? 'p-'+paddingClassMap[props.padding] : null
    const marginClass = marginClassMap[props.margin] ? 'm-'+marginClassMap[props.margin] : null
    classes.push(paddingClass)
    classes.push(marginClass)
    
    // Background color
    const backgroundClass = boxBackgroundClass(props.background)
    if (backgroundClass) {
      classes.push(backgroundClass)
    } 
    
    // Square
    if (props.square) {
      classes.push("square")
    } 

    return classes
    
  })
</script>

<template>
  <div :class="boxClass">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
</style>
