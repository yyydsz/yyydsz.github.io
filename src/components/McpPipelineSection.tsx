import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, ShieldCheck } from 'lucide-react'
import { MCP_PIPELINE_STAGES } from '../data/workbenchData'
import { PROFILE } from '../data/profile'
import { MaskRevealImage, ScrollReveal } from './RevealPrimitives'

export function McpPipelineSection() {
  const prefersReducedMotion = useReducedMotion()
  const [stageIndex, setStageIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  const currentStage = MCP_PIPELINE_STAGES[stageIndex]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentStage.artifactCode)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard fallback ignored
    }
  }

  return (
    <section
      id="practice"
      className="relative bg-chassis blueprint-grid text-chassis-ink py-20 sm:py-28 border-y border-chassis-border overflow-hidden"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        {/* Header + Compliance Plaque */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <ScrollReveal className="lg:col-span-7">
            <h2 className="heading-balance font-serif text-3xl font-medium tracking-tight text-white sm:text-[38px] sm:leading-[1.22]">
              AI + MCP + Skill 逆向分析实践链路
            </h2>
            <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-chassis-muted">
              在学习软件逆向与安全分析的过程中，我将 AI Agent、MCP 协议桥接与 Skill 规程编排结合起来，探索如何在人工监督下高保真地理解复杂程序结构。
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-xl border border-amber-400/25 bg-amber-500/[0.07] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>合法合规学习声明</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-amber-100/80">
                {PROFILE.complianceNotice}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Mask-Revealed Macro Hardware Strip */}
        <div className="mt-9">
          <MaskRevealImage
            src="/images/reverse-lab.jpg"
            alt="光学放大镜检视暗色蚀刻硅晶圆结构，呼应软件逆向与安全分析的合法合规学习研究"
            direction="center"
            className="relative h-44 sm:h-56 w-full rounded-2xl border border-white/12"
            imgClassName="object-center brightness-90"
          />
        </div>

        {/* Sequential 4-Stage Stepper */}
        <ScrollReveal delay={0.08}>
          <div
            role="tablist"
            aria-label="逆向实践工作流四个阶段"
            className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {MCP_PIPELINE_STAGES.map((stage, idx) => {
              const active = idx === stageIndex
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setStageIndex(idx)
                    setCopied(false)
                  }}
                  className={`relative rounded-xl border p-4 text-left transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'border-signal-bright/70 bg-chassis-elevated text-white'
                      : 'border-white/10 bg-white/[0.02] text-chassis-muted hover:border-white/25 hover:text-chassis-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pipeline-active-top"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-4 top-0 h-[2px] rounded-full bg-signal-bright"
                    />
                  )}
                  <span className="font-mono text-xs text-signal-bright">
                    {stage.step}
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold text-white">
                    {stage.shortLabel}
                  </span>
                </button>
              )
            })}
          </div>
        </ScrollReveal>

        {/* Synchronized Stage Specification + Artifact View */}
        <ScrollReveal delay={0.14}>
          <div className="mt-6 rounded-2xl border border-white/12 bg-[#0B1019]/90 p-5 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono text-xs text-signal-bright">
                    <span>Stage {currentStage.step}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-white">
                    {currentStage.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-amber-200/90">
                    {currentStage.role}
                  </p>
                  <p className="mt-4 text-sm leading-[1.85] text-chassis-muted">
                    {currentStage.detail}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-xl border border-white/12 bg-black/55">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-chassis-ink">
                          {currentStage.artifactTitle}
                        </span>
                        <span className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-chassis-muted">
                          {currentStage.artifactLang}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 rounded-md border border-white/12 px-2 py-1 font-mono text-[11px] text-chassis-muted transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                        aria-label="复制当前阶段示例配置"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-led" />
                            <span>已复制</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>复制</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="thin-scroll overflow-x-auto p-4 font-mono text-xs leading-[1.75] text-slate-200">
                      <code>{currentStage.artifactCode}</code>
                    </pre>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
