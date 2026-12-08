export interface WorkbenchNode {
  id: string
  label: string
  role: string
  x: number
  y: number
  protocol: string
  status: string
  summary: string
  payloadTitle: string
  payload: string
}

export interface WorkbenchMode {
  id: 'mcp-re' | 'agent-flow' | 'ai-venture'
  tabLabel: string
  badgeText: string
  isComplianceSensitive?: boolean
  caption: string
  nodes: WorkbenchNode[]
  edges: Array<{ from: string; to: string; label: string }>
}

export const WORKBENCH_MODES: WorkbenchMode[] = [
  {
    id: 'mcp-re',
    tabLabel: 'AI + MCP + Skill 逆向实践',
    badgeText: '合规学习沙箱',
    isComplianceSensitive: true,
    caption:
      '展示我在合法合规学习环境中实践的 AI 辅助逆向工作流架构：通过 MCP 连接本地分析工具，由 Skill 约束分析规范与授权边界。',
    nodes: [
      {
        id: 'planner',
        label: '分析 Agent',
        role: '假设生成与控制流归纳',
        x: 84,
        y: 94,
        protocol: 'Reasoning Loop',
        status: 'ACTIVE',
        summary:
          '接收学习目标后不直接盲猜，而是先加载合规边界 Skill，按函数调用图逐层发起小粒度查询，保持上下文干净可控。',
        payloadTitle: 'agent.plan_step()',
        payload: `{
  "mode": "authorized_study_sandbox",
  "objective": "梳理自研教学样本的状态机与序列化逻辑",
  "guardrail": "仅限本地授权样本，禁止生成绕过或攻击载荷",
  "next_action": "mcp://re-bridge/list_entry_symbols"
}`,
      },
      {
        id: 'mcp',
        label: 'MCP 协议桥接',
        role: '工具暴露与结构化上下文',
        x: 255,
        y: 52,
        protocol: 'JSON-RPC 2.0',
        status: 'BRIDGED',
        summary:
          '通过标准化 MCP Server 封装只读静态分析能力（符号表、交叉引用、伪代码片段），避免把整份反编译文本粗暴塞进对话窗口。',
        payloadTitle: 'mcp/tools/call → get_xrefs',
        payload: `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "inspect_function_xrefs",
    "arguments": {
      "sample_id": "lab_demo_elf_01",
      "symbol": "parse_packet_header",
      "read_only": true
    }
  }
}`,
      },
      {
        id: 'skill',
        label: 'Skill 规范层',
        role: '可复用方法论与合规护栏',
        x: 255,
        y: 138,
        protocol: 'SKILL.md Rules',
        status: 'ENFORCED',
        summary:
          '把逆向学习的固定套路沉淀为 Skill：强制先核验样本来源、按调用链记录证据、对未验证推断显式标记置信度，确保过程可复现。',
        payloadTitle: 'skills/safe-re-study/SKILL.md',
        payload: `---
name: safe-re-study
scope: 仅用于自有编译样本、公开教学题与授权安全研究
---
1. 任何分析前必须确认样本授权范围与只读分析模式
2. 先梳理入口函数与数据结构，再归纳控制流分支
3. 每条结论必须附带具体地址/符号证据，禁止臆测`,
      },
      {
        id: 'verify',
        label: '人工复核归档',
        role: '结构化笔记与验证闭环',
        x: 426,
        y: 94,
        protocol: 'Verified Note',
        status: 'VERIFIED',
        summary:
          'AI 负责高速梳理线索与交叉比对，最终由人工对照源码/调试器逐条确认，输出清晰的结构说明与安全防御反思。',
        payloadTitle: 'study_report.summary',
        payload: `{
  "status": "human_verified",
  "findings": [
    "定位到 3 处定长缓冲区边界校验逻辑",
    "还原状态转移表结构（4 个合法状态）"
  ],
  "compliance": "合法合规学习记录 · 仅作原理研究"
}`,
      },
    ],
    edges: [
      { from: 'planner', to: 'mcp', label: '工具调用' },
      { from: 'planner', to: 'skill', label: '加载规范' },
      { from: 'mcp', to: 'verify', label: '证据回传' },
      { from: 'skill', to: 'verify', label: '边界校验' },
    ],
  },
  {
    id: 'agent-flow',
    tabLabel: 'Agent 工作流编排',
    badgeText: '多工具协同管线',
    caption:
      '面对真实软件工程任务时，我习惯将探索、方案约束、代码执行与自动验证解耦，降低大模型长程执行中的漂移概率。',
    nodes: [
      {
        id: 'scope',
        label: '任务拆解器',
        role: '边界定义与验收标准',
        x: 84,
        y: 94,
        protocol: 'Spec First',
        status: 'READY',
        summary:
          '在写第一行代码前先明确输入输出、约束条件与失败边界，避免 Agent 在模糊需求下过度发挥或偏离目标。',
        payloadTitle: 'workflow.spec',
        payload: `{
  "task": "构建 CLI 自动化任务编排器",
  "constraints": ["零破坏性改动", "失败可回滚", "结构化日志"],
  "done_when": "核心单元测试与边界用例全部通过"
}`,
      },
      {
        id: 'context',
        label: '上下文检索',
        role: '精准切片与符号定位',
        x: 255,
        y: 52,
        protocol: 'Context Index',
        status: 'INDEXED',
        summary:
          '只向当前子任务注入必要的文件片段、类型定义与依赖关系，控制 token 噪声比，让模型把注意力集中在真正关键的逻辑上。',
        payloadTitle: 'context.slice()',
        payload: `{
  "retrieved_symbols": ["TaskRunner", "RetryPolicy", "EventBus"],
  "noise_filtered": true,
  "strategy": "按调用图精准抽取，拒绝整库盲塞"
}`,
      },
      {
        id: 'tools',
        label: '工具与 Skill 执行',
        role: '受控读写与脚本调用',
        x: 255,
        y: 138,
        protocol: 'Tool Use',
        status: 'EXECUTING',
        summary:
          '结合终端命令、代码编辑工具与定制 Skill，将重复性脚手架、格式校验与环境诊断自动化，把人的精力留在架构判断上。',
        payloadTitle: 'executor.dispatch',
        payload: `{
  "tool": "run_command",
  "skill_loaded": "typescript-strict-guard",
  "action": "执行类型检查 + 最小化增量修改"
}`,
      },
      {
        id: 'gate',
        label: '确定性校验门禁',
        role: '编译、测试与人工审查',
        x: 426,
        y: 94,
        protocol: 'Deterministic Gate',
        status: 'PASSED',
        summary:
          '以编译器、类型检查器、自动化测试和人工 Diff 复核作为硬门禁，任何未通过验证的生成结果都会回流修复。',
        payloadTitle: 'verify.gate',
        payload: `{
  "typecheck": "pass",
  "build_bundle": "pass",
  "human_diff_review": "approved",
  "result": "可交付状态"
}`,
      },
    ],
    edges: [
      { from: 'scope', to: 'context', label: '定向检索' },
      { from: 'scope', to: 'tools', label: '约束下发' },
      { from: 'context', to: 'gate', label: '依据校验' },
      { from: 'tools', to: 'gate', label: '产物验证' },
    ],
  },
  {
    id: 'ai-venture',
    tabLabel: 'AI 创业构想推演',
    badgeText: '产品思维推演',
    caption:
      '作为一名面向未来希望通过 AI 创业的软件工程学生，我用这套最小闭环框架反复检验每一个产品想法是否站得住脚。',
    nodes: [
      {
        id: 'pain',
        label: '高频场景摩擦',
        role: '从真实痛点而非技术炫技出发',
        x: 84,
        y: 94,
        protocol: 'Problem Fit',
        status: 'DISCOVERY',
        summary:
          '好的 AI 产品往往藏在枯燥但高频的重复环节里：那些人工处理耗时、规则半结构化、且结果可被快速验证的细分工作流。',
        payloadTitle: 'venture.hypothesis',
        payload: `{
  "question": "如果去掉 AI 包装，用户是否依然迫切需要解决这个问题？",
  "signal": "用户当前已在用脆弱的脚本/表格手工拼凑流程"
}`,
      },
      {
        id: 'engine',
        label: '工作流引擎化',
        role: '模型 + 工具 + 领域 Skill 封装',
        x: 255,
        y: 52,
        protocol: 'Agent Core',
        status: 'BUILDING',
        summary:
          '单次对话容易被复制，但结合垂直领域工具接口、状态持久化与领域 Skill 的完整闭环，能沉淀出真正的产品壁垒。',
        payloadTitle: 'product.architecture',
        payload: `{
  "moat": ["稳定的工具调用链路", "低延迟交互反馈", "领域知识沉淀"],
  "focus": "可靠性 > 炫酷演示"
}`,
      },
      {
        id: 'ux',
        label: '克制的交互体验',
        role: '透明可控、降低使用门槛',
        x: 255,
        y: 138,
        protocol: 'Human Control',
        status: 'CRAFTING',
        summary:
          '用户并不想学习复杂的提示词工程。好的界面应当把 Agent 的思考状态、可控节点和结果差异清楚呈现，让非技术用户也能放心交付。',
        payloadTitle: 'ux.principle',
        payload: `{
  "visibility": "关键动作可预览、可撤销",
  "latency_budget": "首屏与反馈即时响应"
}`,
      },
      {
        id: 'ship',
        label: '小步上线验证',
        role: '真实反馈驱动持续迭代',
        x: 426,
        y: 94,
        protocol: 'Iterate',
        status: 'SHIPPING',
        summary:
          '不沉迷于纸面商业计划书，坚持先做出能跑在公网上的最小可用版本，用真实用户的使用和留存去修正方向。',
        payloadTitle: 'shipping.loop',
        payload: `{
  "stage": "大三积累期 → 持续打磨工程与产品直觉",
  "motto": "保持好奇，保持交付，让作品替自己说话"
}`,
      },
    ],
    edges: [
      { from: 'pain', to: 'engine', label: '能力映射' },
      { from: 'pain', to: 'ux', label: '体验抽象' },
      { from: 'engine', to: 'ship', label: '工程交付' },
      { from: 'ux', to: 'ship', label: '用户验证' },
    ],
  },
]

