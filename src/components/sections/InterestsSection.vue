<script setup lang="ts">
import { interests } from '../../data/interests'
import SectionTitle from '../ui/SectionTitle.vue'

/**
 * 个人特点（拉开差距的关键区）
 * 塔罗牌阵风：兴趣点做成可交互小工具（阶段二实现抽卡）
 */
const cardRotations = ['-rotate-3', 'rotate-2', '-rotate-1']
</script>

<template>
  <section id="interests" class="py-16">
    <div class="mx-auto max-w-4xl px-5">
      <SectionTitle title="关于我的另一面" />

      <div v-if="interests.length" class="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        <article
          v-for="(item, i) in interests"
          :key="item.id"
          v-reveal="i * 80"
          class="cursor-pointer border-2 border-cocoa-300 bg-paper-50 px-4 py-10 text-center shadow-[0_2px_10px_rgba(111,83,56,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_14px_rgba(111,83,56,0.16)]"
          :class="cardRotations[i % 3]"
          style="border-radius: 12px"
        >
          <p class="text-3xl">{{ item.emoji }}</p>
          <h3 class="hand-title mt-3 text-2xl text-ink-900">{{ item.name }}</h3>
          <p class="mt-1.5 text-sm text-ink-600">{{ item.description }}</p>
        </article>
      </div>

      <!-- 塔罗牌阵占位：牌背三张 -->
      <div v-else v-reveal class="relative mx-auto flex max-w-lg flex-col items-center pb-16 pt-6">
        <div class="flex items-end justify-center gap-4">
          <div class="h-40 w-28 rotate-[-8deg] rounded-lg border-2 border-cocoa-300 bg-blush-100 shadow-[0_2px_10px_rgba(111,83,56,0.14)]">
            <div class="flex h-full w-full items-center justify-center rounded-md border border-blush-300">
              <svg class="h-10 w-10 text-blush-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2c1.8 3.4 4.4 5.6 8 6-3.6.4-6.2 2.6-8 6-1.8-3.4-4.4-5.6-8-6 3.6-.4 6.2-2.6 8-6z" />
              </svg>
            </div>
          </div>
          <div class="h-44 w-30 rotate-[4deg] rounded-lg border-2 border-cocoa-300 bg-note-100 shadow-[0_2px_10px_rgba(111,83,56,0.14)]">
            <div class="flex h-full w-full items-center justify-center rounded-md border border-paper-300">
              <svg class="h-12 w-12 text-cocoa-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7.5v5l3.5 2" />
              </svg>
            </div>
          </div>
          <div class="h-36 w-26 rotate-[10deg] rounded-lg border-2 border-cocoa-300 bg-paper-50 shadow-[0_2px_10px_rgba(111,83,56,0.14)]">
            <div class="flex h-full w-full items-center justify-center rounded-md border border-paper-300">
              <svg class="h-8 w-8 text-blush-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 21s-7.5-4.6-10-9.2C.3 8.4 2.4 4.5 5.8 4.5c2 0 3.6 1 4.6 2.5h3.2c1-1.5 2.6-2.5 4.6-2.5 3.4 0 5.5 3.9 3.8 7.3C19.5 16.4 12 21 12 21z" />
              </svg>
            </div>
          </div>
        </div>
        <p class="hand-title mt-8 text-center text-2xl leading-relaxed text-ink-900">
          一副塔罗牌正在路上
        </p>
        <p class="script-note mt-1 text-center text-xl text-cocoa-400">a little surprise is brewing…</p>
      </div>
    </div>
  </section>
</template>
