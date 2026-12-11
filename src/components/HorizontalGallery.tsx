import { useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import { BLOG_POSTS, type BlogPost } from '../data/posts'

interface GalleryPlate {
  id: string
  index: string
  tag: string
  title: string
  description: string
  principle: string
  image: string
  imageAlt: string
  compliance?: string
  linkedSlug: string
}

const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-frontier',
    index: '01',
    tag: 'AI 前沿观测',
    title: '把前沿模型能力，转化为个人工程上限',
    description:
      '不迷信参数与榜单营销，通过本地最小实验持续评估推理模型、长上下文与工具调用在真实软件开发中的边界表现。',
    principle: '以真实交付结果校准技术判断',
    image: '/images/studio-optics.jpg',
    imageAlt: '深岩灰光学仪器与玻璃棱镜的精密摄影',
    linkedSlug: 'ordinary-undergrad-ai-leverage',
  },
  {
    id: 'plate-agent',
    index: '02',
    tag: 'AI Agent 工作流',
    title: '从单次对话，跃迁到可控的工程编排管线',
    description:
      '组合多种主流 AI Agent 工具与自动化脚本，将「探索、规划、受控执行、确定性门禁」解耦，让每次生成都可复核、可回滚。',
    principle: '上下文信噪比与硬校验决定上限',
    image: '/images/agent-architecture.jpg',
    imageAlt: '磨砂光学玻璃模块与钴蓝光路互联的模块化架构摄影',
    linkedSlug: 'agent-workflow-engineering',
  },
  {
    id: 'plate-reverse',
    index: '03',
    tag: '逆向与安全学习',
    title: 'AI + MCP + Skill 协同辅助逆向分析实践',
    description:
      '通过 MCP 暴露只读符号索引与调用图切片，再以 Skill 规范固化分析顺序与证据溯源规则，在人工深度复核下高效理解底层程序结构。',
    principle: '看清抽象之下的本质，严守授权边界',
    image: '/images/reverse-lab.jpg',
    imageAlt: '黑色光学放大镜检视蚀刻硅晶圆结构的微距摄影',
    compliance: '仅限合法合规学习与授权环境',
    linkedSlug: 'ai-mcp-skill-re-workflow',
  },
  {
    id: 'plate-venture',
    index: '04',
    tag: 'AI 创业构想',
    title: '从普通民办本科大三出发，走向 AI 产品创业',
    description:
      '不依赖学校背书，把大学后半程当作高密度工程积累期：打磨前端交互审美与底层工程深度，为未来打造高频垂直的 AI 产品蓄力。',
    principle: '先炼成独立交付引擎，再放大产品杠杆',
    image: '/images/venture-pavilion.jpg',
    imageAlt: '晨光穿过清水混凝土与玻璃立柱的极简建筑摄影',
    linkedSlug: 'ai-entrepreneurship-notes',
  },
]

interface HorizontalGalleryProps {
  onOpenPost: (post: BlogPost) => void
}

