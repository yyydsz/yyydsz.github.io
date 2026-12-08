import { PERSONAL_COORDINATES, PROFILE } from '../data/profile'

export function AboutTrajectory() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1140px] px-5 py-20 sm:px-8 sm:py-28 border-t border-border-hairline"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Honest Personal Monograph */}
        <div className="lg:col-span-6">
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
        </div>

        {/* Right Structured Personal Coordinates Panel */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8 shadow-[0_12px_36px_-22px_rgba(18,24,36,0.14)]">
            <div className="flex items-center justify-between border-b border-border-hairline pb-4">
              <span className="text-sm font-semibold text-ink">当下坐标</span>
              <span className="font-mono text-xs text-ink-muted">
                @{PROFILE.handle}
              </span>
            </div>

            <dl className="divide-y divide-border-hairline">
              {PERSONAL_COORDINATES.map((item) => (
                <div key={item.label} className="py-4 first:pt-5 last:pb-1">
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
      </div>
    </section>
  )
}
