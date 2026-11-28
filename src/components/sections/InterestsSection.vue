<script setup lang="ts">
import { ref } from 'vue'
import { tarotCards } from '../../data/interests'
import SectionTitle from '../ui/SectionTitle.vue'

/**
 * 塔罗抽卡：给面试官抽一张牌
 * 点击牌背 → 3D 翻牌 → 随机牌面 + 一句温柔的解读
 * 抽过的牌不重复；"再抽一次"重置
 */
const drawnIds = ref<string[]>([])
const revealed = ref<Record<string, boolean>>({})
const drawnCards = ref<Record<string, (typeof tarotCards)[number]>>({})

const slots = ['left', 'center', 'right']

function draw(id: string) {
  if (revealed.value[id]) return
  // 从没抽过的牌里随机
  const pool = tarotCards.filter((c) => !drawnIds.value.includes(c.id))
  const card = pool[Math.floor(Math.random() * pool.length)]
  drawnIds.value.push(card.id)
  drawnCards.value[id] = card
  revealed.value[id] = true
}

function reset() {
  drawnIds.value = []
  revealed.value = {}
  drawnCards.value = {}
}

const slotRotations: Record<string, string> = {
  left: 'rotate-[-8deg] translate-y-2',
  center: 'rotate-[3deg] -translate-y-1',
  right: 'rotate-[9deg] translate-y-1',
}
</script>

