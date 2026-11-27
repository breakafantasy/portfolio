<script setup lang="ts">
import { ref } from 'vue'
import { experiences } from '../../data/experience'
import SectionTitle from '../ui/SectionTitle.vue'

/**
 * 经历时间轴（手账日记风）
 * 默认只显示 公司 + 岗位 + 一句话成果，点击展开细节
 */
const expandedId = ref<string | null>(null)

function toggle(id: string) {
  expandedId.value = expandedId.value === id ? null : id
}
</script>

<template>
  <section id="experience" class="mx-auto max-w-4xl px-5 py-16">
    <SectionTitle title="一路走来" />

    <div class="relative">
      <!-- 手绘虚线时间轴 -->
      <div class="absolute bottom-4 left-[21px] top-4 border-l-2 border-dashed border-cocoa-300"></div>

      <ol class="space-y-7">
        <li v-for="(item, i) in experiences" :key="item.id" v-reveal="i * 50" class="relative pl-12">
          <!-- 节点：小贴纸圆点 -->
          <span
            class="absolute left-[13px] top-5 h-[17px] w-[17px] rounded-full border-2 border-paper-50 shadow-sticker"
            :class="i % 2 === 0 ? 'bg-blush-400' : 'bg-cocoa-300'"
          ></span>

          <article
            class="paper-card cursor-pointer p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgba(111,83,56,0.14),0_12px_36px_rgba(111,83,56,0.1)]"
            :class="[i % 2 === 0 ? 'md:rotate-[0.4deg]' : 'md:-rotate-[0.4deg]', expandedId === item.id ? 'ring-2 ring-blush-300' : '']"
            @click="toggle(item.id)"
          >
            <header class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="hand-title text-2xl leading-none text-ink-900">{{ item.company }}</h3>
              <time class="sticker bg-note-100 text-cocoa-600">{{ item.period }}</time>
            </header>
            <p class="mt-2 text-sm font-semibold text-blush-500">{{ item.role }}</p>

            <p class="mt-3 leading-relaxed text-ink-700">{{ item.oneLiner }}</p>

            <div v-if="expandedId === item.id" class="mt-4 border-t-2 border-dashed border-paper-300 pt-4">
              <p class="hand-title mb-3 text-xl text-ink-900">「{{ item.storyTitle }}」</p>
              <ul class="space-y-2.5">
                <li v-for="(d, j) in item.details" :key="j" class="flex gap-2 text-sm leading-relaxed text-ink-700">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-300"></span>
                  <span>{{ d }}</span>
                </li>
              </ul>
              <p class="note-strip mt-4 px-4 py-3 text-sm leading-relaxed text-ink-700">
                <span class="hand-title mr-1 text-base text-blush-500">这段经历给了我：</span>{{ item.gained }}
              </p>
              <div v-if="item.tech?.length" class="mt-3 flex flex-wrap gap-1.5">
                <span v-for="t in item.tech" :key="t" class="rounded-md bg-blush-50 px-2.5 py-0.5 text-xs text-blush-600">{{ t }}</span>
              </div>
            </div>

            <p class="script-note mt-3 text-right text-lg leading-none text-ink-400">
              {{ expandedId === item.id ? '收起来 ↑' : '点开看看 ↓' }}
            </p>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>
