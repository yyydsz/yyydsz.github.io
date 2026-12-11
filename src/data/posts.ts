export type PostCategory = '全部' | '逆向与安全' | 'Agent 工作流' | 'AI 创业思考' | '工程与成长'

export interface PostBlock {
  type: 'heading' | 'paragraph' | 'quote' | 'code' | 'compliance' | 'list'
  content?: string
  items?: string[]
  lang?: string
  title?: string
}

export interface BlogPost {
  slug: string
  category: Exclude<PostCategory, '全部'>
  title: string
  excerpt: string
  readingTime: string
  seriesTag: string
  coverImage: string
  coverAlt: string
  hasComplianceTag?: boolean
  blocks: PostBlock[]
}

export const POST_CATEGORIES: PostCategory[] = [
  '全部',
  '逆向与安全',
  'Agent 工作流',
  'AI 创业思考',
  '工程与成长',
]

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ai-mcp-skill-re-workflow',
    category: '逆向与安全',
    title: '用 AI + MCP + Skill 重构软件逆向分析工作流（合法合规学习手记）',
    excerpt:
      '复盘我在授权学习环境中如何通过 MCP 桥接本地分析工具，并用 Skill 约束模型分析步骤，把零散问答升级为可复核的逆向研究工作流。',
    readingTime: '6 分钟阅读',
    seriesTag: '工作流实践',
    coverImage: '/images/reverse-lab.jpg',
    coverAlt: '光学放大镜下的微电路结构，呼应 AI + MCP + Skill 合法合规逆向分析实践',
    hasComplianceTag: true,
    blocks: [
      {
        type: 'compliance',
        content:
          '合规声明：本文记录的 AI + MCP + Skill 逆向分析实践，完全基于个人自有编译样本、公开教学题与合法授权的安全研究学习环境。探索的核心目的是理解软件底层机制与提升安全分析效率，坚决反对任何未授权逆向、破解或违法用途。',
      },
      {
        type: 'paragraph',
        content:
          '刚开始接触软件逆向与安全分析时，我很快遇到了一个非常真实的瓶颈：即使把一段反编译伪代码复制到聊天框里让大模型解释，模型也常常「只见树木不见森林」。它看不到上下游的交叉引用，不知道全局结构体的布局，更容易在上下文缺失时顺理成章地编造出一段听起来很像那么回事、实则完全错误的控制流解释。',
      },
      {
        type: 'heading',
        content: '为什么单纯的「复制伪代码给大模型」不够用',
      },
      {
        type: 'paragraph',
        content:
          '软件逆向本质上是一个不断提出假设、查证线索、再修正假设的图探索过程。人类分析者在工具里会高频执行几类动作：查符号表、看交叉引用（Xrefs）、追踪常量字符串落点、恢复结构体偏移、比对状态机分支。如果每次都要靠人手工把十几处代码片段复制粘贴给模型，沟通开销很快就会超过分析本身。',
      },
      {
        type: 'heading',
        content: 'MCP 解决的是「手和眼」，Skill 解决的是「方法和边界」',
      },
      {
        type: 'paragraph',
        content:
          '在深入使用多种 AI Agent 工具后，我尝试把 MCP（Model Context Protocol）和 Skill 这两层能力组合起来，搭了一套面向合法学习样本的辅助分析链路。两者的分工非常清晰：',
      },
      {
        type: 'list',
        items: [
          'MCP 负责受控接入：将本地静态分析会话中的只读查询能力（如函数列表、调用图切片、指定函数的伪代码与字符串引用）封装成粒度很小的标准 Tool，让 Agent 按需拉取，而不是一口气塞满上下文。',
          'Skill 负责固化分析规程：把我在学习中总结出的步骤和约束写成规范文件——先确认样本授权边界，再识别入口与主数据流，每得出一条推断都必须给出可回溯的函数名或偏移证据，禁止无依据猜测。',
          '人工负责最终复核：Agent 输出的是带证据锚点的结构化草稿，真正决定结论成立的依然是本地调试器与人工逐行核验。',
        ],
      },
      {
        type: 'code',
        lang: 'yaml',
        title: 'Skill 约束片段示意（合法合规学习版）',
        content: `name: lawful-re-study-assistant
guardrails:
  scope: "仅限自有测试程序、教学题与明确授权研究环境"
  read_only_tools: true
  require_symbol_evidence: true
workflow:
  - step: "1. 边界核验与二进制基础信息摘要"
  - step: "2. 定位入口函数与关键数据结构定义"
  - step: "3. 沿调用图逐层归纳状态机与错误处理分支"
  - step: "4. 标注存疑假设清单，交由人工复核"`,
      },
      {
        type: 'heading',
        content: '实践下来最关键的三点收获',
      },
      {
        type: 'paragraph',
        content:
          '第一，工具返回的数据越结构化、噪音越少，模型的推理质量跃升越明显。与其返回两千行原始反汇编，不如先返回精简的调用关系摘要，让模型决定下一步要放大哪一个函数。第二，给模型加上「允许说不知道、必须标注置信度」的 Skill 规则后，幻觉率大幅下降。第三，AI 并没有替代对计算机体系结构、编译原理与操作系统的学习——相反，你底层功底越扎实，越能一眼看出 Agent 哪里推理偏了，也越懂得设计出好用的 MCP 工具接口。',
      },
      {
        type: 'quote',
        content:
          '好的 AI + MCP + Skill 实践不是让模型替你一键出答案，而是把分析者的好奇心和严谨方法，编码成一条可重复、可审查的工程管线。',
      },
    ],
  },
  {
    slug: 'agent-workflow-engineering',
    category: 'Agent 工作流',
    title: '从「聊天窗口」到「可控工作流」：我日常使用的 AI Agent 协作范式',
    excerpt:
      '熟悉多种 AI Agent 工具之后，我越来越确信：拉开工程效率差距的不是谁会背更多提示词技巧，而是上下文组织与确定性验证闭环。',
    readingTime: '5 分钟阅读',
    seriesTag: '工程方法',
    coverImage: '/images/agent-architecture.jpg',
    coverAlt: '模块化光路架构视觉，呼应可控 AI Agent 工作流编排',
    blocks: [
      {
        type: 'paragraph',
        content:
          '过去一年，我几乎把市面上主流的终端 Coding Agent、IDE 助手以及自定义 MCP 工具流都深度轮换体验了一遍。刚开始很容易陷入「工具收集癖」，总想找到一个全自动、无所不能的银弹；用久了才明白，决定协作体验上限的往往不是某一个玄学提示词，而是你如何把任务拆进一条清晰可控的工程管线。',
      },
      {
        type: 'heading',
        content: '把「探索」和「修改」明确分开',
      },
      {
        type: 'paragraph',
        content:
          '很多时候 Agent 写坏代码，是因为它在还没读懂全局约定之前就急着动笔。我现在的固定习惯是先跑一轮只读探索：让 Agent 梳理目录结构、关键接口契约、状态流向与边界条件，达成一份简短的实现计划后，再进入编码修改阶段。哪怕只多花两分钟对齐设计，也能省掉后面半小时反复返工的精力。',
      },
      {
        type: 'heading',
        content: '用确定性反馈闭环约束概率型模型',
      },
      {
        type: 'paragraph',
        content:
          '大语言模型本质上是概率生成的，而软件工程交付需要确定性。所以在我搭建个人 Agent 工作流时，一定会把硬性校验门禁接进闭环：',
      },
      {
        type: 'list',
        items: [
          '静态类型与编译检查（TypeScript / Go / Rust 编译器是最诚实的审稿人）',
          '最小粒度可复现验证（单测、接口回放、构建产物检查与页面实测）',
          '清晰的可逆检查点（每完成一个独立子目标就检查 Diff，避免巨型一次性改动）',
        ],
      },
      {
        type: 'code',
        lang: 'text',
        title: '日常高可靠 Agent 协作节拍',
        content: `01. 明确目标与不做清单 (Scope & Non-goals)
02. 只读上下文定位 (Locate symbols, read real contracts)
03. 最小增量实现 (Small, coherent edits)
04. 自动化门禁验证 (Typecheck -> Build -> Runtime check)
05. 人工审查 Diff 并沉淀复用 Skill`,
      },
      {
        type: 'paragraph',
        content:
          '当你把重复踩过的坑、项目约定的规范、常见排错路径都沉淀成轻量的 Skill 文档，再加上几个顺手的 MCP 工具后，Agent 就不再是一次性聊天机器人，而是真正能随你一起进化的个人工程操作系统。',
      },
    ],
  },
  {
    slug: 'ordinary-undergrad-ai-leverage',
    category: '工程与成长',
    title: '普通民办本科大三的工程突围：如何用 AI 拉平信息差与执行杠杆',
    excerpt:
      '身处一所普通民办本科学校，我没有名校光环，也不想把精力浪费在焦虑里。写下大三这一年我如何借 AI 工具与硬核技术栈建立自己的护城河。',
    readingTime: '4 分钟阅读',
    seriesTag: '个人随笔',
    coverImage: '/images/studio-optics.jpg',
    coverAlt: '光学仪器与棱镜在瓷白石面上的光影折射，呼应工程视野与个人突围',
    blocks: [
      {
        type: 'paragraph',
        content:
          '我是软件工程专业的大三学生，就读于一所普通民办本科学校。在互联网行业里，这并不是一个自带光环的起点。身边很多同学会因此陷入两种极端：要么彻底躺平，觉得反正简历过不了筛选；要么盲目刷题背八股，却从未亲手把一个真实可用的软件系统从零推到公网上。',
      },
      {
        type: 'heading',
        content: '出身决定了起点，但工具时代改写了单兵上限',
      },
      {
        type: 'paragraph',
        content:
          '我非常庆幸自己恰好在 AI 浪潮全面席卷软件工程的节点读大学。以前，一个普通学校的本科生想要同时啃透前端交互、后端架构、协议分析与工程部署，往往会卡在漫长的环境试错和信息孤岛里。但今天，只要你具备足够强的好奇心、系统思维和动手密度，AI Agent 可以把你从大量机械样板中解放出来，让你把宝贵的时间投入到真正拉差距的地方：理解底层原理、打磨工程细节、交付真实作品。',
      },
      {
        type: 'heading',
        content: '我给自己定下的三条工程自律',
      },
      {
        type: 'list',
        items: [
          '不伪装、不浮夸：坦然面对自己的背景，把精力全部放在可被验证的代码、笔记与线上作品上。',
          '既抬头看前沿，也低头看底层：一边紧跟 AI Agent、MCP、Skill 这些最新范式，一边通过合规的软件逆向与安全学习补齐计算机底层直觉。',
          '保持公开交付的习惯：每学透一个方向，就尽量沉淀成清晰的文章、工具或开源实践，让成长留下可见的轨迹。',
        ],
      },
      {
        type: 'quote',
        content:
          '普通学校给不了现成的背书，但也因此少了很多路径依赖——既然没有现成的轨道，不如早点学会自己修路。',
      },
    ],
  },
  {
    slug: 'protocol-thinking-security',
    category: '逆向与安全',
    title: '软件逆向教给我的不是技巧，而是「透过抽象看本质」的系统观',
    excerpt:
      '从合法合规的二进制与协议学习中，我逐渐建立起一种不同于常规业务开发的视角：任何高层框架之下，都只是数据结构、状态机与边界条件。',
    readingTime: '5 分钟阅读',
    seriesTag: '安全与底层',
    coverImage: '/images/reverse-lab.jpg',
    coverAlt: '暗调晶圆微距结构，呼应透过抽象看本质的系统观',
    hasComplianceTag: true,
    blocks: [
      {
        type: 'compliance',
        content:
          '合规说明：本文讨论的软件逆向与安全分析方法，仅围绕个人学习编译原理、程序结构与防御性安全思维展开，所有练习均在合法合规的自建实验与授权环境中进行。',
      },
      {
        type: 'paragraph',
        content:
          '在学校的常规课程里，我们写程序大多是从上往下看：调用框架 API、渲染页面、读写数据库。而当我出于兴趣接触软件逆向与安全分析后，视野被彻底翻转了过来——你不得不从下往上看：源代码经过编译优化后变成了什么？内存布局和调用约定如何运作？网络请求与状态校验在边界条件下会发生什么？',
      },
      {
        type: 'heading',
        content: '逆向思维反哺正向工程与 AI 调试',
      },
      {
        type: 'paragraph',
        content:
          '很多人误以为学习逆向和安全分析只属于单一岗位，但对我而言，它最大的价值在于训练「证据驱动的排错能力」。面对一个行为异常的复杂系统时，你不会再凭感觉乱改配置，而是本能地去抓边界输入、看中间状态、验证调用链路、定位不变量在哪里被破坏。这种思维迁移到调试多步 AI Agent 工具流时同样极其管用。',
      },
      {
        type: 'heading',
        content: '敬畏边界，是技术人最基本的专业度',
      },
      {
        type: 'paragraph',
        content:
          '越是深入底层与安全领域，越能体会到「能力越大，边界越要清晰」。合法合规从来不是束缚学习的条框，而是让技术研究可以坦荡、长期走下去的前提。用安全视角审视自己写下的每一行代码，把漏洞扼杀在设计阶段，这本身就是软件工程师极有价值的素养。',
      },
    ],
  },
  {
    slug: 'ai-entrepreneurship-notes',
    category: 'AI 创业思考',
    title: '写给未来的自己：从 AI 工具重度使用者，走向 AI 创业者的几条判断',
    excerpt:
      '希望未来通过 AI 创业，不是一句热血口号。大三这一年，我开始用产品和工程双重视角，记录那些真正经得起推敲的 AI 创业判断。',
    readingTime: '5 分钟阅读',
    seriesTag: '创业笔记',
    coverImage: '/images/venture-pavilion.jpg',
    coverAlt: '极简晨光建筑空间与透明玻璃柱，呼应 AI 创业思考与独立产品愿景',
    blocks: [
      {
        type: 'paragraph',
        content:
          '我希望未来能够通过 AI 创业。之所以现在就开始认真记录这方面的思考，是因为我越来越清楚：从「很会用 AI 工具的开发者」到「能做出有人愿意买单的 AI 产品的创业者」，中间隔着一道巨大的鸿沟。这道鸿沟靠喊口号跨不过去，只能靠持续的观察、试错和交付去填平。',
      },
      {
        type: 'heading',
        content: '判断一：用户买单的是结果确定性，而不是模型参数量',
      },
      {
        type: 'paragraph',
        content:
          '开发者喜欢讨论模型基准测试、上下文窗口和架构创新，但真实用户只关心一件事：这个产品能不能稳定、低门槛、低心智负担地帮我把活干完。很多惊艳的 Demo 死在最后 10% 的边界情况里——而那 10% 恰恰要靠扎实的工程体系、异常处理、权限隔离与交互设计来兜底。',
      },
      {
        type: 'heading',
        content: '判断二：垂直工作流的深度整合，比通用聊天套壳更有生命力',
      },
      {
        type: 'paragraph',
        content:
          '大模型基座的通用能力会越来越强，薄薄一层套壳注定会被迅速吞并。真正适合小团队切入的机会，往往藏在「模型 + 垂直工具接口（MCP）+ 领域规范（Skill）+ 优雅交互界面」的深度耦合里。这也是为什么我现在把大量时间花在打磨 Agent 工作流和前端视觉体验上——技术深度与产品审美合在一起，才构成真正的产品辨识度。',
      },
      {
        type: 'heading',
        content: '判断三：大三当下最重要的事，是先炼成「能独立交付」的引擎',
      },
      {
        type: 'paragraph',
        content:
          '不急于一时去追风口，也不等待所谓的完美时机。把每一段代码写干净，把每一个想法做成可访问的线上产物，保持对 AI 前沿、底层系统与真实用户需求的敏锐度——当机会真正出现时，手上有武器、脑中有判断，才接得住。',
      },
    ],
  },
]
