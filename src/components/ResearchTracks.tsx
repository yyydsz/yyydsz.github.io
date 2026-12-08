import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { RESEARCH_TRACKS, type ResearchTrack } from '../data/profile'

function TrackSchematic({ type }: { type: ResearchTrack['diagramType'] }) {
  if (type === 'frontier') {
    return (
      <svg viewBox="0 0 360 120" className="h-28 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="frontierBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#1D4ED8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <line x1="16" y1="60" x2="344" y2="60" stroke="#DCE3EC" strokeWidth="1" />
        <circle cx="96" cy="60" r="42" fill="none" stroke="#DCE3EC" strokeDasharray="3 4" />
        <circle cx="96" cy="60" r="24" fill="#E8F0FE" stroke="#1D4ED8" strokeWidth="1.4" />
        <circle cx="96" cy="60" r="5" fill="#1D4ED8" />
        <path d="M 120 60 C 175 60, 185 28, 250 28 L 328 28" fill="none" stroke="url(#frontierBeam)" strokeWidth="2" />
        <path d="M 120 60 C 175 60, 185 92, 250 92 L 328 92" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <rect x="256" y="18" width="76" height="20" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.2" />
        <text x="294" y="32" textAnchor="middle" fill="#121824" fontSize="10" fontFamily="var(--font-mono)">Context</text>
        <rect x="256" y="82" width="76" height="20" rx="6" fill="#FFFFFF" stroke="#C3CEDD" strokeWidth="1.2" />
        <text x="294" y="96" textAnchor="middle" fill="#5A677D" fontSize="10" fontFamily="var(--font-mono)">Eval Loop</text>
      </svg>
    )
  }

  if (type === 'agent') {
    return (
      <svg viewBox="0 0 360 120" className="h-28 w-full" aria-hidden="true">
        <path d="M 74 60 H 146 M 214 60 H 286" stroke="#1D4ED8" strokeWidth="1.6" />
        <path d="M 304 78 C 304 106, 56 106, 56 78" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
        {[
          { x: 24, label: 'Plan', active: false },
          { x: 146, label: 'MCP / Skill', active: true },
          { x: 268, label: 'Verify', active: false },
        ].map((box) => (
          <g key={box.label}>
            <rect
              x={box.x}
              y="42"
              width="68"
              height="36"
              rx="8"
              fill={box.active ? '#111722' : '#FFFFFF'}
              stroke={box.active ? '#1D4ED8' : '#C3CEDD'}
              strokeWidth="1.4"
            />
            <text
              x={box.x + 34}
              y="64"
              textAnchor="middle"
              fill={box.active ? '#EBF0F7' : '#121824'}
              fontSize="10.5"
              fontFamily="var(--font-mono)"
            >
              {box.label}
            </text>
          </g>
        ))}
        <text x="180" y="112" textAnchor="middle" fill="#5A677D" fontSize="9.5" fontFamily="var(--font-mono)">
          deterministic feedback cycle
        </text>
      </svg>
    )
  }

  if (type === 'reverse') {
    return (
      <svg viewBox="0 0 360 120" className="h-28 w-full" aria-hidden="true">
        <rect x="20" y="18" width="320" height="84" rx="10" fill="#111722" />
        <rect x="34" y="34" width="76" height="52" rx="6" fill="#182235" stroke="#2D3B55" />
        <line x1="44" y1="48" x2="98" y2="48" stroke="#64748B" strokeWidth="2" />
        <line x1="44" y1="58" x2="88" y2="58" stroke="#3B82F6" strokeWidth="2" />
        <line x1="44" y1="68" x2="94" y2="68" stroke="#64748B" strokeWidth="2" />
        <path d="M 110 60 H 150" stroke="#F59E0B" strokeWidth="1.6" strokeDasharray="3 3" />
        <rect x="150" y="38" width="84" height="44" rx="6" fill="#1D2638" stroke="#F59E0B" strokeWidth="1.2" />
        <text x="192" y="57" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="var(--font-mono)">MCP + Skill</text>
        <text x="192" y="71" textAnchor="middle" fill="#93A4BD" fontSize="8.5" fontFamily="var(--font-mono)">read-only</text>
        <path d="M 234 60 H 264" stroke="#3B82F6" strokeWidth="1.6" />
        <rect x="264" y="38" width="62" height="44" rx="6" fill="#182235" stroke="#3B82F6" />
        <text x="295" y="63" textAnchor="middle" fill="#EBF0F7" fontSize="9.5" fontFamily="var(--font-mono)">Note</text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 360 120" className="h-28 w-full" aria-hidden="true">
      <line x1="28" y1="94" x2="332" y2="94" stroke="#DCE3EC" strokeWidth="1.2" />
      <path
        d="M 36 88 C 110 86, 175 74, 232 46 C 268 28, 300 22, 326 20"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="2.2"
      />
      <circle cx="116" cy="81" r="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
      <circle cx="222" cy="51" r="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
      <circle cx="326" cy="20" r="5" fill="#1D4ED8" />
      <text x="116" y="70" textAnchor="middle" fill="#5A677D" fontSize="9.5" fontFamily="var(--font-mono)">Tooling</text>
      <text x="222" y="39" textAnchor="middle" fill="#5A677D" fontSize="9.5" fontFamily="var(--font-mono)">Workflow</text>
      <text x="312" y="40" textAnchor="end" fill="#121824" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">AI Product</text>
    </svg>
  )
}

export function ResearchTracks() {
  const prefersReducedMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const activeTrack = RESEARCH_TRACKS[selectedIndex]

  return (
    <section
      id="focus"
      className="mx-auto max-w-[1140px] px-5 py-20 sm:px-8 sm:py-28 border-t border-border-hairline"
    >
      <div className="max-w-2xl">
        <h2 className="heading-balance font-serif text-3xl font-medium tracking-tight text-ink sm:text-[38px] sm:leading-[1.22]">
          四条长期投入的技术与思考主线
        </h2>
        <p className="mt-3.5 text-[15px] leading-relaxed text-ink-secondary">
          比起泛泛地罗列技术栈名词，我更习惯围绕真实问题持续深挖：用 AI Agent 提升系统构建效率，用逆向分析理解软件本质，并把一切积累指向未来的产品化创业。
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
        {/* Left Interactive Architectural Ledger */}
        <div
          role="tablist"
          aria-label="研究与探索方向"
          aria-orientation="vertical"
          className="lg:col-span-5 divide-y divide-border-hairline border-y border-border-hairline"
        >
          {RESEARCH_TRACKS.map((track, idx) => {
            const isSelected = idx === selectedIndex
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={`group relative flex w-full flex-col py-5 pl-5 pr-3 text-left transition-colors duration-200 cursor-pointer ${
                  isSelected ? 'bg-surface/75' : 'hover:bg-surface/40'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="track-active-rail"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-signal"
                  />
                )}

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`text-base font-semibold transition-colors ${
                      isSelected ? 'text-ink' : 'text-ink-secondary group-hover:text-ink'
                    }`}
                  >
                    {track.title}
                  </span>
                  {track.complianceBadge && (
                    <span className="shrink-0 rounded-full bg-compliance-soft px-2 py-0.5 text-[11px] font-medium text-compliance">
                      合规学习
                    </span>
                  )}
                </div>
                <span className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {track.subtitle}
                </span>
              </button>
            )
          })}
        </div>

        {/* Right Architectural Detail Stage */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8 shadow-[0_12px_36px_-22px_rgba(18,24,36,0.16)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <div className="rounded-xl border border-border-hairline/80 bg-canvas/75 px-4 py-3">
                  <TrackSchematic type={activeTrack.diagramType} />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-ink">
                    {activeTrack.title}
                  </h3>
                  {activeTrack.complianceBadge && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-compliance/25 bg-compliance-soft px-3 py-1 text-xs font-medium text-compliance">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{activeTrack.complianceBadge}</span>
                    </span>
                  )}
                </div>

                <p className="mt-3.5 text-[15px] leading-[1.8] text-ink-secondary">
                  {activeTrack.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-border-hairline pt-5">
                  {activeTrack.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl bg-canvas px-4 py-3.5 text-sm text-ink">
                  <span className="text-ink-muted">个人准则：</span>
                  <span className="font-medium">{activeTrack.principles}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
