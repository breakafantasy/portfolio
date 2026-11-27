import type { Project } from '../types'

/**
 * AI 项目作品集（核心区）
 * 每个项目讲完整故事：问题 → 判断 → 取舍 → 结果
 * big = true 为大项目卡片（全宽，左图右文），false 为紧凑卡片
 */
export const projects: Project[] = [
  {
    id: 'thesis-lab',
    name: '命题验证台 Thesis Lab',
    tagline: '把一句投资命题拆成可验证的子问题、证据链和可追溯的结论',
    big: true,
    story: {
      problem:
        '研究员有定性判断（「利润好转主要靠主营业务」），但从「我觉得」到「经得起查」还差两小时枯燥的核对；市面上的工具大多给观点、给评级、给推荐，很少告诉你这句话背后站着哪几个数、出自哪份公告。',
      decisions: [
        'AI 不产生任何数值——所有数字只存在于数据载荷，AI 写出的载荷外数字被代码扫描替换成「见载荷」，不靠提示词自律',
        '「无法验证」也是一种结论——证据缺失或异常超 1/3，强制降为「无法判断」，绝不补全猜测',
        '口径先于结论——先澄清归母/扣非、对比基准等会改变结论的歧义，再拆解验证',
        '结论要能被推翻——每条结论配反转条件和可直接执行的监测查询',
      ],
      result: [
        '演示命题跑出 6 个可验证子问题、10 条证据链、3 条结论反转条件',
        '18 个自动化用例全部通过，覆盖主链路、接口异常、合规边界、可追溯',
        '已上线：阿里云香港 ECS（国内直连）+ Vercel 备用，源码开源',
        '完整交付：150 秒演示视频、测试说明、AI 使用与验证记录',
      ],
    },
    role: ['产品定义与需求拆解', '全栈实现与两家数据源接入', '四角色 AI 边界设计与结构校验', '测试、部署与文档'],
    tech: ['Next.js 15', 'TypeScript', 'DeepSeek', '扶摇 / iFinD MCP', 'Vitest'],
    images: [
      './projects/thesis-lab/01.webp',
      './projects/thesis-lab/02.webp',
      './projects/thesis-lab/03.webp',
      './projects/thesis-lab/04.webp',
      './projects/thesis-lab/05.webp',
      './projects/thesis-lab/06.webp',
      './projects/thesis-lab/07.webp',
      './projects/thesis-lab/08.webp',
      './projects/thesis-lab/09.webp',
      './projects/thesis-lab/10.webp',
      './projects/thesis-lab/11.webp',
      './projects/thesis-lab/12.webp',
      './projects/thesis-lab/13.webp',
      './projects/thesis-lab/14.webp',
      './projects/thesis-lab/15.webp',
      './projects/thesis-lab/16.webp',
    ],
    bvid: 'BV1hi1sz9EmK',
    links: [
      { label: '在线体验', url: 'http://47.242.9.160' },
      { label: 'GitHub 源码', url: 'https://github.com/breakafantasy/thesis-lab' },
    ],
  },
  {
    id: 'calendar-plugin',
    name: '校招测评日历同步插件',
    tagline: '182 封校招邮件里只有 15 封（8.2%）需要动手——让 AI 替我盯住它们',
    big: true,
    story: {
      problem:
        '秋招测评邮件散落在各家招聘系统里，模板不同、截止时间的写法也不同（「3 个工作日内」「5 天内有效」）。漏看一封 = 错失一场笔试，同届就有同学因此错过快手的笔试。',
      decisions: [
        'AI 只做初筛、人做终审——链接和截止时间齐全的自动进日历，缺项的进「待确认」，误判代价从「漏掉笔试」降到「多点一次确认」',
        '入口放邮箱、出口放已有日历——不做独立 App，提醒发生在本来就会看的地方',
        '监控放后台、展示放插件——浏览器关了也能扫，深夜邮件不漏',
        '判定标准从「是否相关」改成「是否要动手」——误报从 55% 收敛到 8.2%',
      ],
      result: [
        '15 场测评日程全部完成，0 漏测；累计扫描 461 次',
        '解析准确率 95%+，单封 1-2 秒，调用成本较初版下降约 80%',
        '飞书 + 小米日历三端同步，电脑关机手机照常提醒',
        '日历同步三次换路（微软 Graph → iCalendar → 飞书云中转），最终跑通',
      ],
    },
    role: ['需求发现与产品定义', '技术选型与全流程开发', '5 轮基于真实使用的迭代', '长期运行稳定性治理'],
    tech: ['Manifest V3', 'Node.js', 'IMAP', 'DeepSeek', '飞书开放平台', 'CalDAV'],
    images: [
      './projects/calendar-plugin/01.webp',
      './projects/calendar-plugin/02.webp',
      './projects/calendar-plugin/03.webp',
      './projects/calendar-plugin/04.webp',
      './projects/calendar-plugin/05.webp',
      './projects/calendar-plugin/06.webp',
    ],
    bvid: 'BV19a1sz4End',
    links: [{ label: '讲解视频', url: 'https://www.bilibili.com/video/BV19a1sz4End' }],
  },
  {
    id: 'job-board',
    name: '秋招投递看板',
    tagline: '把投出去的每一个岗位，做成一张能看清「现在卡在哪一步」的进度看板',
    big: false,
    story: {
      problem:
        '40 多个岗位投出去后，几周就分不清哪家进了初筛、哪家做过测评、哪家已经默拒；失败原因糊成一团，复盘得不出结论。',
      decisions: [
        '用状态机而不是备注栏：6 种进度状态 + 11 种失败节点，不允许自由填写，统计才有意义',
        '统计卡即筛选器：顶部 8 张卡每张都能点击过滤列表',
        '公司名去后缀归并、城市名归一，「阿里巴巴集团」和「阿里」算一家',
        '挂掉必须记节点——从「22 条挂在初筛」反推出「简历需要重写」的决策',
      ],
      result: [
        '自用管理 40 条投递、33 家公司，6 状态 × 11 失败节点漏斗模型',
        '四层筛选 + 按周分组 + 智能识别粘贴录入，支持 CSV/TXT/JSON 导出',
        'React + NestJS + PostgreSQL，前后端类型同源，5 个端到端用例',
      ],
    },
    role: ['产品设计与状态机建模', '全栈开发（React + NestJS + PostgreSQL）'],
    tech: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'shadcn/ui'],
    images: ['./projects/job-board/01.webp', './projects/job-board/02.webp'],
    links: [],
  },
  {
    id: 'auto-apply-plugin',
    name: '简历快捷填充插件',
    tagline: '把「每投一家公司重填 30 多个字段」变成「点一下按钮，改两个再提交」',
    big: false,
    story: {
      problem:
        '每家招聘系统都要重填 30 多个字段，一天投五家就是 150 次输入；身份类信息不允许错，手动填写错误率随输入次数上升。',
      decisions: [
        '机器负责搬运，人负责确认——一键填充前先弹「确认填充内容」，列出每个字段将填入什么',
        '默认只填空白，绝不静默覆盖——「人对已有内容有心理所有权」',
        '隐私是硬约束：纯本地存储、零网络请求、只申请 3 项权限，身份证号一旦上云风险就变成「一定存在别人机器上」',
        '学不会的网站让它自己记住：手动指定字段映射，按域名存下来下次优先用',
      ],
      result: [
        '覆盖 33 个平铺字段 + 4 类多条经历，三档冲突策略、多模板、黑白名单',
        '攻克非标表单：框架标签识别、假日期组件、框架状态重置、多段经历 keyIndex 对齐',
        'jsdom 高仿真 25/25 通过 + 项目回归 41/41 通过',
      ],
    },
    role: ['产品原则定义（安全边界 + 确认优先）', '独立开发（Manifest V3，Edge 扩展）'],
    tech: ['Manifest V3', 'JavaScript', 'Edge Extension'],
    images: [
      './projects/auto-apply-plugin/01.webp',
      './projects/auto-apply-plugin/02.webp',
      './projects/auto-apply-plugin/03.webp',
    ],
    links: [],
  },
]
