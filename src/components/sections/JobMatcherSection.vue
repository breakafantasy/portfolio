<script setup lang="ts">
import { ref, computed } from 'vue'
import SectionTitle from '../ui/SectionTitle.vue'

/**
 * AI 岗位匹配器（纯前端）
 * 面试官粘贴 JD → 关键词加权匹配 → 匹配度 + 分维度对位
 * 诚实说明：这是关键词匹配，不是 AI 语义判断
 */

interface MatchDimension {
  key: string
  name: string
  weight: number
  keywords: string[]
  evidence: string
}

// 匹配维度与关键词库（全部来自真实背景）
const DIMENSIONS: MatchDimension[] = [
  {
    key: 'ai',
    name: 'AI 产品能力',
    weight: 0.3,
    keywords: ['ai', '人工智能', '大模型', 'llm', 'prompt', '提示词', 'agent', '智能体', 'ai产品', 'aigc', 'chatgpt', 'deepseek', 'dify', '工作流', 'rag', '多模态', '机器学习', '算法'],
    evidence: '两个独立 AI 产品 0-1（测评日历插件、命题验证台）+ 携宁 AI 产品实习（Dify 工作流、Prompt 迭代，准确率 60%→90%）',
  },
  {
    key: 'pm',
    name: '产品基本功',
    weight: 0.2,
    keywords: ['prd', '需求分析', '需求拆解', '产品设计', '原型', 'figma', 'axure', '竞品分析', '用户调研', '产品规划', '产品迭代', '版本管理', '埋点', 'ab测试', 'ab实验', 'sop', '流程优化', '产品文档', '评审'],
    evidence: '三段实习覆盖需求发现→方案→PRD→跨团队推动全流程；B 站 46 项问题闭环、6 大配置模块验收',
  },
  {
    key: 'data',
    name: '数据分析',
    weight: 0.15,
    keywords: ['数据分析', '数据驱动', 'sql', 'excel', 'python', '指标', '看板', '报表', '漏斗', '转化率', '留存', '用户行为', '数据洞察', '统计', '可视化'],
    evidence: 'MCN 实习用数据定位问题（CVR +27%）；自建 KOL 看板与投递看板（40 条记录漏斗分析）；SQL/Python 数据查询',
  },
  {
    key: 'industry',
    name: '行业经验',
    weight: 0.15,
    keywords: ['金融', '投资', '证券', '财经', 'saas', 'b端', 'to b', 'tob', '内容', '视频', '直播', '电商', '社区', '创作者', '活动', 'mcn', '教育'],
    evidence: '金融 SaaS（携宁）+ 内容社区（B 站）+ 电商（仙梓）三行业横跨；命题验证台本身是金融科技产品',
  },
  {
    key: 'user',
    name: '用户研究',
    weight: 0.1,
    keywords: ['用户研究', '用户访谈', '用户画像', '调研', '问卷', '可用性', '用户体验', 'ux', '用户痛点', '用户需求', '反馈'],
    evidence: '测评日历插件从 182 封邮件的真实痛点出发；电商实习基于用户评价反推卖点问题',
  },
  {
    key: 'dev',
    name: '技术理解',
    weight: 0.1,
    keywords: ['技术', '开发', '代码', 'api', '前后端', '理解技术', '工程', 'react', 'vue', 'node', '数据库', '架构', '测试', '交付'],
    evidence: '独立开发两个产品（Next.js 全栈、浏览器插件、NestJS+PostgreSQL 看板），能和技术团队同频沟通',
  },
]

const jd = ref('')
const result = ref<{ total: number; dims: { dim: MatchDimension; score: number; hits: string[] }[] } | null>(null)
const matched = ref(false)

const totalScore = computed(() => result.value?.total ?? 0)

function analyze() {
  const text = jd.value.toLowerCase()
  if (!text.trim()) return
  const dims = DIMENSIONS.map((dim) => {
    const hits = dim.keywords.filter((k) => text.includes(k.toLowerCase()))
    // 命中率 + 覆盖率共同决定维度分
    const hitRate = hits.length / dim.keywords.length
    const coverage = Math.min(1, hits.length / 4) // 命中 4 个以上词即视为该维度有实质覆盖
    const score = Math.round(Math.min(hitRate * 0.4 + coverage * 0.6, 1) * 100)
    return { dim, score, hits }
  })
  const total = Math.round(dims.reduce((sum, d) => sum + d.score * d.dim.weight, 0))
  result.value = { total, dims }
  matched.value = true
}

