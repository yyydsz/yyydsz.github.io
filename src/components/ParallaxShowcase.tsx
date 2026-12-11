import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { PROFILE } from '../data/profile'

/**
 * 视差滚动 + 滚动驱动遮罩展开（Clip-Path Aperture Reveal）视觉宣言区
 */
export function ParallaxShowcase() {
  const prefersReducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // 遮罩展开：进入视口时从内收圆角框平滑展开至完整宽幅视窗
  const clipPath = useTransform(
    scrollYProgress,
    [0.06, 0.36],
    ['inset(10% 6% 10% 6% round 28px)', 'inset(0% 0% 0% 0% round 20px)'],
  )
  // 背景摄影层视差位移与轻微缩放
  const imageY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.07, 1.02])
  // 前景浮层玻璃卡片反向微视差
  const cardY = useTransform(scrollYProgress, [0.1, 0.9], [28, -28])

  return (
    <section
      aria-label="工程视角视差视觉展板"
      ref={containerRef}
      className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-24"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { clipPath }}
        className="relative overflow-hidden rounded-[20px] border border-border-hairline bg-chassis shadow-[0_28px_70px_-28px_rgba(12,18,30,0.35)]"
      >
        {/* Parallax Optical Studio Image */}
        <div className="relative h-[380px] sm:h-[480px] lg:h-[520px] w-full overflow-hidden">
          <motion.img
            src="/images/studio-optics.jpg"
            alt="深石墨蓝光学仪器与玻璃棱镜折射出钴蓝与琥珀光线"
            loading="lazy"
            decoding="async"
            style={
              prefersReducedMotion
                ? undefined
                : { y: imageY, scale: imageScale }
            }
            className="h-[120%] w-full -mt-[5%] object-cover object-center will-change-transform"
          />

          {/* Calibrated Legibility Scrim (Left & Bottom subtle contrast) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#0B1018]/88 via-[#0B1018]/38 to-transparent"
          />

          {/* Floating Counter-Parallax Editorial Overlay */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: cardY }}
            className="absolute inset-x-5 bottom-6 sm:inset-x-10 sm:bottom-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-black/45 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                <img
                  src="/images/avatar.jpg"
                  alt={PROFILE.handle}
                  className="h-4 w-4 rounded-full object-cover"
                />
                <span>{PROFILE.handle} 的工程切面</span>
              </div>

              <h2 className="mt-3.5 font-serif text-2xl font-medium leading-[1.32] text-white sm:text-[34px]">
                像校准<span className="whitespace-nowrap">光学棱镜</span>一样，拆解<span className="whitespace-nowrap">每一次</span> Agent 推理与<span className="whitespace-nowrap">底层调用。</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200/90">
                前端审美与底层逆向并不冲突——前者让工具值得被长期使用，后者让我看清抽象之下的真实机理。
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-white/16 bg-[#0F1623]/75 px-4 py-3.5 text-xs text-slate-200 backdrop-blur-md sm:max-w-[260px]">
              <div className="flex items-center gap-1.5 font-medium text-amber-300">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>工程与合规底线</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-slate-300/90">
                所有逆向探索均在自有样本与合法授权学习环境中完成，坚持用工程能力创造正向价值。
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
