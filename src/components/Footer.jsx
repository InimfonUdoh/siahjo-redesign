import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import { SERVICES, SITE, waLink } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-forest-100">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-forest-200/80">
            A value-driven Nigerian company supporting critical infrastructure and energy projects with safety
            equipment, industrial materials and skilled personnel.
          </p>
          {SITE.socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {SITE.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 px-3 py-1.5 text-xs hover:bg-white/10"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest-300">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ['/', 'Home'],
              ['/about', 'About us'],
              ['/services', 'Services'],
              ['/projects', 'Projects'],
              ['/faq', 'FAQ'],
              ['/contact', 'Contact'],
            ].map(([to, l]) => (
              <li key={to}>
                <Link to={to} className="text-forest-100/85 transition hover:text-white">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest-300">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="text-forest-100/85 transition hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest-300">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-white">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp us
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
              <span>
                {SITE.address}, {SITE.country}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-forest-200/70 sm:flex-row">
          <p>© {new Date().getFullYear()} SIAHJO Nigeria Limited. All rights reserved.</p>
          <p>Industrial Supply &amp; Workforce Solutions in Nigeria</p>
        </div>
      </div>
    </footer>
  )
}
