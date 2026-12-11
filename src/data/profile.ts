export const PROFILE = {
  handle: 'yyydsz',
  githubUrl: 'https://github.com/yyydsz',
  email: 'dingshangzhao@gmail.com',
  identityShort: '软件工程大三学生，普通民办本科在读',
  identityDetail: '软件工程本科专业大三学生，就读于一所普通民办本科学校。',
  heroHeadline: '在 AI Agent 与软件逆向的交界处，构建可复用的工程工作流。',
  heroSubcopy:
    '我是 yyydsz，一名普通民办本科软件工程专业的大三学生。长期跟踪 AI 前沿技术，日常深度折腾多种 AI Agent 工具与自动化工作流；同时对软件逆向与安全分析抱有强烈好奇心，围绕 AI + MCP + Skill 完成过面向合法合规学习场景的逆向分析实践。目标很明确：用扎实的工程能力，在未来走向 AI 创业。',
  complianceNotice:
    '本站点所有关于软件逆向、安全分析及 AI + MCP + Skill 逆向实践的记录与演示，均严格限定于个人合法合规学习、自有测试样本与明确授权的安全研究环境，不涉及、不传播任何未授权破解或违法用途。',
} as const

export interface ResearchTrack {
  id: string
  title: string
  subtitle: string
  summary: string
  focusPoints: string[]
  principles: string
  complianceBadge?: string
  diagramType: 'frontier' | 'agent' | 'reverse' | 'venture'
  image: string
  imageAlt: string
}

export const RESEARCH_TRACKS: ResearchTrack[] = [
  {
    id: 'ai-frontier',
    title: 'AI 前沿技术追踪',
    subtitle: '从模型能力边界到工程落地效率',
    summary:
      '持续跟进新一代推理模型、长上下文理解、多模态交互与代码智能体演进。比起追逐喧嚣的发布会词汇，我更关心模型能力变化如何真正改写个人开发者的工程上限。',
    focusPoints: [
      '跟踪推理模型与代码模型的真实工程表现，而不仅是榜单分数',
      '研究上下文工程（Context Engineering）与检索结构对输出稳定性的决定性作用',
      '将前沿论文与开源项目拆解为本地可复现的小型实验与笔记',
    ],
    principles: '先跑通最小闭环，再谈抽象判断。',
    diagramType: 'frontier',
    image: '/images/studio-optics.jpg',
    imageAlt: '精密光学仪器与棱镜的微距摄影，象征对 AI 前沿能力的清晰观测',
  },
  {
    id: 'agent-workflow',
    title: 'AI Agent 工具与工作流',
    subtitle: '把零散对话编排为可验证的自动执行链路',
    summary:
      '熟悉多种主流 AI Agent 工具、CLI 编程助手与工具编排范式。核心实践在于将复杂开发任务拆解为「规划 → 检索 → 工具执行 → 校验反馈」的可控流程，让 AI 成为高可靠性的协作引擎。',
    focusPoints: [
      '熟练组合多种 AI Coding Agent、终端工具链与本地自动化脚本',
      '通过 MCP（Model Context Protocol）统一外部工具能力与数据访问接口',
      '通过 Skill 规范沉淀领域经验、操作边界与校验清单，降低重复提示成本',
    ],
    principles: '确定性校验决定工作流上限，提示词只负责起点。',
    diagramType: 'agent',
    image: '/images/agent-architecture.jpg',
    imageAlt: '磨砂光学玻璃模块与深岩灰金属节点通过钴蓝光路互联，象征 AI Agent 工作流编排',
  },
  {
    id: 'reverse-security',
    title: '软件逆向与安全分析',
    subtitle: 'AI + MCP + Skill 辅助分析实践（合法合规学习）',
    summary:
      '出于对计算机底层机制与系统安全的好奇，持续学习二进制分析、运行时行为理解与协议结构梳理，并完成过结合 AI + MCP + Skill 的逆向分析工作流实践，探索大模型如何在人工监督下辅助阅读与归纳复杂逻辑。',
    focusPoints: [
      '利用 MCP 将静态反编译视图、符号信息与结构化摘要桥接给 Agent 上下文',
      '通过定制 Skill 约束分析步骤：先定边界、再读控制流、最后输出可复核假设',
      '坚持以防御视角与系统理解为核心，仅在自有程序与授权实验样本中开展学习',
    ],
    principles: '看清系统如何运转，始终守住合法与授权的底线。',
    complianceBadge: '严格限定合法合规学习与授权研究',
    diagramType: 'reverse',
    image: '/images/reverse-lab.jpg',
    imageAlt: '光学放大镜下带有琥珀与钴蓝微光的蚀刻晶圆结构，象征合法合规的软件底层逆向学习',
  },
  {
    id: 'ai-venture',
    title: '面向未来的 AI 创业思考',
    subtitle: '以小团队高杠杆工程，打磨真实场景产品',
    summary:
      '身处普通民办本科，我不寄希望于学历光环，而是把大学后半程当作高密度工程积累期。我希望未来通过 AI 创业，把在 Agent 工具链与底层系统分析中打磨出的能力，转化为真正解决垂直痛点的产品。',
    focusPoints: [
      '观察真实工作流里的摩擦点，优先做「高频、刚需、可闭环」的小切口工具',
      '把 AI 视作产品底层引擎而非噱头，关注延迟、稳定性、成本与交付体验',
      '持续通过公开写作、开源实践与真实项目，建立面向未来的产品判断力',
    ],
    principles: '先成为能独立交付完整系统的人，再谈创业放大杠杆。',
    diagramType: 'venture',
    image: '/images/venture-pavilion.jpg',
    imageAlt: '清朗晨光与几何清水混凝土建筑空间中的透明棱柱，象征面向未来的 AI 创业愿景',
  },
]

export interface CoordinateItem {
  label: string
  value: string
  note: string
}

export const PERSONAL_COORDINATES: CoordinateItem[] = [
  {
    label: '当前身份',
    value: '软件工程专业（本科大三）',
    note: '就读于一所普通民办本科学校，坚持以工程产出而非标签定义自己',
  },
  {
    label: '核心技术主线',
    value: 'AI 前沿、Agent 工作流、逆向与安全',
    note: '用 AI Agent 提升系统理解与开发杠杆，兼顾底层原理与工程落地',
  },
  {
    label: '代表性学习实践',
    value: 'AI + MCP + Skill 逆向分析实践',
    note: '仅限合法合规学习环境，探索工具协议桥接与技能规范化编排',
  },
  {
    label: '长期愿景',
    value: '未来通过 AI 创业',
    note: '面向真实场景构建高可靠、高辨识度的 AI 原生软件产品',
  },
]
