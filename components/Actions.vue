<script setup>
import { ref } from 'vue'

/**
 * groups: Array of action group objects:
 *
 * Dropdown group:
 * {
 *   key: 'wolf',              // unique key, used for toggle state
 *   icon: 'iconoir-wolf',     // icon for the trigger button: a string is a CSS class (iconoir's web font), an object a Vue component (@iconoir/vue)
 *   iconClass: 'aroma-text',  // optional extra CSS class on the icon element
 *   label: 'Link',            // label text for the trigger button
 *   items: [                  // submenu items
 *     { icon: 'iconoir-wolf', iconClass: 'aroma-text', label: 'Link', href: '#', classes: 'some-class' },
 *   ]
 * }
 *
 * Plain link (no submenu):
 * {
 *   key: 'settings',
 *   icon: 'iconoir-settings',
 *   label: 'Settings',
 *   href: '#add-family-finances',
 *   id: 'admin-menu-toggle',  // optional
 *   classes: 'aroma-bg aroma-dark-bg-hover', // optional extra classes
 * }
 *
 * Callback instead of a link: pass onClick (called with no arguments); the
 * click then stays on the page. An entry with href and no onClick navigates.
 */
const props = defineProps({
  groups: {
    type: Array,
    default: () => [],
  },
})

const openGroup = ref(null)

function toggleGroup(key) {
  openGroup.value = openGroup.value === key ? null : key
}

function closeAll() {
  openGroup.value = null
}

// An entry with onClick runs it and stays on the page; one with only href
// navigates; one with neither does nothing. (Until 2026-12-14 every click was
// cancelled, so an href never navigated.)
function activate(event, entry) {
  if (entry.onClick) {
    event.preventDefault()
    entry.onClick()
  } else if (!entry.href) {
    event.preventDefault()
  }
}

// A string icon is a CSS class (iconoir's web font, `iconoir-wolf`); anything
// else is a component (`@iconoir/vue`). <component :is> with a string used to
// render an unknown element named after the class, so nothing showed.
const isIconClass = (icon) => typeof icon === 'string'
</script>

<template>
    <div id="actions" @mouseleave="closeAll">
        <ul class="menu action-groups">

            <li v-for="group in groups" :key="group.key" class="action-group">

                <!-- Dropdown group -->
                <template v-if="group.items">
                    <a
                        class="action-btn"
                        :class="[{ clicked: openGroup === group.key }, group.classes]"
                        @mousedown.prevent="toggleGroup(group.key)"
                    >
                        <i v-if="isIconClass(group.icon)" class="icon" :class="[group.icon, group.iconClass]" aria-hidden="true"></i>
                        <component v-else-if="group.icon" :is="group.icon" class="icon" :class="group.iconClass"/>
                        <span class="label">{{ group.label }}</span>
                    </a>

                    <ul class="menu actions" v-show="openGroup === group.key">
                        <li v-for="(item, i) in group.items" :key="i" class="action">
                            <a
                                :href="item.onClick ? '#' : (item.href ?? '#')"
                                :class="item.classes"
                                @click="activate($event, item)"
                            >
                                <i v-if="isIconClass(item.icon)" class="icon" :class="[item.icon, item.iconClass]" aria-hidden="true"></i>
                                <component v-else-if="item.icon" :is="item.icon" class="icon" :class="item.iconClass"/>
                                {{ item.label }}
                            </a>
                        </li>
                    </ul>
                </template>

                <!-- Plain link / callback -->
                <template v-else>
                    <a
                        :id="group.id"
                        :href="group.onClick ? '#' : (group.href ?? '#')"
                        :class="group.classes"
                        @click="activate($event, group)"
                    >
                        <i v-if="isIconClass(group.icon)" class="icon" :class="[group.icon, group.iconClass]" aria-hidden="true"></i>
                        <component v-else-if="group.icon" :is="group.icon" class="icon" :class="group.iconClass"/>
                        <span class="label">{{ group.label }}</span>
                    </a>
                </template>

            </li>

        </ul>
    </div>
</template>