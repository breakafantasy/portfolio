<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <div v-reveal class="mb-10 text-center">
    <h2 class="hand-title text-3xl text-ink-900 md:text-4xl">{{ title }}</h2>
    <!-- 手绘波浪下划线 -->
    <svg class="hand-underline mx-auto mt-1 max-w-48" viewBox="0 0 190 12" fill="none" aria-hidden="true">
      <path
        d="M3 8.5 C 22 3, 40 3, 58 7.5 S 94 11.5, 112 6.5 S 150 3, 168 7.5 S 184 9, 187 6.5"
        stroke="#d47e97"
        stroke-width="2.6"
        stroke-linecap="round"
      />
    </svg>
  </div>
</template>
