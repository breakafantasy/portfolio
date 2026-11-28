<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../../data/profile'
import { useBouncyAvatar } from '../../composables/useBouncyAvatar'

// public 资源路径前缀（base './' 时是 './'，兼容 GitHub Pages 子路径部署）
const baseUrl = import.meta.env.BASE_URL

const tagRotations = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2']
const tagColors = [
  'bg-blush-100 text-blush-600 border-blush-200',
  'bg-note-100 text-cocoa-600 border-paper-300',
  'bg-blush-200 text-blush-600 border-blush-300',
  'bg-paper-200 text-cocoa-600 border-paper-300',
]

/**
 * Q 弹捏脸头像（阶段二核心）
 * 透明 PNG 作 WebGL 纹理：拉扯变形 + 弹簧回弹 + 局部泛红
 * WebGL 不可用 / reduced-motion / 低内存 → 自动回退静态照片
 */
const avatarBox = ref<HTMLElement | null>(null)
const avatar = useBouncyAvatar(avatarBox, {
  normal: baseUrl + 'avatar/avatar-cutout.webp',
  skinMask: baseUrl + 'avatar/avatar-skinmask.webp',
  stiffness: 180,
  damping: 9,
})
</script>

<template>
  <section id="top" class="relative overflow-hidden px-5 pb-20 pt-28 md:pt-32">
    <!-- 角落装饰贴纸（几何 SVG，静态） -->
    <svg class="absolute left-6 top-24 h-10 w-10 -rotate-12 text-blush-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5l2.6 6.9 7.4.2-5.9 4.5 2.2 7-6.3-4-6.3 4 2.2-7-5.9-4.5 7.4-.2z" />
    </svg>
    <svg class="absolute right-10 top-40 h-8 w-8 rotate-12 text-cocoa-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2c1.8 3.4 4.4 5.6 8 6-3.6.4-6.2 2.6-8 6-1.8-3.4-4.4-5.6-8-6 3.6-.4 6.2-2.6 8-6z" />
    </svg>
    <svg class="absolute bottom-24 left-10 hidden h-9 w-9 rotate-6 text-note-200 md:block" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-10-9.2C.3 8.4 2.4 4.5 5.8 4.5c2 0 3.6 1 4.6 2.5h3.2c1-1.5 2.6-2.5 4.6-2.5 3.4 0 5.5 3.9 3.8 7.3C19.5 16.4 12 21 12 21z" />
    </svg>

    <div class="mx-auto flex max-w-5xl flex-col items-center gap-10 md:flex-row md:items-center md:gap-14">
      <!-- Q 弹捏脸头像：WebGL（失败自动回退静态照片） -->
      <div v-reveal class="polaroid w-56 shrink-0 -rotate-2 transition-transform duration-500 hover:rotate-0 md:w-64">
        <div
          ref="avatarBox"
          class="relative aspect-[3/4] w-full cursor-grab select-none [touch-action:pan-y] active:cursor-grabbing"
          title="拽拽我的脸试试"
          @contextmenu.prevent
        >
          <img
            v-if="avatar.failed.value"
            :src="baseUrl + 'avatar/avatar.jpg'"
            alt="覃津爰的照片"
            class="h-full w-full object-cover"
            draggable="false"
          />
        </div>
        <p class="script-note mt-2.5 text-center text-xl leading-none text-ink-600">that's me! <span class="text-base">(拽拽看)</span></p>
      </div>

      <!-- 文字区 -->
      <div class="flex flex-col items-center text-center md:items-start md:text-left">
        <p v-reveal="60" class="script-note text-2xl text-cocoa-400">Hi, I'm</p>
        <h1 v-reveal="120" class="hand-title mt-1 text-5xl leading-tight text-ink-900 md:text-6xl">
          {{ profile.name }}
        </h1>
        <p v-reveal="180" class="mt-4 text-sm font-semibold tracking-wide text-blush-500">
          AI 产品经理 · 2027 届 · 上海
        </p>

        <p v-reveal="240" class="mt-4 max-w-xl text-base leading-relaxed text-ink-700 md:text-lg">
          {{ profile.tagline }}
        </p>

        <!-- 贴纸标签 -->
        <div v-reveal="300" class="mt-6 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
          <span
            v-for="(tag, i) in profile.tags"
            :key="tag"
            class="sticker"
            :class="[tagRotations[i % 4], tagColors[i % 4]]"
          >
            {{ tag }}
          </span>
        </div>

        <!-- CTA -->
        <div v-reveal="360" class="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
          <a href="#projects" class="btn-ink">看我的作品</a>
          <a href="#contact" class="btn-ink btn-ink--plain">联系我</a>
        </div>
      </div>
    </div>

    <!-- 手绘向下箭头 -->
    <div v-reveal="440" class="mt-14 flex justify-center">
      <a href="#experience" aria-label="往下看">
        <svg class="h-9 w-9 text-cocoa-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 4c0 6-1 9-1.5 12" />
          <path d="M7.5 12.5L12 17l4.5-4.5" />
        </svg>
      </a>
    </div>
  </section>
</template>
