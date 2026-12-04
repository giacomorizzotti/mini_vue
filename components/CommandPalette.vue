<script setup>
// A search box over everything an app has, in a dialog: type, move with the arrow keys, Enter
// opens the highlighted result. The first result is highlighted until an arrow key or the
// mouse picks another, so Enter alone goes to the best match.
//
// The app does the searching: it passes what matched as `groups` and gets `select` back with
// the item and its group. Nothing here knows what the items are. Open it from anywhere with
// useShortcut('k', …) for Ctrl+K / ⌘K, and from a button for the mouse and touch.
//
// WAI-ARIA combobox with a grouped listbox: focus stays in the input, aria-activedescendant
// names the highlighted option (useCombobox). Esc, Tab and focus come from Modal.
import { computed, nextTick, ref, watch } from 'vue'
import { Search } from '@iconoir/vue'
import Modal from './Modal.vue'
import { useCombobox } from '../composables/useCombobox'

const props = defineProps({
  visible: Boolean,
  // The query (v-model).
  modelValue: { type: String, default: '' },
  // [{ key, label, items: [{ key, label, detail?, badge? }], total? }], in the order shown.
  // `total`, when more matched than `items` holds, goes in the group's heading.
  groups: { type: Array, default: () => [] },
  placeholder: { type: String, default: '' },
  // Shown when there's nothing to list: `hint` before anything is typed, `emptyText` after.
  hint: { type: String, default: '' },
  emptyText: { type: String, default: '' },
  // A line under the results, e.g. which keys do what.
  footer: { type: String, default: '' },
  zIndex: { type: Number, default: 1100 },
})
const emit = defineEmits(['update:modelValue', 'select', 'close'])

// Every item once, in order, with its place in the whole list.
const sections = computed(() => {
  let index = 0
  return props.groups
    .filter(group => group.items?.length)
    .map(group => ({ group, entries: group.items.map(item => ({ item, group, index: index++ })) }))
})
const flat = computed(() => sections.value.flatMap(section => section.entries))

const { listboxId, optionId, activeIndex, move } = useCombobox(flat, computed(() => props.visible))
const current = computed(() => (flat.value.length ? Math.max(activeIndex.value, 0) : -1))

const inputRef = ref(null)
watch(() => props.visible, visible => {
  // Before Modal's own focus handling runs: it leaves focus alone once it's inside the panel.
  if (visible) nextTick(() => inputRef.value?.focus())
})

function choose(entry) {
  if (entry) emit('select', entry.item, entry.group)
}

function onKeydown(e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    // From the implicit first row: the first press moves on from it, not onto it.
    if (activeIndex.value < 0 && flat.value.length) activeIndex.value = 0
    move(e.key === 'ArrowDown' ? 1 : -1)
  } else if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault()
    choose(flat.value[current.value])
  }
}

const groupLabelId = group => `${listboxId}-group-${group.key}`
const typed = computed(() => props.modelValue.trim() !== '')
</script>

<template>
  <Modal :visible="visible" :z-index="zIndex" @close="emit('close')">
    <div class="command-palette">
      <p class="m-0 mb-1 flex align-items-center command-palette-search">
        <Search width="24" height="24" aria-hidden="true" class="me-1 flex-noshrink"/>
        <input ref="inputRef" :value="modelValue" type="text" class="m-0 L w-100" autocomplete="off" spellcheck="false"
               role="combobox" aria-autocomplete="list" :aria-expanded="flat.length > 0" :aria-controls="listboxId"
               :aria-activedescendant="current >= 0 ? optionId(current) : undefined"
               :aria-label="placeholder || 'Search'" :placeholder="placeholder"
               @input="emit('update:modelValue', $event.target.value)" @keydown="onKeydown">
      </p>

      <div v-if="flat.length" :id="listboxId" role="listbox" tabindex="-1" :aria-label="placeholder || 'Search'"
           class="command-palette-results">
        <div v-for="section in sections" :key="section.group.key" role="group" :aria-labelledby="groupLabelId(section.group)">
          <p :id="groupLabelId(section.group)" class="XS muted-text uppercase mt-1 mb-05">
            {{ section.group.label }}<template v-if="section.group.total > section.entries.length"> · {{ section.entries.length }} of {{ section.group.total }}</template>
          </p>
          <div v-for="entry in section.entries" :key="entry.item.key" :id="optionId(entry.index)" role="option"
               :aria-selected="entry.index === current"
               :class="['command-palette-row pointer flex gap-05 px-05 b-rad-5', { selected: entry.index === current }]"
               @click="choose(entry)" @mousemove="activeIndex = entry.index">
            <span class="S flex-noshrink">{{ entry.item.label }}</span>
            <span v-if="entry.item.detail" class="XS grey-text command-palette-detail">{{ entry.item.detail }}</span>
            <span v-if="entry.item.badge" class="XS text-box m-0 ms-auto flex-noshrink">{{ entry.item.badge }}</span>
          </div>
        </div>
      </div>
      <p v-else-if="typed && emptyText" class="S grey-text m-0" role="status">{{ emptyText }}</p>
      <p v-else-if="!typed && hint" class="XS grey-text m-0">{{ hint }}</p>

      <p v-if="footer" class="XS grey-text m-0 mt-1">{{ footer }}</p>
    </div>
  </Modal>
</template>

<style scoped>
/* Room for Modal's close button, top right. */
.command-palette-search {
  padding-right: 40px;
}
.command-palette-results {
  max-height: 55vh;
  overflow-y: auto;
}
.command-palette-row {
  align-items: baseline;
  padding-top: calc(var(--padding) * 0.35);
  padding-bottom: calc(var(--padding) * 0.35);
}
.command-palette-row.selected {
  background: var(--main-color-transp);
}
.command-palette-detail {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
