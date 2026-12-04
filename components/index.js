/**
 * Mini.js Vue Components
 * All components in one barrel export file
 */

// Re-export all Vue components
// Note: Vue Single File Components (.vue) must remain in separate files
// due to template syntax requirements, but this provides a clean import API

// Layout Components
export { default as Aside } from './Aside.vue'
export { default as Box } from './Box.vue'
export { default as Boxes } from './Boxes.vue'
export { default as Container } from './Container.vue'
export { default as Footer } from './Footer.vue'
export { default as FooterCopy } from './FooterCopy.vue'
export { default as FooterLogo } from './FooterLogo.vue'
export { default as Header } from './Header.vue'
export { default as HeaderBrand } from './HeaderBrand.vue'
export { default as HeaderMenu } from './HeaderMenu.vue'
export { default as Main } from './Main.vue'
export { default as Section } from './Section.vue'
export { default as Sep } from './Sep.vue'
export { default as Sheet } from './Sheet.vue'
export { default as Space } from './Space.vue'

// Navigation Components
export { default as Menu } from './Menu.vue'
export { default as MenuToggle } from './MenuToggle.vue'
export { default as DropdownMenu } from './DropdownMenu.vue'
// LanguageSwitcher: import from '@/mini/locale', because it needs vue-i18n.
export { default as PageMenu } from './PageMenu.vue'
export { default as SubNavigation } from './SubNavigation.vue'
export { default as Tabs } from './Tabs.vue'
export { default as ThemeSwitch } from './ThemeSwitch.vue'
export { default as Top } from './Top.vue'

// UI Components
export { default as Autocomplete } from './Autocomplete.vue'
export { default as MultiAutocomplete } from './MultiAutocomplete.vue'
export { default as Button } from './Button.vue'
export { default as Collapsible } from './Collapsible.vue'
export { default as CommandPalette } from './CommandPalette.vue'
export { default as TruncatedText } from './TruncatedText.vue'
export { default as RichText } from './RichText.vue'
export { default as MarkdownText } from './MarkdownText.vue'
export { default as MarkdownEditor } from './MarkdownEditor.vue'
export { default as Loader } from './Loader.vue'
export { default as LoadingBox } from './LoadingBox.vue'
export { default as MessageBox } from './MessageBox.vue'
export { default as Modal } from './Modal.vue'
export { default as StarsBackground } from './StarsBackground.vue'

// Pagination Components
export { default as Pagination } from './Pagination.vue'
export { default as PaginatedList } from './PaginatedList.vue'

// Dialog/Form Components
export { default as ConfirmDialog } from './ConfirmDialog.vue'
export { default as GDPR } from './GDPR.vue'

// Utility Components
export { default as Credits } from './Credits.vue'
export { default as Actions } from './Actions.vue'