function scoreColor(score: number) {
  if (score >= 70) return 'bg-blush-400'
  if (score >= 40) return 'bg-cocoa-300'
  return 'bg-paper-300'
}
</script>

<template>
  <section id="job-matcher" class="mx-auto max-w-4xl px-5 py-16">
    <SectionTitle title="试试岗位匹配" />
    <p v-reveal class="mx-auto mb-10 max-w-2xl text-center leading-relaxed text-ink-600">
      如果你手上正好有一份 AI 产品岗的 JD，粘进来算算匹配度。<br class="hidden md:block" />
      <span class="text-xs text-ink-400">（关键词加权匹配，非 AI 语义判断——但很好玩）</span>
    </p>

    <div v-reveal class="paper-card p-6 md:p-8">
      <!-- 输入区 -->
      <label for="jd-input" class="hand-title text-xl text-ink-900">粘贴岗位 JD</label>
      <textarea
        id="jd-input"
        v-model="jd"
        rows="6"
        placeholder="例如：负责 AI 产品的需求分析与产品设计，设计 Prompt 与 Agent 工作流，基于数据驱动产品迭代，熟悉大模型应用场景……"
        class="mt-3 w-full rounded-xl border border-paper-300 bg-paper-50 p-4 text-sm leading-relaxed text-ink-900 placeholder:text-ink-400 focus:border-blush-300 focus:outline-none"
      ></textarea>
      <div class="mt-4 flex flex-wrap items-center gap-4">
        <button class="btn-ink" @click="analyze">算算匹配度</button>
        <button v-if="matched" class="btn-ink btn-ink--plain" @click="jd = ''; result = null; matched = false">清空</button>
      </div>

      <!-- 结果 -->
      <div v-if="result" class="mt-8 border-t-2 border-dashed border-paper-300 pt-6">
        <div class="flex items-end gap-4">
          <p class="hand-title text-6xl leading-none" :class="totalScore >= 60 ? 'text-blush-500' : 'text-cocoa-500'">{{ totalScore }}<span class="text-2xl">%</span></p>
          <p class="pb-1 text-sm leading-relaxed text-ink-600">
            综合匹配度
            <span v-if="totalScore >= 70">——很适合聊一聊</span>
            <span v-else-if="totalScore >= 50">——有可聊的空间</span>
            <span v-else>——这份 JD 和我经历的重合度有限，但换个角度也许有故事</span>
          </p>
        </div>

        <!-- 分维度条形图 -->
        <div class="mt-6 space-y-3">
          <div v-for="d in result.dims" :key="d.dim.key">
            <div class="flex items-baseline justify-between text-sm">
              <span class="font-medium text-ink-700">{{ d.dim.name }}<span class="ml-2 text-xs text-ink-400">权重 {{ Math.round(d.dim.weight * 100) }}%</span></span>
              <span class="text-ink-600">{{ d.score }}%</span>
            </div>
            <div class="mt-1 h-2.5 overflow-hidden rounded-full bg-paper-200">
              <div class="h-full rounded-full transition-all duration-700" :class="scoreColor(d.score)" :style="{ width: d.score + '%' }"></div>
            </div>
            <p class="mt-1 text-xs leading-relaxed text-ink-600">
              <span v-if="d.hits.length">JD 命中：{{ d.hits.slice(0, 5).join('、') }}{{ d.hits.length > 5 ? ' 等' : '' }}<br /></span>
              <span class="text-ink-400">我的对应：{{ d.dim.evidence }}</span>
            </p>
          </div>
        </div>

        <p class="mt-6 rounded-xl bg-blush-50 px-4 py-3 text-xs leading-relaxed text-ink-600">
          说明：以上是关键词规则匹配，用来快速定位「JD 在问什么、我有什么」。真正的匹配需要一场对话——欢迎用右下角的方式联系我。
        </p>
      </div>
    </div>
  </section>
</template>
