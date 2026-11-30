import { useEffect, useState } from 'react'
import { ArrowDown, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-navy text-white transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-navy-deep/50' : ''
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between pl-4 pr-20 sm:pl-6 sm:pr-20">
        <a href="#home" className="leading-none">
          <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
            Resyd<span className="text-gold"> Real Estate</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-navy transition hover:bg-gold-soft sm:inline-flex"
          >
            Enquire
            <ArrowDown size={16} strokeWidth={2.5} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10 md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-navy md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-white/85 transition hover:bg-white/5 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-navy"
            >
              Enquiry information
              <ArrowDown size={16} strokeWidth={2.5} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
