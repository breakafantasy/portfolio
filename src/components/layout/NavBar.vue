<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const links = [
  { id: 'experience', label: '经历' },
  { id: 'projects', label: '项目' },
  { id: 'skills', label: 'Skill' },
  { id: 'videos', label: '视频' },
  { id: 'interests', label: '塔罗' },
  { id: 'contact', label: '联系' },
]

const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 24
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-shadow duration-300"
    :class="scrolled ? 'bg-paper-50/95 shadow-[0_2px_12px_rgba(111,83,56,0.12)]' : 'bg-transparent'"
  >
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5">
      <a href="#top" class="flex items-center gap-2.5">
        <span
          class="flex h-9 w-9 -rotate-6 items-center justify-center rounded-lg border border-blush-300 bg-blush-100 text-lg text-blush-600 shadow-sticker"
        >
          <span class="hand-title">覃</span>
        </span>
        <span class="hand-title text-xl text-ink-900">津爰的作品集</span>
      </a>
      <ul class="flex items-center gap-1 overflow-x-auto">
        <li v-for="link in links" :key="link.id" class="shrink-0">
          <a
            :href="`#${link.id}`"
            class="hand-title block rounded-lg px-3 py-1.5 text-lg leading-none text-ink-700 transition-colors hover:bg-blush-100 hover:text-blush-600"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