function PlateCard({
  plate,
  onOpenPost,
}: {
  plate: GalleryPlate
  onOpenPost: (post: BlogPost) => void
}) {
  const linkedPost =
    BLOG_POSTS.find((p) => p.slug === plate.linkedSlug) ?? BLOG_POSTS[0]

  return (
    <article className="group relative flex h-[430px] sm:h-[460px] w-[84vw] sm:w-[540px] lg:w-[600px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-border-hairline bg-surface shadow-[0_18px_46px_-26px_rgba(12,18,30,0.22)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(12,18,30,0.3)]">
      {/* Top Visual Media Frame */}
      <div className="relative h-[230px] sm:h-[250px] w-full overflow-hidden bg-chassis">
        <img
          src={plate.image}
          alt={plate.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
        />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
            {plate.index}
          </span>
          <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
            {plate.tag}
          </span>
        </div>

        {plate.compliance && (
          <span className="absolute right-4 bottom-3 inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-amber-300 backdrop-blur-md">
            <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{plate.compliance}</span>
          </span>
        )}
      </div>

      {/* Bottom Editorial Copy */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-serif text-xl font-medium leading-snug text-ink sm:text-[22px]">
            {plate.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary line-clamp-3">
            {plate.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border-hairline pt-3.5">
          <span className="truncate text-xs text-ink-muted">
            {plate.principle}
          </span>
          <button
            type="button"
            onClick={() => onOpenPost(linkedPost)}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-200 hover:bg-chassis hover:text-white cursor-pointer"
          >
            <span>关联手记</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

/**
 * 横向滚动视觉展廊：
 * - 桌面端（lg+）采用吸顶纵向滚轮驱动横向平移（Sticky Horizontal Scroll）+ 实时进度轨
 * - 移动端 / 减弱动画模式下平滑降级为原生横向吸附滑动（Snap Carousel）+ 左右控制按钮
 */
export function HorizontalGallery({ onOpenPost }: HorizontalGalleryProps) {
  const prefersReducedMotion = useReducedMotion()
  const stickyTrackRef = useRef<HTMLDivElement>(null)
  const mobileRailRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: stickyTrackRef,
    offset: ['start start', 'end end'],
  })

  // 精确计算 w-max 展廊轨（4 * 600 + 3 * 28 + 96 ≈ 2580px）在 1440px 视口下的完整水平行程
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-52%'])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      GALLERY_PLATES.length - 1,
      Math.floor(latest * GALLERY_PLATES.length),
    )
    setActiveIndex(idx)
  })

  const scrollMobileBy = (dir: -1 | 1) => {
    const el = mobileRailRef.current
    if (!el) return
    el.scrollBy({ left: dir * 360, behavior: 'smooth' })
  }

  return (
    <section
      id="gallery"
      aria-label="横向滚动视觉展廊"
      className="relative border-t border-border-hairline bg-canvas-subtle/45"
    >
      {/* Desktop Sticky Scroll-Driven Horizontal Track */}
      {!prefersReducedMotion && (
        <div
          ref={stickyTrackRef}
          className="relative hidden lg:block h-[230vh]"
        >
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-10">
            <div className="mx-auto w-full max-w-[1140px] px-8">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <h2 className="font-serif text-[36px] font-medium leading-[1.2] tracking-tight text-ink">
                    视觉坐标与实践展廊
                  </h2>
                  <p className="mt-2 text-sm text-ink-secondary">
                    向下滚动自动横向巡览四个核心维度，点击任意展板可直达对应的技术手记。
                  </p>
                </div>

                {/* Live Progress Telemetry */}
                <div className="flex items-center gap-4 pb-1">
                  <span className="font-mono text-xs text-ink-muted">
                    0{activeIndex + 1} / 0{GALLERY_PLATES.length}
                  </span>
                  <div className="h-[3px] w-32 overflow-hidden rounded-full bg-border-hairline">
                    <motion.div
                      className="h-full origin-left bg-signal"
                      style={{ scaleX: scrollYProgress }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 w-full pl-[max(2rem,calc((100vw-1140px)/2+2rem))]">
              <motion.div
                style={{ x }}
                className="flex w-max gap-7 pr-24 will-change-transform"
              >
                {GALLERY_PLATES.map((plate) => (
                  <PlateCard
                    key={plate.id}
                    plate={plate}
                    onOpenPost={onOpenPost}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile / Tablet & Reduced-Motion Native Horizontal Snap Carousel */}
      <div
        className={`${
          prefersReducedMotion ? 'block' : 'block lg:hidden'
        } py-16 sm:py-22`}
      >
        <div className="mx-auto flex max-w-[1140px] items-end justify-between gap-4 px-5 sm:px-8">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">
              视觉坐标与实践展廊
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              左右滑动浏览四个核心维度，点击展板直达对应手记。
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobileBy(-1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface text-ink hover:border-border-strong cursor-pointer"
              aria-label="向左滚动展廊"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileBy(1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface text-ink hover:border-border-strong cursor-pointer"
              aria-label="向右滚动展廊"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={mobileRailRef}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:px-8 pb-4"
        >
          {GALLERY_PLATES.map((plate) => (
            <PlateCard key={plate.id} plate={plate} onOpenPost={onOpenPost} />
          ))}
        </div>
      </div>
    </section>
  )
}
