import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ImageSlot from './ImageSlot'

export default function ServiceCard({ s, index = 0 }) {
  return (
    <Link
      to={`/services/${s.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-forest-300 hover:shadow-lift"
    >
      <div className="overflow-hidden">
        <ImageSlot
          src={s.image}
          label={s.title}
          ratio="aspect-[16/10]"
          className="transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-100 text-forest-700 transition group-hover:bg-forest-700 group-hover:text-white">
            <s.icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-sm text-forest-400">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="mt-5 text-xl leading-snug text-forest-900">{s.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/65">{s.short}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700">
          Learn more
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  )
}
