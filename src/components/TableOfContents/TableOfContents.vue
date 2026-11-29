<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { prefersReducedMotion } from '../../internal/motion'
import { ArrowUpIcon } from '../../icons/vue'
import styles from './TableOfContents.module.css'

// The Vue TableOfContents: the same look (TableOfContents.module.css) and reading strip as the React one.

export type TocItem = {
  /** The id of the heading on the page. */
  id: string
  label: string
  /** Sub-sections under this heading. They open while the reader is inside this section and fold away after. */
  items?: TocItem[]
}

const { items, title = 'On this page', backToTop = false } = defineProps<{
  /** The sections, in page order: each heading's id and the text to show for it, with any sub-sections in `items`. */
  items: TocItem[]
  /** Heading above the list, also the nav's name. */
  title?: string
  /** Adds a way back to the top once the reader has passed the first section. */
  backToTop?: boolean
}>()

const active = ref(items[0]?.id)
const flat = computed(() => items.flatMap((t) => [t, ...(t.items ?? [])]))
const at = computed(() => Math.max(0, flat.value.findIndex((t) => t.id === active.value)))
const status = (id: string) => {
  const n = flat.value.findIndex((t) => t.id === id)
  return n < at.value ? 'read' : n === at.value ? 'here' : 'ahead'
}
const isOpen = (t: TocItem) => active.value === t.id || !!t.items?.some((c) => c.id === active.value)

// The section being read is the last heading past the top third of the screen.
let headings: HTMLElement[] = []
const update = () => {
  const line = window.innerHeight / 3
  let current = headings[0]?.id
  for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id
  // A short last section never reaches the line, so the bottom of the page selects it.
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  active.value = atBottom ? headings[headings.length - 1]?.id : current
}
const find = () => {
  headings = flat.value.map((t) => document.getElementById(t.id)).filter((h): h is HTMLElement => !!h)
  update()
}
onMounted(() => {
  find()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})
watch(() => items, find)
onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})

const plain = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey

// A plain click scrolls there and keeps one history entry; Cmd-click still opens a new tab.
const go = (e: MouseEvent, id: string) => {
  const heading = document.getElementById(id)
  if (!plain(e) || !heading) return
  e.preventDefault()
  heading.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
  heading.focus({ preventScroll: true })
  window.history.replaceState(window.history.state, '', `#${id}`)
}

const toTop = (e: MouseEvent) => {
  if (!plain(e)) return
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
}
</script>

<template>
  <nav :class="styles.root" data-slot="table-of-contents" :aria-label="title">
    <p :class="styles.title" data-slot="table-of-contents-title">{{ title }}</p>
    <ol :class="styles.list" data-slot="table-of-contents-list">
      <li v-for="t in items" :key="t.id" data-slot="table-of-contents-item" :data-status="status(t.id)">
        <a :href="`#${t.id}`" :class="styles.link" data-slot="table-of-contents-link" :aria-current="active === t.id ? 'location' : undefined" @click="go($event, t.id)">
          <span :class="styles.node" data-slot="table-of-contents-node" aria-hidden="true" />{{ t.label }}</a
        >
        <div v-if="t.items?.length" :class="styles.group" data-slot="table-of-contents-group" :data-open="isOpen(t) || undefined">
          <!-- Folded, its links leave the tab order; choosing the group's heading opens it. -->
          <ol :class="styles.sublist" data-slot="table-of-contents-sublist" :inert="!isOpen(t)">
            <li v-for="c in t.items" :key="c.id" :class="styles.sub" data-slot="table-of-contents-item" :data-status="status(c.id)">
              <a :href="`#${c.id}`" :class="styles.link" data-slot="table-of-contents-link" :aria-current="active === c.id ? 'location' : undefined" @click="go($event, c.id)">
                <span :class="styles.node" data-slot="table-of-contents-node" aria-hidden="true" /><span :class="styles.subLabel">{{ c.label }}</span></a
              >
            </li>
          </ol>
        </div>
      </li>
    </ol>
    <a v-if="backToTop && at > 0" href="#" :class="styles.toTop" data-slot="table-of-contents-to-top" @click="toTop">
      <ArrowUpIcon aria-hidden="true" />Back to top</a
    >
  </nav>
</template>
