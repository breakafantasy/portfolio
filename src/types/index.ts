/** 全站数据结构的类型定义 */

/** 个人信息 */
export interface Profile {
  name: string
  /** 一句话定位（首屏大标题下方） */
  tagline: string
  /** 标签（3-4 个） */
  tags: string[]
  /** 教育背景一行 */
  education: string
  /** 关于我：叙事式自我介绍 */
  intro: string[]
  /** 联系方式 */
  contact: {
    email: string
    github: string
    wechatImage?: string
  }
}

/** 实习/经历时间轴条目（叙事式：每段补齐了什么能力） */
export interface ExperienceItem {
  id: string
  period: string
  company: string
  role: string
  /** 一句话成果（默认展示，点击展开细节） */
  oneLiner: string
  /** 叙事标题：这段经历的意义 */
  storyTitle: string
  /** 展开后细节：做了什么 → 结果数据 */
  details: string[]
  /** 这段经历补齐了什么能力 */
  gained: string
  tech?: string[]
}

/** 项目 */
export interface Project {
  id: string
  name: string
  /** 一句话价值：解决了谁的什么问题 */
  tagline: string
  /** 是否大项目（决定卡片大小） */
  big: boolean
  /** 完整故事：问题 → 判断 → 取舍 → 结果 */
  story: {
    problem: string
    decisions: string[]
    result: string[]
  }
  /** 我的角色 */
  role: string[]
  /** 技术标签（小字弱化） */
  tech: string[]
  /** 截图（可多张，横向轮播） */
  images: string[]
  /** 视频 BV 号（可选，项目页内嵌 B 站视频） */
  bvid?: string
  /** 外链 */
  links: { label: string; url: string }[]
}

/** Skill */
export interface SkillItem {
  id: string
  name: string
  /** 解决什么问题 */
  solves: string
  /** 使用场景 */
  scenario: string
  /** 设计思路（产品视角） */
  designNote: string
  /** Markdown 片段预览（前若干行） */
  snippet: string
}

/** B 站视频 */
export interface VideoItem {
  id: string
  title: string
  bvid: string
  /** 所属项目 */
  projectId: string
}

/** 个人特点（兴趣小工具） */
export interface InterestItem {
  id: string
  name: string
  description: string
  emoji: string
}
