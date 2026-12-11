import { Github, Mail } from 'lucide-react'
import { PERSONAL_COORDINATES, PROFILE } from '../data/profile'
import { MaskRevealImage, ScrollReveal } from './RevealPrimitives'

export function AboutTrajectory() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1140px] px-5 py-20 sm:px-8 sm:py-28 border-t border-border-hairline"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
        {/* Left Honest Personal Monograph */}
        <ScrollReveal className="lg:col-span-6">
          <h2 className="heading-balance font-serif text-3xl font-medium tracking-tight text-ink sm:text-[38px] sm:leading-[1.22]">
            关于 {PROFILE.handle}
          </h2>

          <div className="mt-6 space-y-5 text-[15.5px] leading-[1.88] text-ink-secondary">
            <p>
              我是一名软件工程本科专业的大三学生，就读于一所普通民办本科学校。相比学校标签，我更在意自己能不能真正把复杂的工程问题拆开看懂，并亲手交付稳定好用的系统。
            </p>
            <p>
              过去一段时间里，我的全部热情集中在两个彼此呼应的方向上：一边紧跟 AI 前沿技术，深度使用并编排多种 AI Agent 工具与自动化工作流；另一边出于对底层机理的好奇，持续学习软件逆向与安全分析，并在严格遵守合法合规与授权边界的前提下，实践过将 AI、MCP 与 Skill 相结合的逆向分析工作流。
            </p>
            <p>
              我希望未来能够通过 AI 创业。在走向那一天的路上，这个单页站点用来记录我真实的技术思考、工具实验与成长坐标——不夸大履历，也不给自己设限。
            </p>
          </div>
        </ScrollReveal>

        {/* Right Portrait Identity Card + Real Avatar + Structured Coordinates */}
        <ScrollReveal delay={0.1} className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-border-hairline bg-surface shadow-[0_16px_44px_-24px_rgba(18,24,36,0.18)]">
            {/* Architectural Backdrop Banner with Clip-Path Mask Reveal */}
            <div className="relative h-36 sm:h-40 w-full bg-chassis">
              <MaskRevealImage
                src="/images/venture-pavilion.jpg"
                alt="极简晨光建筑空间与透明玻璃棱柱，象征面向未来的产品探索"
                direction="center"
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
              />
            </div>

            <div className="px-6 pb-7 sm:px-8 sm:pb-8">
              {/* Avatar Row Overlapping Banner */}
              <div className="-mt-10 relative z-10 flex flex-wrap items-end justify-between gap-4 border-b border-border-hairline pb-5">
                <div className="flex items-end gap-4">
                  <div className="relative h-20 w-20 shrink-0 rounded-2xl border-[3px] border-surface bg-surface shadow-md overflow-hidden">
                    <img
                      src="/images/avatar.jpg"
                      alt="yyydsz 真实 GitHub 头像"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="pb-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-xl font-medium text-ink">
                        {PROFILE.handle}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-emerald-led" aria-hidden="true" />
                    </div>
                    <p className="text-xs text-ink-muted">
                      软件工程专业（本科大三在读）
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pb-1">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-hairline bg-canvas text-ink-secondary transition-colors hover:border-ink hover:text-ink cursor-pointer"
                    aria-label="访问 GitHub"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-hairline bg-canvas text-ink-secondary transition-colors hover:border-ink hover:text-ink cursor-pointer"
                    aria-label="发送邮件"
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Coordinates Ledger */}
              <dl className="divide-y divide-border-hairline">
                {PERSONAL_COORDINATES.map((item) => (
                  <div key={item.label} className="py-4 first:pt-5 last:pb-0">
                    <dt className="text-xs font-medium text-ink-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[15px] font-semibold text-ink">
                      {item.value}
                    </dd>
                    <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {item.note}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
