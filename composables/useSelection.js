import { computed, reactive } from 'vue'

// A set of selected ids, for "pick several, then act on all of them" screens (checkbox lists,
// a bulk-action bar). It knows nothing about what the ids are; the page decides which ids may
// be picked and calls retainOnly() when that changes, so the selection never holds something
// that's no longer on offer (filtered out, deleted).
//
//   const selection = useSelection()
//   selection.toggle(id)            selection.isSelected(id)
//   selection.selectMany(ids)       selection.deselectMany(ids)
//   selection.clear()               selection.retainOnly(idsStillOnOffer)
//   selection.ids.value             // array, in the order the ids were picked
//   selection.count.value
//   selection.allSelected(ids)      // every one of `ids` is picked (false for none)

export function useSelection() {
  // A reactive Set: has(), size and iteration are tracked, so computed values and templates
  // that read the selection update when it changes.
  const selected = reactive(new Set())

  const ids = computed(() => [...selected])
  const count = computed(() => selected.size)

  function isSelected(id) {
    return selected.has(id)
  }

  function toggle(id) {
    if (selected.has(id)) selected.delete(id)
    else selected.add(id)
  }

  function selectMany(list) {
    for (const id of list) selected.add(id)
  }

  function deselectMany(list) {
    for (const id of list) selected.delete(id)
  }

  function clear() {
    selected.clear()
  }

  function retainOnly(allowed) {
    const keep = allowed instanceof Set ? allowed : new Set(allowed)
    for (const id of [...selected]) {
      if (!keep.has(id)) selected.delete(id)
    }
  }

  function allSelected(list) {
    const items = [...list]
    return items.length > 0 && items.every(id => selected.has(id))
  }

  return { ids, count, isSelected, toggle, selectMany, deselectMany, clear, retainOnly, allSelected }
}