<template>
  <section id="interests" class="py-16">
    <div class="mx-auto max-w-4xl px-5">
      <SectionTitle title="抽一张塔罗牌" />
      <p v-reveal class="mx-auto mb-10 max-w-xl text-center leading-relaxed text-ink-600">
        心情好的时候，我会给身边人抽一张牌，说一句温柔的话。<br class="hidden md:block" />
        面试官朋友，你要不要也来一张？
      </p>

      <!-- 牌阵 -->
      <div v-reveal class="flex items-center justify-center gap-5 md:gap-8" style="perspective: 1200px">
        <div v-for="slot in slots" :key="slot" class="relative">
          <button
            class="relative h-64 w-44 md:h-72 md:w-48"
            :class="[slotRotations[slot], revealed[slot] ? '' : 'transition-transform duration-300 hover:-translate-y-2 hover:rotate-0']"
            :style="{ transformStyle: 'preserve-3d', transition: 'transform 0.7s cubic-bezier(0.34, 1.3, 0.5, 1)' }"
            :aria-label="revealed[slot] ? `已抽到${drawnCards[slot]?.name}` : '抽一张塔罗牌'"
            @click="draw(slot)"
          >
            <!-- 牌面旋转容器 -->
            <span
              class="absolute inset-0 block"
              :style="{
                transformStyle: 'preserve-3d',
                transform: revealed[slot] ? 'rotateY(180deg)' : 'rotateY(0deg)',
                transition: 'transform 0.7s cubic-bezier(0.34, 1.3, 0.5, 1)',
              }"
            >
              <!-- 背面 -->
              <span
                class="absolute inset-0 flex items-center justify-center rounded-xl border-2 border-blush-300 bg-blush-100 shadow-[0_2px_10px_rgba(111,83,56,0.14)]"
                style="backface-visibility: hidden"
              >
                <span class="flex h-[86%] w-[80%] items-center justify-center rounded-lg border border-blush-300">
                  <svg class="h-14 w-14 text-blush-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 1.5l2.6 6.9 7.4.2-5.9 4.5 2.2 7-6.3-4-6.3 4 2.2-7-5.9-4.5 7.4-.2z" />
                  </svg>
                </span>
              </span>

              <!-- 正面 -->
              <span
                class="absolute inset-0 flex flex-col items-center rounded-xl border-2 bg-paper-50 px-3 py-5 shadow-[0_2px_12px_rgba(111,83,56,0.16)]"
                :style="{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  borderColor: drawnCards[slot]?.color ?? '#e4d5b8',
                }"
              >
                <template v-if="drawnCards[slot]">
                  <!-- 牌面符号 -->
                  <svg class="h-16 w-16 md:h-20 md:w-20" viewBox="0 0 24 24" :style="{ color: drawnCards[slot].color }" :fill="drawnCards[slot].symbol === 'world' || drawnCards[slot].symbol === 'moon' || drawnCards[slot].symbol === 'infinity' ? 'none' : 'currentColor'" :stroke="drawnCards[slot].symbol === 'world' || drawnCards[slot].symbol === 'moon' || drawnCards[slot].symbol === 'infinity' ? 'currentColor' : 'none'" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                    <!-- star -->
                    <path v-if="drawnCards[slot].symbol === 'star'" d="M12 2l2.6 6.9 7.4.2-5.9 4.5 2.2 7-6.3-4-6.3 4 2.2-7-5.9-4.5 7.4-.2z" />
                    <!-- heart -->
                    <path v-else-if="drawnCards[slot].symbol === 'heart'" d="M12 21s-7.5-4.6-10-9.2C.3 8.4 2.4 4.5 5.8 4.5c2 0 3.6 1 4.6 2.5h3.2c1-1.5 2.6-2.5 4.6-2.5 3.4 0 5.5 3.9 3.8 7.3C19.5 16.4 12 21 12 21z" />
                    <!-- sun -->
                    <g v-else-if="drawnCards[slot].symbol === 'sun'">
                      <circle cx="12" cy="12" r="4.5" />
                      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" />
                    </g>
                    <!-- mountain -->
                    <path v-else-if="drawnCards[slot].symbol === 'mountain'" d="M2 20L9 6l5 8 3-4 5 10z" />
                    <!-- spark（命运之轮简化） -->
                    <g v-else-if="drawnCards[slot].symbol === 'spark'">
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M12 3.5V7M12 17v3.5M3.5 12H7M17 12h3.5M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />
                      <circle cx="12" cy="12" r="1.5" />
                    </g>
                    <!-- moon -->
                    <path v-else-if="drawnCards[slot].symbol === 'moon'" d="M15 3.5A8.5 8.5 0 1 0 20.5 12 7 7 0 0 1 15 3.5z" />
                    <!-- infinity -->
                    <path v-else-if="drawnCards[slot].symbol === 'infinity'" d="M7 9c-2 0-3.5 1.3-3.5 3s1.5 3 3.5 3c3 0 5-6 10-6 2 0 3.5 1.3 3.5 3s-1.5 3-3.5 3c-3 0-5-6-10-6z" />
                    <!-- world -->
                    <g v-else>
                      <circle cx="12" cy="12" r="8.5" />
                      <circle cx="12" cy="12" r="1.2" />
                    </g>
                  </svg>
                  <p class="hand-title mt-3 text-2xl leading-none" :style="{ color: drawnCards[slot].color }">{{ drawnCards[slot].name }}</p>
                  <p class="script-note mt-1 text-sm leading-none text-ink-400">{{ drawnCards[slot].nameEn }}</p>
                  <div class="mt-2 flex flex-wrap justify-center gap-1">
                    <span v-for="k in drawnCards[slot].keywords" :key="k" class="rounded-md bg-blush-50 px-1.5 py-0.5 text-[10px] text-blush-600">{{ k }}</span>
                  </div>
                  <p class="mt-3 text-center text-[11px] leading-relaxed text-ink-700">{{ drawnCards[slot].meaning }}</p>
                </template>
              </span>
            </span>
          </button>
        </div>
      </div>

      <!-- 重抽 -->
      <div v-reveal class="mt-12 text-center">
        <button
          v-if="drawnIds.length > 0"
          class="btn-ink btn-ink--plain"
          @click="reset"
        >
          把牌收回去，重新抽
        </button>
        <p v-else class="script-note text-xl text-cocoa-400">点一张牌，看看今天属于你的那句话</p>
      </div>
    </div>
  </section>
</template>
