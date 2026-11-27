import type { VideoItem } from '../types'

/**
 * B 站讲解视频
 * 封面由本地 public/videos/ 提供（点击后才加载 iframe，省流量）
 */
export const videos: VideoItem[] = [
  {
    id: 'thesis-lab',
    title: '命题验证台 · 150 秒看懂一条命题如何被验证',
    bvid: 'BV1hi1sz9EmK',
    projectId: 'thesis-lab',
  },
  {
    id: 'calendar-plugin',
    title: '校招测评日历插件 · 让 AI 替我盯住 182 封校招邮件',
    bvid: 'BV19a1sz4End',
    projectId: 'calendar-plugin',
  },
]
