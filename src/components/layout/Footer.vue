<script setup lang="ts">
import { profile } from '../../data/profile'
</script>

<template>
  <footer class="border-t-2 border-dashed border-paper-300 py-10">
    <div class="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 text-sm text-ink-600">
      <p class="hand-title text-2xl text-ink-900">{{ profile.name }}</p>
      <p class="script-note text-lg text-cocoa-400">thanks for stopping by ✿</p>
      <a
        :href="profile.contact.github"
        target="_blank"
        rel="noopener"
        class="text-xs transition-colors hover:text-blush-500"
      >
        GitHub · breakafantasy
      </a>
    </div>
  </footer>
</template>
