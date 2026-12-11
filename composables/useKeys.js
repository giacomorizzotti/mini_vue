import { onMounted, onUnmounted, toValue } from 'vue'

// One-key shortcuts, the way mail apps have them (j, k, ?, 1...), as opposed to useShortcut's
// Ctrl/⌘ combinations. They stay out of the way: nothing happens while the user types in a
// field, while a dialog is open (aria-modal) or with Ctrl, ⌘ or Alt held, which belong to the
// browser and to useShortcut. A held key fires once unless it's listed in `repeat`.
//
// WCAG 2.1.4 asks that one-character shortcuts can be turned off: pass `enabled` (a ref or a
// getter) tied to a setting the user can change.
//
//   useKeys({ j: next, k: previous, '?': () => { helpOpen.value = true } },
//           { enabled: () => me.shortcuts, repeat: ['j', 'k'] })
//
// Keys are matched by `event.key`, case included, so `s` isn't Shift+S. A letter also matches
// its place on the keyboard (`event.code`) and a digit its key (`Digit1`), so they work on
// other layouts (Cyrillic, AZERTY's shifted digits). Names such as 'Escape' match as they are.

const TYPING = new Set(['checkbox', 'radio', 'button', 'submit', 'reset', 'range', 'color', 'file', 'image'])

/** Whether a key pressed on this element is the user typing rather than a command. */
export function isTyping(element) {
  if (!element || element.isContentEditable) return Boolean(element?.isContentEditable)
  if (element.tagName === 'TEXTAREA' || element.tagName === 'SELECT') return true
  return element.tagName === 'INPUT' && !TYPING.has((element.type || 'text').toLowerCase())
}

function matches(name, e) {
  if (e.key === name) return true
  if (/^[a-z]$/.test(name)) return !e.shiftKey && e.code === `Key${name.toUpperCase()}`
  if (/^[0-9]$/.test(name)) return e.code === `Digit${name}`
  return false
}

/**
 * @param {Record<string, (event: KeyboardEvent) => void>} keys
 * @param {{ enabled?: boolean | import('vue').Ref<boolean> | (() => boolean), repeat?: string[] }} [options]
 */
export function useKeys(keys, { enabled = true, repeat = [] } = {}) {
  const names = Object.keys(keys)
  function onKeydown(e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return
    if (!toValue(enabled) || isTyping(e.target) || document.querySelector('[aria-modal="true"]')) return
    const name = names.find(key => matches(key, e))
    if (!name || (e.repeat && !repeat.includes(name))) return
    e.preventDefault()
    keys[name](e)
  }
  onMounted(() => document.addEventListener('keydown', onKeydown))
  onUnmounted(() => document.removeEventListener('keydown', onKeydown))
}
