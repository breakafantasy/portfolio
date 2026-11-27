<script setup lang="ts">
import { skills } from '../../data/skills'
import SectionTitle from '../ui/SectionTitle.vue'

/**
 * Skill 展示：AI 指令集作品
 * 便签条风格：解决什么问题 + 设计思路（产品视角）+ Markdown 片段预览
 */
const noteRotations = ['-rotate-1', 'rotate-1', '-rotate-[0.6deg]']
</script>

<template>
  <section id="skills" class="py-16">
    <div class="mx-auto max-w-6xl px-5">
      <SectionTitle title="我写的 AI Skill" />
      <p v-reveal class="mx-auto mb-12 max-w-2xl text-center leading-relaxed text-ink-600">
        用纯 Markdown 写可复用的 AI 指令集——重点是设计指令结构：让大模型在换平台、换场景时依然输出稳定、可复核的结果。
      </p>

      <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="(s, i) in skills"
          :key="s.id"
          v-reveal="i * 70"
          class="paper-card flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_14px_rgba(111,83,56,0.14),0_12px_36px_rgba(111,83,56,0.1)]"
          :class="noteRotations[i % 3]"
        >
          <h3 class="hand-title text-2xl leading-none text-ink-900">{{ s.name }}</h3>
          <p class="mt-3 text-sm font-semibold text-blush-500">{{ s.solves }}</p>
          <p class="mt-2 text-sm leading-relaxed text-ink-700">
            <span class="font-semibold text-ink-900">使用场景：</span>{{ s.scenario }}
          </p>
          <p class="note-strip mt-3 flex-1 px-4 py-3 text-xs leading-relaxed text-ink-700">
            <span class="hand-title mr-1 text-base text-cocoa-500">设计思路：</span>{{ s.designNote }}
          </p>
          <pre class="mt-4 max-h-56 overflow-auto rounded-lg bg-ink-900 p-4 text-[11px] leading-relaxed text-paper-100"><code>{{ s.snippet }}</code></pre>
        </article>
      </div>
    </div>
  </section>
</template>
