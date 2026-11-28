import type { InterestItem } from '../types'

/**
 * 个人特点：塔罗抽卡
 * 给面试官抽一张牌——每个牌面配一句"送给今天的你"的解读
 */

export interface TarotCard {
  id: string
  /** 牌名 */
  name: string
  /** 英文名 */
  nameEn: string
  /** 牌面符号（组件内 SVG 绘制） */
  symbol: 'star' | 'moon' | 'sun' | 'infinity' | 'heart' | 'mountain' | 'world' | 'spark'
  /** 关键词 */
  keywords: string[]
  /** 给抽到的人的一句解读 */
  meaning: string
  /** 符号主色（柔和色系） */
  color: string
}

export const tarotCards: TarotCard[] = [
  {
    id: 'fool',
    name: '愚者',
    nameEn: 'The Fool',
    symbol: 'mountain',
    keywords: ['出发', '好奇心', '不怕试错'],
    meaning: '新的开始往往看起来像一场冒险。你此刻的"不确定"，正是手里最好的行李。',
    color: '#d47e97',
  },
  {
    id: 'magician',
    name: '魔术师',
    nameEn: 'The Magician',
    symbol: 'infinity',
    keywords: ['行动力', '资源整合', '心想事成'],
    meaning: '你手上的工具已经够用了。别等万事俱备——先动起来，资源会自己靠过来。',
    color: '#a98562',
  },
  {
    id: 'star',
    name: '星星',
    nameEn: 'The Star',
    symbol: 'star',
    keywords: ['希望', '灵感', '治愈'],
    meaning: '最暗的夜里才有最亮的星。你坚持做的事，正在看不见的地方发芽。',
    color: '#d47e97',
  },
  {
    id: 'moon',
    name: '月亮',
    nameEn: 'The Moon',
    symbol: 'moon',
    keywords: ['直觉', '潜意识', '迷雾'],
    meaning: '看不清路的时候，相信你的直觉走一小步。答案不在远处，在你的第一反应里。',
    color: '#8a6a4a',
  },
  {
    id: 'sun',
    name: '太阳',
    nameEn: 'The Sun',
    symbol: 'sun',
    keywords: ['成功', '活力', '被看见'],
    meaning: '你的努力值得被大声说出来。今天适合展示自己，别把光芒藏起来。',
    color: '#c4a05a',
  },
  {
    id: 'strength',
    name: '力量',
    nameEn: 'Strength',
    symbol: 'heart',
    keywords: ['勇气', '耐心', '温柔的力量'],
    meaning: '真正的强大不是没有害怕，而是带着害怕依然选择温柔地坚持。',
    color: '#d47e97',
  },
  {
    id: 'world',
    name: '世界',
    nameEn: 'The World',
    symbol: 'world',
    keywords: ['完成', '圆满', '新的循环'],
    meaning: '一段旅程即将闭环。回头看看你走了多远——你比自己以为的更接近终点。',
    color: '#a98562',
  },
  {
    id: 'spark',
    name: '命运之轮',
    nameEn: 'Wheel of Fortune',
    symbol: 'spark',
    keywords: ['转机', '时机', '变化'],
    meaning: '轮子在转，机会也在转。保持在场，属于你的那一格正在靠近。',
    color: '#c4a05a',
  },
]

/** 兼容旧类型（兴趣列表形式） */
export const interests: InterestItem[] = [
  { id: 'tarot', name: '塔罗牌', description: '喜欢用牌面给自己和身边人一点温柔的提醒', emoji: '🔮' },
]
