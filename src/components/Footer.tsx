import { useState } from 'react'
import { ArrowUp, Check, Copy, Github, Mail, ShieldCheck } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { ScrollReveal } from './RevealPrimitives'

export function Footer() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <footer className="border-t border-border-hairline bg-surface">
      <div className="mx-auto max-w-[1140px] px-5 py-16 sm:px-8 sm:py-20">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-border-hairline bg-canvas px-3 py-1.5">
                <img
                  src="/images/avatar.jpg"
                  alt={PROFILE.handle}
                  className="h-5 w-5 rounded-full object-cover"
                />
                <span className="font-mono text-xs font-medium text-ink">
                  {PROFILE.handle}
                </span>
              </div>

              <h2 className="heading-balance font-serif text-2xl font-medium text-ink sm:text-[32px] sm:leading-[1.32]">
                欢迎交流 AI Agent 工作流、<span className="whitespace-nowrap">底层技术学习</span>或<span className="whitespace-nowrap">未来创业构想。</span>
              </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
              如果你也在折腾 AI 工具链、MCP / Skill 实践，或者同样在探索独立的 AI 产品方向，随时写信给我，或在 GitHub 上打个招呼。
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-chassis px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-signal cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-canvas-subtle cursor-pointer"
                aria-label="复制邮箱地址"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-led" aria-hidden="true" />
                    <span>已复制邮箱</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                    <span>复制邮箱</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink cursor-pointer"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>github.com/yyydsz</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            <a
              href="#workbench"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-hairline px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>回到顶部</span>
            </a>
          </div>
          </div>
        </ScrollReveal>

        {/* Bottom Compliance & Copyright Strip */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border-hairline pt-7 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 max-w-2xl leading-relaxed">
            <ShieldCheck
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-compliance"
              aria-hidden="true"
            />
            <span>
              所有软件逆向与安全分析相关内容均仅用于合法合规学习与授权研究，严禁用于任何未授权或违法行为。
            </span>
          </div>
          <p className="shrink-0 font-mono text-[11px] text-ink-muted">
            © 2026 {PROFILE.handle}
          </p>
        </div>
      </div>
    </footer>
  )
}
