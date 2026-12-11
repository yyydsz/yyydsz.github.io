import { useCallback, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Check, Copy, Github } from 'lucide-react'
import { OpeningCurtain } from './components/OpeningCurtain'
import { Navbar } from './components/Navbar'
import { PrecisionWorkbench } from './components/PrecisionWorkbench'
import { SignalMarquee } from './components/SignalMarquee'
import { ParallaxShowcase } from './components/ParallaxShowcase'
import { HorizontalGallery } from './components/HorizontalGallery'
import { ResearchTracks } from './components/ResearchTracks'
import { McpPipelineSection } from './components/McpPipelineSection'
import { BlogArchive } from './components/BlogArchive'
import { ArticleDrawer } from './components/ArticleDrawer'
import { AboutTrajectory } from './components/AboutTrajectory'
import { Footer } from './components/Footer'
import { PROFILE } from './data/profile'
import { BLOG_POSTS, type BlogPost } from './data/posts'

function getPostFromHash(): BlogPost | null {
  const hash = window.location.hash
  if (!hash.startsWith('#post/')) return null
  const slug = hash.slice('#post/'.length)
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null
}

export function App() {
  const prefersReducedMotion = useReducedMotion()
  const [introReady, setIntroReady] = useState(Boolean(prefersReducedMotion))
  const [selectedTrackIndex, setSelectedTrackIndex] = useState(0)
  const [activePost, setActivePost] = useState<BlogPost | null>(() =>
    typeof window !== 'undefined' ? getPostFromHash() : null,
  )
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleIntroComplete = useCallback(() => {
    setIntroReady(true)
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      setActivePost(getPostFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openPost = useCallback((post: BlogPost) => {
    setActivePost(post)
    window.history.replaceState(null, '', `#post/${post.slug}`)
  }, [])

  const closePost = useCallback(() => {
    setActivePost(null)
    if (window.location.hash.startsWith('#post/')) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search,
      )
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Opening Optical Curtain Choreography */}
      <OpeningCurtain onComplete={handleIntroComplete} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-chassis focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        跳到正文内容
      </a>

      {/* Morphing Sticky Navigation + Interactive Hover Menus */}
      <Navbar onSelectTrack={setSelectedTrackIndex} onOpenPost={openPost} />

      <main id="main-content">
        {/* HERO SECTION — Asymmetric Studio Editorial + Signature Interactive Workbench */}
        <section
          id="workbench"
          className="mx-auto max-w-[1140px] px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 lg:items-center">
            {/* Left Editorial Statement */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={
                introReady || prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 18 }
              }
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              {/* Identity Pill with Real GitHub Avatar */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border-hairline bg-surface py-1 pl-1.5 pr-3.5 text-xs font-medium text-ink-secondary shadow-[0_1px_3px_rgba(18,24,36,0.05)]">
                <img
                  src="/images/avatar.jpg"
                  alt="yyydsz 头像"
                  className="h-6 w-6 rounded-full object-cover ring-1 ring-border-hairline"
                />
                <span>{PROFILE.identityShort}</span>
              </div>

              <h1 className="mt-6 font-serif text-[30px] font-medium leading-[1.3] tracking-[-0.015em] text-ink sm:text-[37px]">
                在 AI Agent 与<span className="whitespace-nowrap">软件逆向</span>
                的<span className="whitespace-nowrap">交界处，</span>构建
                <span className="whitespace-nowrap">可复用的</span>
                <span className="whitespace-nowrap">工程工作流。</span>
              </h1>

              <p className="mt-5 text-[15px] leading-[1.85] text-ink-secondary">
                {PROFILE.heroSubcopy}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#notes"
                  className="inline-flex items-center gap-2 rounded-full bg-chassis px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors duration-200 hover:bg-signal cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>阅读技术手记</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink cursor-pointer"
                  aria-label={`复制联系邮箱 ${PROFILE.email}`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-led" aria-hidden="true" />
                      <span>已复制邮箱</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      <span className="font-mono text-xs">{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Quiet Direct GitHub Reference */}
              <div className="mt-6 flex items-center gap-2 text-xs text-ink-muted">
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink cursor-pointer"
                >
                  github.com/{PROFILE.handle}
                </a>
                <span>开源代码与实验记录</span>
              </div>
            </motion.div>

            {/* Right Signature Tactile Instrument Workbench */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
              animate={
                introReady || prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 24, scale: 0.985 }
              }
              transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <PrecisionWorkbench />
            </motion.div>
          </div>
        </section>

        {/* DUAL-TRACK SIGNAL MARQUEE */}
        <SignalMarquee />

        {/* PARALLAX + CLIP-PATH APERTURE MASK REVEAL */}
        <ParallaxShowcase />

        {/* STICKY HORIZONTAL SCROLL VISUAL GALLERY */}
        <HorizontalGallery onOpenPost={openPost} />

        {/* RESEARCH FOCUS TRACKS (with Photography + Vector Schematics) */}
        <ResearchTracks
          selectedIndex={selectedTrackIndex}
          onSelectIndex={setSelectedTrackIndex}
        />

        {/* DARK BLUEPRINT FOLDOUT: AI + MCP + Skill Pipeline */}
        <McpPipelineSection />

        {/* SINGLE-PAGE BLOG ARCHIVE */}
        <BlogArchive onOpenPost={openPost} />

        {/* HONEST ABOUT + PORTRAIT IDENTITY CARD */}
        <AboutTrajectory />
      </main>

      <Footer />

      {/* Slide-Over Monograph Reading Sheet */}
      <ArticleDrawer
        post={activePost}
        onClose={closePost}
        onSelectPost={openPost}
      />
    </div>
  )
}

export default App
