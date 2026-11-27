<script setup lang="ts">
import { ref } from 'vue'
import { videos } from '../../data/videos'
import SectionTitle from '../ui/SectionTitle.vue'

/**
 * 视频讲解：拍立得样式，封面点击后才加载 iframe（省流量）
 */
const playingId = ref<string | null>(null)

function play(id: string) {
  playingId.value = id
}

function embedUrl(bvid: string) {
  return `https://player.bilibili.com/player.html?bvid=${bvid}&autoplay=1&danmaku=0&high_quality=1`
}
</script>

<template>
  <section id="videos" class="mx-auto max-w-6xl px-5 py-16">
    <SectionTitle title="项目讲解视频" />

    <div class="grid gap-10 md:grid-cols-2">
      <article v-for="(v, i) in videos" :key="v.id" v-reveal="i * 90" class="flex flex-col">
        <div class="polaroid" :class="i === 0 ? '-rotate-1' : 'rotate-1'">
          <div class="aspect-video w-full overflow-hidden rounded-[3px] bg-paper-200">
            <button v-if="playingId !== v.id" class="group relative block h-full w-full" @click="play(v.id)">
              <img :src="`./videos/${v.id}.jpg`" :alt="v.title" loading="lazy" class="h-full w-full object-cover" />
              <span class="absolute inset-0 flex items-center justify-center bg-cocoa-600/20 transition group-hover:bg-cocoa-600/35">
                <span
                  class="flex h-14 w-14 items-center justify-center rounded-full bg-paper-50/95 pl-1 text-xl text-blush-500 shadow-sticker transition-transform group-hover:scale-110"
                >
                  <svg viewBox="0 0 24 24" class="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
              </span>
            </button>
            <iframe
              v-else
              :src="embedUrl(v.bvid)"
              class="h-full w-full"
              allowfullscreen
              allow="autoplay; encrypted-media; fullscreen"
              title="Bilibili video player"
            ></iframe>
          </div>
          <p class="script-note mt-2.5 text-center text-xl leading-none text-ink-600">press play~</p>
        </div>
        <h3 class="hand-title mt-5 text-center text-2xl leading-relaxed text-ink-900">{{ v.title }}</h3>
        <a
          :href="`https://www.bilibili.com/video/${v.bvid}`"
          target="_blank"
          rel="noopener"
          class="script-note mt-1 text-center text-lg text-cocoa-400 transition-colors hover:text-cocoa-500"
        >
          在 B 站观看 ↗
        </a>
      </article>
    </div>
  </section>
</template>
