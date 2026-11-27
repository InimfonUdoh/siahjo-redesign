import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Reveal from './Reveal'

export default function PageHeader({ eyebrow, title, text, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden border-b border-forest-100 bg-forest-50">
      <div aria-hidden="true" className="slot-pattern absolute inset-0 opacity-60" />
      <div className="container-x relative py-16 sm:py-20 lg:py-24">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-ink/60">
            <Link to="/" className="hover:text-forest-700">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                {c.to ? (
                  <Link to={c.to} className="hover:text-forest-700">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-forest-800">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] text-forest-900 sm:text-5xl lg:text-6xl">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">{text}</p>}
        </Reveal>
      </div>
    </section>
  )
}
