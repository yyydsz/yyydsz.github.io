import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ShieldCheck } from 'lucide-react'
import {
  BLOG_POSTS,
  POST_CATEGORIES,
  type BlogPost,
  type PostCategory,
} from '../data/posts'
import { ScrollReveal } from './RevealPrimitives'

interface BlogArchiveProps {
  onOpenPost: (post: BlogPost) => void
}

export function BlogArchive({ onOpenPost }: BlogArchiveProps) {
  const [activeCategory, setActiveCategory] = useState<PostCategory>('全部')

  const filteredPosts =
    activeCategory === '全部'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory)

  return (
    <section
      id="notes"
      className="mx-auto max-w-[1140px] px-5 py-20 sm:px-8 sm:py-28"
    >
      <ScrollReveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="heading-balance font-serif text-3xl font-medium tracking-tight text-ink sm:text-[38px] sm:leading-[1.22]">
              近期技术手记与思考
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
              点击任意一篇手记，即可在当前页面展开完整阅读视图，支持章节跳转与代码片段复制。
            </p>
          </div>

          {/* Category Filter Tabs with Shared-Layout Spring Pill */}
          <div
            role="tablist"
            aria-label="按主题筛选技术手记"
            className="flex flex-wrap gap-1.5 rounded-xl border border-border-hairline bg-surface p-1.5"
          >
            {POST_CATEGORIES.map((category) => {
              const selected = category === activeCategory
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                    selected ? 'text-white' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="notes-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-chassis"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Editorial Typographic Ledger with Visual Thumbnails */}
      <div className="mt-10 divide-y divide-border-hairline border-y border-border-hairline">
        {filteredPosts.map((post, idx) => (
          <ScrollReveal key={post.slug} delay={Math.min(idx * 0.05, 0.2)} y={16}>
            <article>
              <button
                type="button"
                onClick={() => onOpenPost(post)}
                className="group relative flex w-full flex-col gap-5 py-6 text-left transition-colors duration-200 hover:bg-surface/80 sm:flex-row sm:items-center sm:justify-between sm:gap-7 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-xl cursor-pointer"
              >
                {/* Left Accent Hover Bar */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 bottom-5 w-[3px] scale-y-0 rounded-full bg-signal transition-transform duration-200 origin-center group-hover:scale-y-100"
                />

                {/* Editorial Thumbnail */}
                <div className="hidden md:block h-20 w-32 shrink-0 overflow-hidden rounded-xl border border-border-hairline bg-chassis">
                  <img
                    src={post.coverImage}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                </div>

                <div className="min-w-0 flex-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-md bg-canvas-subtle px-2 py-0.5 font-medium text-ink-secondary">
                      {post.category}
                    </span>
                    <span className="text-ink-muted">{post.seriesTag}</span>
                    {post.hasComplianceTag && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-compliance-soft px-2 py-0.5 font-medium text-compliance">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        <span>合法合规学习</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl font-medium leading-snug text-ink transition-colors duration-200 group-hover:text-signal sm:text-[22px]">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3 self-start sm:self-center">
                  <span className="text-xs text-ink-muted">{post.readingTime}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-200 group-hover:border-signal/40 group-hover:text-signal">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>阅读全文</span>
                  </span>
                </div>
              </button>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
