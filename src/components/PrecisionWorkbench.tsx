import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Pause, Play, ShieldCheck, Terminal } from 'lucide-react'
import { WORKBENCH_MODES, type WorkbenchMode } from '../data/workbenchData'

function computeCurvePath(x1: number, y1: number, x2: number, y2: number): string {
  const dx = (x2 - x1) * 0.52
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`
}

export function PrecisionWorkbench() {
  const prefersReducedMotion = useReducedMotion()
  const chassisRef = useRef<HTMLDivElement>(null)

  const [modeIndex, setModeIndex] = useState(0)
  const [activeNodeIndex, setActiveNodeIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [copiedPayload, setCopiedPayload] = useState(false)

  const currentMode: WorkbenchMode = WORKBENCH_MODES[modeIndex]
  const activeNode = currentMode.nodes[activeNodeIndex] ?? currentMode.nodes[0]

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false)
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return
    const timer = window.setInterval(() => {
      setActiveNodeIndex((prev) => (prev + 1) % currentMode.nodes.length)
    }, 3600)
    return () => window.clearInterval(timer)
  }, [isPlaying, prefersReducedMotion, currentMode.nodes.length])

  const handleModeChange = (index: number) => {
    setModeIndex(index)
    setActiveNodeIndex(0)
    setCopiedPayload(false)
  }

  const handleNodeSelect = (index: number) => {
    setActiveNodeIndex(index)
    setIsPlaying(false)
    setCopiedPayload(false)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !chassisRef.current) return
    const rect = chassisRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    chassisRef.current.style.setProperty('--spot-x', `${x.toFixed(1)}%`)
    chassisRef.current.style.setProperty('--spot-y', `${y.toFixed(1)}%`)
  }

  const handleCopyPayload = async () => {
    try {
      await navigator.clipboard.writeText(activeNode.payload)
      setCopiedPayload(true)
      window.setTimeout(() => setCopiedPayload(false), 1800)
    } catch {
      // Fallback ignored cleanly
    }
  }

  const nodeMap = useMemo(() => {
    const map = new Map<string, (typeof currentMode.nodes)[number]>()
    currentMode.nodes.forEach((n) => map.set(n.id, n))
    return map
  }, [currentMode])

  const accentHex = currentMode.isComplianceSensitive ? '#F59E0B' : '#3B82F6'

  return (
    <div
      ref={chassisRef}
      onPointerMove={handlePointerMove}
      className="instrument-chassis relative overflow-hidden rounded-2xl border border-chassis-border/90 p-4 sm:p-5 text-chassis-ink"
      aria-label="交互式 AI Agent 与逆向工作流解剖台"
    >
      {/* Top Anodized Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2 w-2 rounded-full ${
              isPlaying ? 'bg-emerald-led led-pulse' : 'bg-chassis-muted'
            }`}
            aria-hidden="true"
          />
          <span className="font-mono text-xs tracking-tight text-chassis-ink/90">
            yyydsz / workbench-sim
          </span>
        </div>

        <div className="flex items-center gap-2">
          {currentMode.isComplianceSensitive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-compliance-bright/30 bg-compliance-bright/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{currentMode.badgeText}</span>
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-chassis-muted">
              {currentMode.badgeText}
            </span>
          )}

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-chassis-ink transition-colors hover:bg-white/12 cursor-pointer"
            aria-label={isPlaying ? '暂停工作流自动推演' : '启动工作流自动推演'}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>暂停</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>推演</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mode Selector Segmented Rail */}
      <div
        role="tablist"
        aria-label="选择工作台观察视角"
        className="mt-3.5 grid grid-cols-1 gap-1.5 rounded-xl bg-black/35 p-1.5 sm:grid-cols-3 border border-white/8"
      >
        {WORKBENCH_MODES.map((mode, idx) => {
          const selected = idx === modeIndex
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => handleModeChange(idx)}
              className={`relative rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer text-left sm:text-center ${
                selected
                  ? 'text-white'
                  : 'text-chassis-muted hover:text-chassis-ink/90'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="workbench-mode-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-chassis-elevated border border-white/15 shadow-sm"
                />
              )}
              <span className="relative z-10 block truncate">{mode.tabLabel}</span>
            </button>
          )
        })}
      </div>

      {/* Recessed Optical Topology Well */}
      <div className="instrument-well relative mt-3.5 rounded-xl p-3.5 sm:p-4">
        <p className="mb-3 text-xs leading-relaxed text-chassis-muted">
          {currentMode.caption}
        </p>

        {/* Desktop & Tablet Interactive SVG Signal Graph */}
        <div className="relative hidden sm:block h-[214px] w-full select-none">
          <svg
            viewBox="0 0 510 192"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <filter id="signalGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {currentMode.edges.map((edge, idx) => {
              const fromNode = nodeMap.get(edge.from)
              const toNode = nodeMap.get(edge.to)
              if (!fromNode || !toNode) return null

              const d = computeCurvePath(fromNode.x, fromNode.y, toNode.x, toNode.y)
              const isEdgeHot =
                activeNode.id === edge.from || activeNode.id === edge.to

              return (
                <g key={`${currentMode.id}-${edge.from}-${edge.to}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isEdgeHot ? accentHex : 'rgba(148, 163, 184, 0.24)'}
                    strokeWidth={isEdgeHot ? 1.8 : 1.2}
                    strokeDasharray={isEdgeHot ? 'none' : '4 4'}
                    className="transition-colors duration-300"
                  />
                  {isPlaying && !prefersReducedMotion && isEdgeHot && (
                    <circle
                      r="3.2"
                      fill={accentHex}
                      filter="url(#signalGlow)"
                    >
                      <animateMotion
                        dur={`${2.1 + idx * 0.25}s`}
                        repeatCount="indefinite"
                        path={d}
                      />
                    </circle>
                  )}
                </g>
              )
            })}
          </svg>

          {/* Accessible Interactive Node Modules Positioned Over Coordinates */}
          {currentMode.nodes.map((node, idx) => {
            const isActive = idx === activeNodeIndex
            const leftPct = (node.x / 510) * 100
            const topPct = (node.y / 192) * 100
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleNodeSelect(idx)}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[132px] rounded-xl border px-3 py-2 text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? currentMode.isComplianceSensitive
                      ? 'border-amber-400/75 bg-[#1B1916]/95 shadow-[0_0_0_3px_rgba(245,158,11,0.16)]'
                      : 'border-signal-bright/80 bg-[#142038]/95 shadow-[0_0_0_3px_rgba(59,130,246,0.18)]'
                    : 'border-white/14 bg-chassis/92 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="truncate text-xs font-semibold text-white">
                    {node.label}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      isActive
                        ? currentMode.isComplianceSensitive
                          ? 'bg-amber-400'
                          : 'bg-signal-bright'
                        : 'bg-white/25'
                    }`}
                  />
                </div>
                <span className="mt-0.5 block truncate font-mono text-[10px] text-chassis-muted">
                  {node.protocol}
                </span>
              </button>
            )
          })}
        </div>

        {/* Mobile Tactile 2x2 Node Grid (< 640px) */}
        <div className="grid grid-cols-2 gap-2 sm:hidden">
          {currentMode.nodes.map((node, idx) => {
            const isActive = idx === activeNodeIndex
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleNodeSelect(idx)}
                className={`rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                  isActive
                    ? currentMode.isComplianceSensitive
                      ? 'border-amber-400/70 bg-amber-500/10'
                      : 'border-signal-bright/75 bg-signal/15'
                    : 'border-white/12 bg-chassis/85'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-white">
                    {node.label}
                  </span>
                  <span className="font-mono text-[10px] text-chassis-muted">
                    0{idx + 1}
                  </span>
                </div>
                <span className="mt-1 block truncate font-mono text-[10px] text-chassis-muted">
                  {node.protocol}
                </span>
              </button>
            )
          })}
        </div>

        {/* Node Scrubber Footer Hint */}
        <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2.5 text-[11px] text-chassis-muted">
          <span>点击任意节点查看协议契约与推演细节</span>
          <span className="font-mono text-chassis-ink/80">
            {activeNodeIndex + 1} / {currentMode.nodes.length}
          </span>
        </div>
      </div>

      {/* Live Inspector Drawer */}
      <div className="mt-3.5 rounded-xl border border-white/10 bg-[#0A0F18] p-3.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentMode.id}-${activeNode.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Terminal
                  className="h-3.5 w-3.5 text-signal-bright"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-white">
                  {activeNode.label}
                </span>
                <span className="text-xs text-chassis-muted">
                  {activeNode.role}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyPayload}
                className="inline-flex items-center gap-1 rounded-md border border-white/12 px-2 py-0.5 font-mono text-[11px] text-chassis-muted transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                aria-label="复制当前节点协议示例"
              >
                {copiedPayload ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-led" />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>{activeNode.payloadTitle}</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-chassis-muted">
              {activeNode.summary}
            </p>

            <pre className="thin-scroll mt-2.5 max-h-40 overflow-x-auto rounded-lg border border-white/8 bg-black/50 p-3 font-mono text-[11.5px] leading-relaxed text-slate-200">
              <code>{activeNode.payload}</code>
            </pre>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
