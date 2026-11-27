<script setup lang="ts">
import { ref } from 'vue'
import { projects } from '../../data/projects'
import SectionTitle from '../ui/SectionTitle.vue'

/**
 * AI 项目作品集（核心区 · 作品册页风）
 * 大项目：全宽纸页，左拍立得截图轮播 / 右完整故事（问题→判断→结果）
 * 小项目：半宽纸卡
 */
const bigProjects = projects.filter((p) => p.big)
const smallProjects = projects.filter((p) => !p.big)

const pageIndex = ref<Record<string, number>>({})

function scrollPage(projectId: string, images: string[], dir: 1 | -1) {
  const count = images.length
  if (!count) return
  const cur = pageIndex.value[projectId] ?? 0
  pageIndex.value[projectId] = (cur + dir + count) % count
  const el = document.querySelector<HTMLElement>(`[data-carousel="${projectId}"]`)
  el?.scrollTo({ left: el.clientWidth * pageIndex.value[projectId], behavior: 'smooth' })
}

function onScrollCarousel(projectId: string, images: string[], e: Event) {
  const el = e.target as HTMLElement
  const idx = Math.round(el.scrollLeft / el.clientWidth)
  pageIndex.value[projectId] = Math.min(Math.max(idx, 0), images.length - 1)
}
</script>

<template>
  <section id="projects" class="mx-auto max-w-6xl px-5 py-16">
    <SectionTitle title="AI 项目作品" />
    <p v-reveal class="mx-auto mb-12 max-w-2xl text-center leading-relaxed text-ink-600">
      每个项目都从一个真实的麻烦开始——问题是什么、我怎么判断、方案怎么取舍、最后结果如何。
    </p>

    <div class="space-y-12">
      <!-- 大项目：作品册页 -->
      <article
        v-for="p in bigProjects"
        :key="p.id"
        v-reveal
        class="paper-card overflow-hidden p-5 md:p-7"
      >
        <div class="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <!-- 拍立得截图轮播 -->
          <div class="flex flex-col justify-center">
            <div class="relative">
              <div
                :data-carousel="p.id"
                class="polaroid -rotate-1 overflow-hidden transition-transform duration-500 hover:rotate-0"
              >
                <div class="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none]" @scroll="onScrollCarousel(p.id, p.images, $event)">
                  <img
                    v-for="(img, j) in p.images"
                    :key="j"
                    :src="img"
                    :alt="`${p.name} 截图 ${j + 1}`"
                    loading="lazy"
                    class="w-full shrink-0 snap-center object-contain"
                  />
                </div>
              </div>
              <template v-if="p.images.length > 1">
                <button
                  class="absolute -left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-cocoa-200 bg-paper-50 text-lg text-cocoa-500 shadow-sticker transition hover:bg-blush-50"
                  aria-label="上一张"
                  @click="scrollPage(p.id, p.images, -1)"
                >
                  ‹
                </button>
                <button
                  class="absolute -right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-cocoa-200 bg-paper-50 text-lg text-cocoa-500 shadow-sticker transition hover:bg-blush-50"
                  aria-label="下一张"
                  @click="scrollPage(p.id, p.images, 1)"
                >
                  ›
                </button>
                <div class="script-note absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-md bg-paper-50 px-3 py-0.5 text-base leading-none text-ink-600 shadow-sticker">
                  {{ (pageIndex[p.id] ?? 0) + 1 }} / {{ p.images.length }}
                </div>
              </template>
            </div>
          </div>

          <!-- 故事区 -->
          <div class="flex flex-col gap-5">
            <div>
              <h3 class="hand-title text-3xl leading-none text-ink-900">{{ p.name }}</h3>
              <p class="mt-3 leading-relaxed text-ink-700">{{ p.tagline }}</p>
            </div>

            <div class="space-y-4 text-sm leading-relaxed">
              <div>
                <p class="mb-1.5 flex items-center gap-2">
                  <svg class="h-4 w-4 text-blush-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9.5 9.5c0-1.5 1-2.6 2.5-2.6s2.5 1 2.5 2.4c0 1.3-1 1.9-2 2.6-.8.6-1 1.2-1 2" />
                    <circle cx="12" cy="17.2" r="0.4" fill="currentColor" />
                  </svg>
                  <span class="hand-title text-lg text-ink-900">问题</span>
                </p>
                <p class="text-ink-700">{{ p.story.problem }}</p>
              </div>
              <div>
                <p class="mb-1.5 flex items-center gap-2">
                  <svg class="h-4 w-4 text-cocoa-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 19l4.5-1.5L20 6.5a2.1 2.1 0 0 0-3-3L6 14.5 4 19z" />
                    <path d="M15.5 8l3 3" />
                  </svg>
                  <span class="hand-title text-lg text-ink-900">产品判断</span>
                </p>
                <ul class="space-y-1.5 text-ink-700">
                  <li v-for="(d, j) in p.story.decisions" :key="j" class="flex gap-2">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cocoa-300"></span>
                    <span>{{ d }}</span>
                  </li>
                </ul>
              </div>
              <div>
                <p class="mb-1.5 flex items-center gap-2">
                  <svg class="h-4 w-4 text-blush-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                  <span class="hand-title text-lg text-ink-900">结果</span>
                </p>
                <ul class="space-y-1.5 text-ink-700">
                  <li v-for="(r, j) in p.story.result" :key="j" class="flex gap-2">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-300"></span>
                    <span>{{ r }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- 我的角色 -->
            <div class="note-strip px-4 py-3 text-sm">
              <p class="hand-title text-lg text-ink-900">我的角色</p>
              <ul class="mt-1.5 space-y-1 text-ink-700">
                <li v-for="(r, j) in p.role" :key="j">· {{ r }}</li>
              </ul>
            </div>

            <div class="flex flex-wrap gap-1.5">
              <span v-for="t in p.tech" :key="t" class="rounded-md bg-blush-50 px-2.5 py-0.5 text-xs text-blush-600">{{ t }}</span>
            </div>
            <div class="flex flex-wrap gap-3">
              <a v-for="link in p.links" :key="link.url" :href="link.url" target="_blank" rel="noopener" class="btn-ink text-sm">
                {{ link.label }}
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </article>

      <!-- 小项目：并排纸卡 -->
      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="p in smallProjects"
          :key="p.id"
          v-reveal
          class="paper-card group flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_14px_rgba(111,83,56,0.14),0_12px_36px_rgba(111,83,56,0.1)]"
        >
          <!-- 截图 -->
          <div v-if="p.images.length" class="polaroid mb-5 -rotate-1 transition-transform duration-500 group-hover:rotate-0">
            <img :src="p.images[0]" :alt="`${p.name} 截图`" loading="lazy" class="aspect-video w-full object-cover" />
          </div>

          <h3 class="hand-title text-2xl leading-none text-ink-900">{{ p.name }}</h3>
          <p class="mt-3 flex-1 text-sm leading-relaxed text-ink-700">{{ p.tagline }}</p>

          <div class="mt-4 space-y-1.5 text-xs leading-relaxed text-ink-600">
            <p v-for="(r, j) in p.story.result" :key="j">· {{ r }}</p>
          </div>

          <div class="mt-4 flex flex-wrap gap-1.5">
            <span v-for="t in p.tech" :key="t" class="rounded-md bg-blush-50 px-2.5 py-0.5 text-xs text-blush-600">{{ t }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
