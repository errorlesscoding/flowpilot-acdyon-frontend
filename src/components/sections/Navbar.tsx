import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../../data/navigation'
import { cn } from '../../lib/cn'
import { Button, ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-xl border px-4 py-3 transition-all duration-300 sm:px-5',
          scrolled
            ? 'border-border/80 bg-white/80 shadow-sm backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
        aria-label="Main navigation"
      >
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className="rounded-md px-3 py-2 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm">
            Sign in
          </Button>
          <ButtonLink
            href="#cta"
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('#cta')
            }}
          >
            Get Started
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-ink md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-xl border border-border bg-white shadow-lg md:hidden"
        >
          <ul className="flex flex-col p-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-ink hover:bg-slate-50"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 border-t border-border p-3">
            <Button variant="ghost" size="md" className="w-full">
              Sign in
            </Button>
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => handleNavClick('#cta')}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
