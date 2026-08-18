import { footerLinks } from '../../data/navigation'
import { Logo } from '../ui/Logo'

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: readonly { label: string; href: string }[]
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
        {title}
      </h3>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
              onClick={(e) => {
                if (link.href.startsWith('#')) {
                  e.preventDefault()
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-white pb-8 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div id="about" className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              AI-assisted workflow for teams that want clarity over chaos.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <FooterColumn title="Product" links={footerLinks.product} />
            <FooterColumn title="Company" links={footerLinks.company} />
            <FooterColumn title="Resources" links={footerLinks.resources} />
            <div id="contact">
              <FooterColumn title="Legal" links={footerLinks.legal} />
            </div>
          </div>
        </div>

        <div
          id="pricing"
          className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-ink-muted">
            © {new Date().getFullYear()} FlowPilot. All rights reserved.
          </p>
          <p id="privacy" className="text-xs text-ink-muted">
            <span id="terms">Demo product — no fake metrics or testimonials.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