export interface McpPipelineStage {
  step: string
  title: string
  shortLabel: string
  role: string
  detail: string
  artifactTitle: string
  artifactLang: string
  artifactCode: string
}

export const MCP_PIPELINE_STAGES: McpPipelineStage[] = [
  {
    step: '01',
    title: '授权范围与合规边界锁定',
    shortLabel: '合规边界',
    role: '一切分析动作的前置门禁',
    detail:
      '所有逆向与安全分析练习均从确认合法授权边界开始：明确样本为自有编译产物、公开教学靶场或获得合法授权的研究对象，分析环境限定在隔离沙箱与只读视图中。',
    artifactTitle: 'compliance-policy.json',
    artifactLang: 'JSON',
    artifactCode: `{
  "environment": "isolated-local-study-lab",
  "authorization": "self-authored / authorized-learning-sample",
  "permissions": {
    "static_read": true,
    "symbol_inspect": true,
    "unauthorized_tampering": false
  },
  "statement": "严格用于软件原理学习与安全防御理解"
}`,
  },
  {
    step: '02',
    title: 'MCP 协议桥接底层分析工具',
    shortLabel: 'MCP 桥接',
    role: '让模型按需读取精确结构，而非盲目粘贴文本',
    detail:
      '传统逆向中最大的效率瓶颈之一是人脑在多个窗口间来回切换。通过编写轻量 MCP Server，把反编译工具的符号索引、调用图（Xrefs）、段信息与字符串引用暴露为标准化 Tool，让 Agent 按需发起小粒度只读查询。',
    artifactTitle: 'mcp-re-bridge.ts (概念接口)',
    artifactLang: 'TypeScript',
    artifactCode: `server.tool(
  "get_call_graph_slice",
  {
    entrySymbol: z.string(),
    maxDepth: z.number().int().min(1).max(4),
    readOnly: z.literal(true),
  },
  async ({ entrySymbol, maxDepth }) => {
    // 仅从授权学习工程的本地分析会话抽取调用图切片
    const graph = await localAnalyzer.querySlice(entrySymbol, maxDepth);
    return { content: [{ type: "text", text: JSON.stringify(graph, null, 2) }] };
  }
);`,
  },
  {
    step: '03',
    title: 'Skill 封装逆向方法论与约束清单',
    shortLabel: 'Skill 规范',
    role: '把零散经验变成可复用、可审查的 SOP',
    detail:
      '仅有工具接口还不够，模型容易陷入跳跃式猜测。通过编写结构化 Skill 文档，规定「先看架构与入口 → 再查数据结构与状态机 → 标注不确定分支 → 必须附带符号证据」，显著提升了分析结论的可信度与一致性。',
    artifactTitle: 'reverse-study-skill/SKILL.md',
    artifactLang: 'Markdown',
    artifactCode: `# Authorized Reverse Study Workflow

## 硬性原则
- 仅在合法授权学习环境中运行，严禁输出任何用于未授权利用的内容。
- 每一条逻辑还原结论必须引用具体函数名、调用链或常量证据。

## 分析顺序
1. 识别入口与模块划分，输出高层架构草图
2. 沿关键数据流追踪核心结构体与状态转移
3. 对存在歧义的分支显式列出验证假设，交由人工调试核实`,
  },
  {
    step: '04',
    title: 'Agent 协同归纳与人工深度复核',
    shortLabel: '复核归档',
    role: 'AI 负责高吞吐线索梳理，人负责最终判断',
    detail:
      'Agent 通过多轮工具调用生成带证据锚点的模块分析草稿后，由人工在调试器与反汇编视图中逐项复核，修正误判并沉淀为结构化技术笔记。工具放大了探索半径，而真正的底层直觉在复核与追问中生长出来。',
    artifactTitle: 'verification-checklist.md',
    artifactLang: 'Checklist',
    artifactCode: `[x] 核验样本来源与本地隔离环境合规性
[x] 对照本地反编译视图复核 AI 归纳的 4 条核心调用链
[x] 标记并修正 1 处编译器优化导致的控制流误读
[x] 输出面向系统理解与安全编码的复盘手记`,
  },
]
