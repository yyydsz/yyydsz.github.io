const TOP_ROW_ITEMS = [
  'AI 前沿技术追踪',
  'AI Agent 工作流编排',
  'MCP 协议桥接实践',
  'Skill 技能规范封装',
  '软件逆向与安全分析',
  '合法合规学习边界',
  'Context Engineering',
  '面向未来的 AI 创业',
]

const BOTTOM_ROW_ITEMS = [
  '软件工程专业大三在读',
  '只读静态分析沙箱',
  '确定性校验门禁',
  '多工具链协同执行',
  '从底层原理看系统架构',
  '小团队高杠杆工程交付',
  '用真实作品替代标签',
  '独立构建可复用工作流',
]

function MarqueeStrip({
  items,
  direction,
  muted = false,
}: {
  items: string[]
  direction: 'left' | 'right'
  muted?: boolean
}) {
  const repeated = [...items, ...items]
  return (
    <div
      className={direction === 'left' ? 'marquee-track-left' : 'marquee-track-right'}
    >
      {repeated.map((label, idx) => (
        <div
          key={`${label}-${idx}`}
          className="flex shrink-0 items-center gap-5 px-3"
        >
          <span
            className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
              muted
                ? 'border-border-hairline/80 bg-canvas/85 text-ink-muted hover:border-border-strong hover:text-ink'
                : 'border-border-hairline bg-surface text-ink-secondary shadow-[0_1px_2px_rgba(18,24,36,0.03)] hover:border-signal/40 hover:text-signal'
            }`}
          >
            {label}
          </span>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rotate-45 ${
              muted ? 'bg-border-strong' : 'bg-signal/45'
            }`}
          />
        </div>
      ))}
    </div>
  )
}

/**
 * 双轨平滑跑马灯：悬停自动暂停，左右边缘柔和渐隐，支持 prefers-reduced-motion
 */
export function SignalMarquee() {
  return (
    <section
      aria-label="技术关注领域与工程理念跑马灯"
      className="marquee-shell relative overflow-hidden border-y border-border-hairline bg-surface/65 py-6"
    >
      {/* Left & Right Soft Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-canvas via-canvas/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-canvas via-canvas/80 to-transparent"
      />

      <div className="space-y-3">
        <MarqueeStrip items={TOP_ROW_ITEMS} direction="left" />
        <MarqueeStrip items={BOTTOM_ROW_ITEMS} direction="right" muted />
      </div>
    </section>
  )
}
