import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Github,
  Mail,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react'
import { PROFILE, RESEARCH_TRACKS } from '../data/profile'
import { BLOG_POSTS, type BlogPost } from '../data/posts'

const NAV_ITEMS = [
  { id: 'workbench', label: '工作台', menu: null },
  { id: 'gallery', label: '视觉展廊', menu: null },
  { id: 'focus', label: '研究方向', menu: 'focus' as const },
  { id: 'practice', label: '逆向实践', menu: null },
  { id: 'notes', label: '技术手记', menu: 'notes' as const },
  { id: 'about', label: '关于', menu: null },
]

interface NavbarProps {
  onSelectTrack: (index: number) => void
  onOpenPost: (post: BlogPost) => void
}

type OpenMenu = 'profile' | 'focus' | 'notes' | null

export function Navbar({ onSelectTrack, onOpenPost }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('workbench')
  const [copied, setCopied] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const closeTimerRef = useRef<number | null>(null)

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-24% 0px -56% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 150)
  }

  const cancelClose = (menu: OpenMenu) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    setOpenMenu(menu)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 pointer-events-none">
      {/* Top 2px precision reading progress filament */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-signal z-50"
        style={{ scaleX: smoothProgress }}
      />

      {/* Morphing Sticky Floating Dock Container */}
      <div
        className={`mx-auto transition-all duration-300 ease-out pointer-events-auto ${
          scrolled
            ? 'mt-3 max-w-[1000px] px-3 sm:px-5'
            : 'mt-0 max-w-[1140px] px-5 sm:px-8'
        }`}
      >
        <div
          className={`relative flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'h-14 rounded-full border border-border-hairline/90 bg-surface/88 px-3.5 sm:px-5 shadow-[0_14px_38px_-16px_rgba(12,18,30,0.22)] backdrop-blur-xl'
              : 'h-16 rounded-none border-b border-transparent bg-transparent px-0'
          }`}
        >
          {/* Left: Real Avatar + Wordmark with Profile Hover Popover */}
          <div
            className="relative"
            onMouseEnter={() => cancelClose('profile')}
            onMouseLeave={scheduleClose}
          >
            <a
              href="#workbench"
              onFocus={() => cancelClose('profile')}
              className="group inline-flex items-center gap-2.5 text-ink no-underline cursor-pointer"
              aria-label="yyydsz 首页与博主名片"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-border-strong bg-surface p-[1.5px] shadow-xs transition-transform duration-200 group-hover:scale-105">
                <img
                  src="/images/avatar.jpg"
                  alt="yyydsz 头像"
                  className="h-full w-full rounded-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-emerald-led"
                />
              </span>
              <span className="font-sans text-[15px] font-semibold tracking-tight text-ink">
                {PROFILE.handle}
              </span>
            </a>

            {/* Hover Profile Identity Card */}
            <AnimatePresence>
              {openMenu === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => cancelClose('profile')}
                  onMouseLeave={scheduleClose}
                  className="hidden md:block absolute left-0 top-full mt-3 w-[320px] rounded-2xl border border-border-hairline bg-surface/95 p-4 shadow-[0_22px_50px_-18px_rgba(12,18,30,0.25)] backdrop-blur-xl"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/avatar.jpg"
                      alt="yyydsz 头像"
                      className="h-12 w-12 rounded-xl object-cover ring-1 ring-border-hairline"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-ink">
                          {PROFILE.handle}
                        </span>
                        <span className="rounded-full bg-signal-soft px-2 py-0.5 text-[10px] font-medium text-signal">
                          大三在读
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-ink-muted truncate">
                        软件工程专业（普通民办本科）
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                    关注 AI 前沿技术、AI Agent 工具工作流、合法合规软件逆向与安全分析（AI + MCP + Skill 实践），面向未来探索 AI 创业。
                  </p>
                  <div className="mt-3.5 flex items-center gap-2 border-t border-border-hairline pt-3">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-chassis px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-signal cursor-pointer"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub 主页</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-border-strong cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-led" />
                          <span>已复制</span>
                        </>
                      ) : (
                        <>
                          <Mail className="h-3.5 w-3.5 text-ink-muted" />
                          <span>复制邮箱</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center Desktop Navigation + Hover Mega Popover Menus */}
          <nav aria-label="主导航" className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              const hasMenu = item.menu !== null
              const isMenuOpen = hasMenu && openMenu === item.menu

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() =>
                    hasMenu ? cancelClose(item.menu) : setOpenMenu(null)
                  }
                  onMouseLeave={() => {
                    if (hasMenu) scheduleClose()
                  }}
                >
                  <a
                    href={`#${item.id}`}
                    onFocus={() => {
                      if (hasMenu) cancelClose(item.menu)
                    }}
                    className={`relative inline-flex items-center gap-1 px-3 py-2 text-[13.5px] transition-colors duration-200 cursor-pointer ${
                      isActive || isMenuOpen
                        ? 'text-ink font-medium'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasMenu && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isMenuOpen ? 'rotate-180 text-signal' : 'text-ink-muted'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-bar"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-signal"
                      />
                    )}
                  </a>

                  {/* Hover Menu: Research Tracks with Visual Thumbnails */}
                  <AnimatePresence>
                    {item.menu === 'focus' && openMenu === 'focus' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        onMouseEnter={() => cancelClose('focus')}
                        onMouseLeave={scheduleClose}
                        className="absolute left-1/2 top-full mt-3 w-[540px] -translate-x-1/2 rounded-2xl border border-border-hairline bg-surface/96 p-3 shadow-[0_24px_60px_-18px_rgba(12,18,30,0.26)] backdrop-blur-xl"
                      >
                        <div className="mb-2 flex items-center justify-between px-2 pt-1">
                          <span className="text-xs font-semibold text-ink">
                            探索主线速览
                          </span>
                          <span className="text-[11px] text-ink-muted">
                            点击直达对应研究面板
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {RESEARCH_TRACKS.map((track, idx) => (
                            <a
                              key={track.id}
                              href="#focus"
                              onClick={() => {
                                onSelectTrack(idx)
                                setOpenMenu(null)
                              }}
                              className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-border-hairline hover:bg-canvas cursor-pointer"
                            >
                              <img
                                src={track.image}
                                alt={track.title}
                                className="h-12 w-14 shrink-0 rounded-lg object-cover ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1">
                                  <span className="truncate text-xs font-semibold text-ink group-hover:text-signal">
                                    {track.title}
                                  </span>
                                </div>
                                <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-ink-muted">
                                  {track.subtitle}
                                </p>
                              </div>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Hover Menu: Blog Notes Quick Jump */}
                    {item.menu === 'notes' && openMenu === 'notes' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        onMouseEnter={() => cancelClose('notes')}
                        onMouseLeave={scheduleClose}
                        className="absolute right-0 top-full mt-3 w-[440px] rounded-2xl border border-border-hairline bg-surface/96 p-3 shadow-[0_24px_60px_-18px_rgba(12,18,30,0.26)] backdrop-blur-xl"
                      >
                        <div className="mb-2 flex items-center justify-between px-2 pt-1">
                          <span className="text-xs font-semibold text-ink">
                            直达技术手记
                          </span>
                          <span className="text-[11px] text-ink-muted">
                            点击立即展开沉浸阅读
                          </span>
                        </div>
                        <div className="space-y-1">
                          {BLOG_POSTS.map((post) => (
                            <button
                              key={post.slug}
                              type="button"
                              onClick={() => {
                                onOpenPost(post)
                                setOpenMenu(null)
                              }}
                              className="group flex w-full items-start justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-canvas cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-[10px]">
                                  <span className="rounded bg-canvas-subtle px-1.5 py-0.5 font-medium text-ink-secondary">
                                    {post.category}
                                  </span>
                                  {post.hasComplianceTag && (
                                    <span className="inline-flex items-center gap-0.5 text-compliance font-medium">
                                      <ShieldCheck className="h-3 w-3" />
                                      合规学习
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 truncate text-xs font-medium text-ink group-hover:text-signal">
                                  {post.title}
                                </p>
                              </div>
                              <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </nav>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-surface/90 px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-border-strong hover:text-ink cursor-pointer"
              aria-label={`复制邮箱 ${PROFILE.email}`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-led" aria-hidden="true" />
                  <span className="text-ink">已复制邮箱</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                  <span>联系邮箱</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface/90 text-ink-secondary transition-colors duration-200 hover:border-border-strong hover:text-ink cursor-pointer"
              aria-label="访问 yyydsz 的 GitHub 主页"
              title="GitHub · yyydsz"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface/90 text-ink lg:hidden cursor-pointer"
              aria-label={mobileOpen ? '关闭导航菜单' : '打开导航菜单'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="移动端导航"
            className="pointer-events-auto mx-4 mt-2 rounded-2xl border border-border-hairline bg-surface/96 p-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm transition-colors cursor-pointer ${
                    activeId === item.id
                      ? 'bg-signal-soft text-signal font-medium'
                      : 'text-ink-secondary hover:bg-canvas-subtle'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  onOpenPost(BLOG_POSTS[0])
                  setMobileOpen(false)
                }}
                className="mt-1 flex items-center gap-2 rounded-xl bg-chassis px-3 py-2.5 text-left text-sm font-medium text-white cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>快速阅读：AI + MCP + Skill 逆向手记</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleCopyEmail()
                  setMobileOpen(false)
                }}
                className="mt-1 flex items-center gap-2 rounded-xl border border-border-hairline px-3 py-2.5 text-left text-sm text-ink-secondary cursor-pointer"
              >
                <Mail className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <span>{copied ? '已复制邮箱地址' : PROFILE.email}</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
