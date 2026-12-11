import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PROFILE } from '../data/profile'

interface OpeningCurtainProps {
  onComplete: () => void
}

/**
 * 精致开场动画：光学快门遮罩幕布 + 实时进度读数 + 真实头像浮现，约 1.1s 后优雅向上收幕
 */
export function OpeningCurtain({ onComplete }: OpeningCurtainProps) {
  const prefersReducedMotion = useReducedMotion()
  const skipInitially =
    Boolean(prefersReducedMotion) ||
    (typeof window !== 'undefined' && window.location.hash.startsWith('#post/'))
  const [visible, setVisible] = useState(!skipInitially)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (skipInitially) {
      onComplete()
      return
    }

    const start = performance.now()
    const duration = 760
    let rafId = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)

    const dismissTimer = window.setTimeout(() => {
      setVisible(false)
    }, 960)

    const finishTimer = window.setTimeout(() => {
      onComplete()
    }, 1480)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        setVisible(false)
        onComplete()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(dismissTimer)
      window.clearTimeout(finishTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [skipInitially, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-curtain"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => {
            setVisible(false)
            onComplete()
          }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#0D131E] text-chassis-ink select-none cursor-pointer"
          aria-label="开场动画，点击或按 Esc 立即进入"
        >
          {/* Subtle architectural blueprint lines */}
          <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center px-6"
          >
            {/* Milled Optical Ring + Real Avatar */}
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-chassis-elevated p-1.5 shadow-[0_0_40px_rgba(59,130,246,0.2)]">
              <img
                src="/images/avatar.jpg"
                alt={PROFILE.handle}
                className="h-full w-full rounded-full object-cover"
              />
              <span className="absolute -right-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0D131E]">
                <span className="h-2.5 w-2.5 rounded-full bg-signal-bright" />
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-2.5">
              <span className="font-serif text-2xl font-medium tracking-tight text-white">
                {PROFILE.handle}
              </span>
              <span className="font-mono text-xs text-signal-bright">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>

            <p className="mt-2 text-xs tracking-wide text-chassis-muted">
              AI Agent 工作流与合法合规软件逆向手记
            </p>

            {/* Precision Progress Hairline */}
            <div className="mt-5 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-signal-bright to-amber-400 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>

          <span className="absolute bottom-7 font-mono text-[11px] text-white/35">
            点击任意位置跳过
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
