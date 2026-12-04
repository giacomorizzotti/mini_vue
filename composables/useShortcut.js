import { onMounted, onUnmounted } from 'vue'

// Ctrl+<key>, or ⌘<key> on a Mac, anywhere on the page, a text field included: the way apps
// open their search (Ctrl+K). The browser's own use of the combination is prevented. Matched
// by the key's letter, or by its place on the keyboard, so it works on other layouts too.
//
//   useShortcut('k', () => palette.value.open())

export function isMac() {
  const platform = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || ''
  return /mac|iphone|ipad/i.test(platform)
}

/** "Ctrl K", or "⌘K" on a Mac: a hint next to the button the shortcut stands for. */
export function shortcutLabel(key) {
  return isMac() ? `⌘${key.toUpperCase()}` : `Ctrl ${key.toUpperCase()}`
}

/**
 * @param {string} key - one letter
 * @param {(event: KeyboardEvent) => void} handler
 */
export function useShortcut(key, handler) {
  const letter = key.toLowerCase()
  function onKeydown(e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.isComposing) return
    if (e.key?.toLowerCase() !== letter && e.code !== `Key${letter.toUpperCase()}`) return
    e.preventDefault()
    handler(e)
  }
  onMounted(() => document.addEventListener('keydown', onKeydown))
  onUnmounted(() => document.removeEventListener('keydown', onKeydown))
}
