import { COMPANY, NAV_LINKS } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold text-white">
            Resyd<span className="text-gold"> Real Estate</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            A private website concept. Property examples and area references are illustrative,
            not confirmed Resyd listings or service coverage.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Demo details</p>
          <p className="mt-4 text-sm leading-relaxed">
            Focus: {COMPANY.locationFocus}
            <br />
            Resyd contact details: pending confirmation
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-white/50 sm:px-6">
          © 2026 {COMPANY.name} · Private concept demo — not an official Resyd website.
        </p>
      </div>
    </footer>
  )
}
