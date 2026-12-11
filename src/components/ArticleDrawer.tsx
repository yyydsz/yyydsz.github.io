import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, Copy, ShieldCheck, X } from 'lucide-react'
import { BLOG_POSTS, type BlogPost } from '../data/posts'
import { PROFILE } from '../data/profile'

interface ArticleDrawerProps {
  post: BlogPost | null
  onClose: () => void
  onSelectPost: (post: BlogPost) => void
}

export function ArticleDrawer({ post, onClose, onSelectPost }: ArticleDrawerProps) {
  const prefersReducedMotion = useReducedMotion()
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const [readProgress, setReadProgress] = useState(0)
  const [copiedBlockKey, setCopiedBlockKey] = useState<string | null>(null)

  useEffect(() => {
    if (!post) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [post, onClose])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0
      setReadProgress(0)
    }
  }, [post?.slug])

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const scrollable = el.scrollHeight - el.clientHeight
    if (scrollable <= 0) {
      setReadProgress(1)
      return
    }
    setReadProgress(Math.min(1, Math.max(0, el.scrollTop / scrollable)))
  }

  const handleCopyCode = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedBlockKey(key)
      window.setTimeout(() => setCopiedBlockKey(null), 1800)
    } catch {
      // Ignore clipboard failure
    }
  }

  const headings = post
    ? post.blocks
        .map((block, index) => ({ block, index }))
        .filter(({ block }) => block.type === 'heading' && block.content)
    : []

  const jumpToHeading = (blockIndex: number) => {
    const target = scrollRef.current?.querySelector(
      `[data-heading-idx="${blockIndex}"]`,
    )
    target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  const currentIdx = post ? BLOG_POSTS.findIndex((p) => p.slug === post.slug) : -1
  const prevPost = currentIdx > 0 ? BLOG_POSTS[currentIdx - 1] : null
  const nextPost =
    currentIdx >= 0 && currentIdx < BLOG_POSTS.length - 1
      ? BLOG_POSTS[currentIdx + 1]
      : null

  return (
    <AnimatePresence>
      {post && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-post-title"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-chassis/55 backdrop-blur-[3px]"
          />

          {/* Slide-over Monograph Reading Sheet */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-[760px] flex-col bg-surface shadow-2xl border-l border-border-hairline"
          >
            {/* Reading Progress Hairline */}
            <div className="h-[3px] w-full bg-canvas-subtle">
              <div
                className="h-full bg-signal transition-[width] duration-100"
                style={{ width: `${Math.round(readProgress * 100)}%` }}
              />
            </div>

            {/* Sticky Drawer Toolbar */}
            <div className="flex items-center justify-between border-b border-border-hairline px-5 py-3.5 sm:px-8">
              <div className="flex items-center gap-2.5 text-xs text-ink-muted">
                <span className="rounded-md bg-canvas-subtle px-2 py-0.5 font-medium text-ink-secondary">
                  {post.category}
                </span>
                <span>{post.readingTime}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
                aria-label="关闭文章阅读抽屉"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>关闭</span>
              </button>
            </div>

            {/* Scrollable Monograph Body */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="thin-scroll flex-1 overflow-y-auto px-5 py-8 sm:px-10 sm:py-10"
            >
              <header className="border-b border-border-hairline pb-7">
                {/* Editorial Mask-Revealed Cover Image */}
                <motion.div
                  key={`cover-${post.slug}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { clipPath: 'inset(14% 0% 14% 0% round 14px)', opacity: 0.7 }
                  }
                  animate={{ clipPath: 'inset(0% 0% 0% 0% round 14px)', opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-6 h-44 sm:h-52 w-full overflow-hidden rounded-xl border border-border-hairline bg-chassis"
                >
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    className="h-full w-full object-cover"
                  />
                </motion.div>

                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border-hairline bg-canvas px-2.5 py-1 text-xs text-ink-secondary">
                    <img
                      src="/images/avatar.jpg"
                      alt={PROFILE.handle}
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    <span className="font-medium text-ink">{PROFILE.handle}</span>
                  </div>

                  {post.hasComplianceTag && (
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-compliance/25 bg-compliance-soft px-3 py-1 text-xs font-medium text-compliance">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>合法合规学习研究记录</span>
                    </div>
                  )}
                </div>

                <h2
                  id="drawer-post-title"
                  className="heading-balance font-serif text-2xl font-medium leading-[1.32] text-ink sm:text-[32px]"
                >
                  {post.title}
                </h2>

                <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                  {post.excerpt}
                </p>

                {headings.length > 0 && (
                  <nav
                    aria-label="文章章节快速跳转"
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {headings.map(({ block, index }) => (
                      <button
                        key={`${post.slug}-toc-${index}`}
                        type="button"
                        onClick={() => jumpToHeading(index)}
                        className="rounded-full border border-border-hairline bg-canvas px-3 py-1 text-xs text-ink-secondary transition-colors hover:border-signal/40 hover:text-signal cursor-pointer"
                      >
                        {block.content}
                      </button>
                    ))}
                  </nav>
                )}
              </header>

              {/* Blocks */}
              <div className="mt-8 space-y-6">
                {post.blocks.map((block, index) => {
                  const key = `${post.slug}-b-${index}`

                  if (block.type === 'compliance') {
                    return (
                      <div
                        key={key}
                        className="rounded-xl border border-compliance/25 bg-compliance-soft/70 p-4 text-sm leading-relaxed text-amber-950"
                      >
                        <div className="flex items-center gap-2 font-semibold text-compliance mb-1">
                          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>合规边界说明</span>
                        </div>
                        <p>{block.content}</p>
                      </div>
                    )
                  }

                  if (block.type === 'heading') {
                    return (
                      <h3
                        key={key}
                        data-heading-idx={index}
                        className="scroll-mt-6 pt-2 font-serif text-xl font-medium text-ink sm:text-[22px]"
                      >
                        {block.content}
                      </h3>
                    )
                  }

                  if (block.type === 'paragraph') {
                    return (
                      <p
                        key={key}
                        className="text-[15.5px] leading-[1.9] text-ink-secondary"
                      >
                        {block.content}
                      </p>
                    )
                  }

                  if (block.type === 'list' && block.items) {
                    return (
                      <ul key={key} className="space-y-3 pl-1">
                        {block.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[15px] leading-[1.85] text-ink-secondary"
                          >
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )
                  }

                  if (block.type === 'quote') {
                    return (
                      <blockquote
                        key={key}
                        className="border-l-[3px] border-signal bg-canvas/80 px-5 py-4 font-serif text-[17px] leading-[1.8] text-ink rounded-r-xl"
                      >
                        {block.content}
                      </blockquote>
                    )
                  }

                  if (block.type === 'code' && block.content) {
                    const isCopied = copiedBlockKey === key
                    return (
                      <div
                        key={key}
                        className="overflow-hidden rounded-xl border border-chassis-border bg-chassis text-chassis-ink"
                      >
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs">
                          <span className="font-mono text-chassis-muted">
                            {block.title ?? block.lang ?? 'snippet'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyCode(key, block.content!)}
                            className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] text-chassis-muted hover:bg-white/10 hover:text-white cursor-pointer"
                          >
                            {isCopied ? (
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
                          <code>{block.content}</code>
                        </pre>
                      </div>
                    )
                  }

                  return null
                })}
              </div>

              {/* Prev / Next Navigation */}
              <div className="mt-12 grid grid-cols-1 gap-3 border-t border-border-hairline pt-7 sm:grid-cols-2">
                {prevPost ? (
                  <button
                    type="button"
                    onClick={() => onSelectPost(prevPost)}
                    className="group flex flex-col items-start rounded-xl border border-border-hairline p-4 text-left transition-colors hover:border-border-strong hover:bg-canvas/70 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>上一篇</span>
                    </span>
                    <span className="mt-1.5 text-sm font-medium text-ink group-hover:text-signal line-clamp-1">
                      {prevPost.title}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextPost && (
                  <button
                    type="button"
                    onClick={() => onSelectPost(nextPost)}
                    className="group flex flex-col items-end rounded-xl border border-border-hairline p-4 text-right transition-colors hover:border-border-strong hover:bg-canvas/70 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                      <span>下一篇</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="mt-1.5 text-sm font-medium text-ink group-hover:text-signal line-clamp-1">
                      {nextPost.title}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
