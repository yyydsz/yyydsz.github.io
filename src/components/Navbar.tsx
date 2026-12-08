import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Check, Github, Mail, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_ITEMS = [
  { id: 'workbench', label: '工作台' },
  { id: 'focus', label: '研究方向' },
  { id: 'practice', label: '逆向实践' },
  { id: 'notes', label: '技术手记' },
  { id: 'about', label: '关于' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('workbench')
  const [copied, setCopied] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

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
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-canvas/85 backdrop-blur-md border-b border-border-hairline/90'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Top 2px precision scroll filament */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-signal z-50"
        style={{ scaleX: smoothProgress }}
      />

      <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between px-5 sm:px-8">
        {/* Monogram & Handle */}
        <a
          href="#workbench"
          className="group inline-flex items-center gap-2.5 text-ink no-underline cursor-pointer"
          aria-label="yyydsz 首页"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-chassis text-chassis-ink shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5.2 5.5h3.6L12 11.4l3.2-5.9h3.6l-5.2 9v4.8h-3.2v-4.8l-5.2-9Z"
                fill="currentColor"
              />
              <circle cx="19" cy="18.2" r="2" fill="#3B82F6" />
            </svg>
          </span>
          <span className="font-sans text-[15px] font-semibold tracking-tight text-ink">
            {PROFILE.handle}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="主导航" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-2 text-sm transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-signal"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Actions */}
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface/90 text-ink md:hidden cursor-pointer"
            aria-label={mobileOpen ? '关闭导航菜单' : '打开导航菜单'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="移动端导航"
          className="border-t border-border-hairline bg-surface/95 backdrop-blur-md px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm transition-colors cursor-pointer ${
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
                handleCopyEmail()
                setMobileOpen(false)
              }}
              className="mt-2 flex items-center gap-2 rounded-lg border border-border-hairline px-3 py-2.5 text-left text-sm text-ink-secondary cursor-pointer"
            >
              <Mail className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              <span>{copied ? '已复制邮箱地址' : PROFILE.email}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
