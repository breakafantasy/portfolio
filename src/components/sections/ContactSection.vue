<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../../data/profile'
import SectionTitle from '../ui/SectionTitle.vue'

/**
 * 联系方式：邮箱复制按钮为主（防爬虫），GitHub、微信二维码、简历下载
 */
const copied = ref(false)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.contact.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.prompt('请手动复制邮箱：', profile.contact.email)
  }
}
</script>

<template>
  <section id="contact" class="mx-auto max-w-4xl px-5 py-16">
    <SectionTitle title="联系我" />

    <div v-reveal class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <!-- 邮箱 -->
      <div class="paper-card flex flex-col items-center gap-3 p-8">
        <svg class="h-8 w-8 text-blush-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
          <path d="M3.5 7l8.5 6 8.5-6" />
        </svg>
        <h3 class="hand-title text-2xl text-ink-900">邮箱</h3>
        <button class="group flex items-center gap-2 rounded-lg bg-blush-50 px-4 py-2 text-sm text-ink-700 transition hover:bg-blush-100" @click="copyEmail">
          <span>{{ profile.contact.email }}</span>
          <span class="text-xs font-semibold text-blush-500">{{ copied ? '✓ 已复制' : '复制' }}</span>
        </button>
        <a :href="`mailto:${profile.contact.email}`" class="script-note text-lg text-cocoa-400 transition-colors hover:text-cocoa-500">
          打开邮件客户端 ↗
        </a>
      </div>

      <!-- GitHub -->
      <div class="paper-card flex flex-col items-center gap-3 p-8">
        <svg class="h-8 w-8 text-cocoa-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8 6l-5 6 5 6M16 6l5 6-5 6M13.5 4l-3 16" />
        </svg>
        <h3 class="hand-title text-2xl text-ink-900">GitHub</h3>
        <a
          :href="profile.contact.github"
          target="_blank"
          rel="noopener"
          class="rounded-lg bg-blush-50 px-4 py-2 text-sm text-blush-600 transition hover:bg-blush-100"
        >
          breakafantasy ↗
        </a>
        <p class="text-xs text-ink-600">命题验证台源码在这里</p>
      </div>

      <!-- 简历下载 -->
      <div class="paper-card flex flex-col items-center gap-3 p-8">
        <svg class="h-8 w-8 text-blush-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
          <path d="M14 3v4h4M12 11v6m0 0l-2.5-2.5M12 17l2.5-2.5" />
        </svg>
        <h3 class="hand-title text-2xl text-ink-900">简历</h3>
        <a
          href="./resume.pdf"
          download="覃津爰-AI产品经理岗位-27届校招.pdf"
          class="rounded-lg bg-blush-50 px-4 py-2 text-sm text-blush-600 transition hover:bg-blush-100"
        >
          下载 PDF ↓
        </a>
        <p class="text-xs text-ink-600">一页版，随时更新</p>
      </div>
    </div>

    <!-- 微信二维码（贴纸样式） -->
    <div v-if="profile.contact.wechatImage" v-reveal="100" class="mt-12 flex flex-col items-center gap-4">
      <p class="script-note text-xl text-cocoa-400">也欢迎加微信聊聊</p>
      <div class="polaroid w-48 -rotate-1 transition-transform duration-500 hover:rotate-0">
        <img :src="profile.contact.wechatImage" alt="微信二维码" loading="lazy" class="aspect-[3/4] w-full object-contain" />
      </div>
    </div>
  </section>
</template>
