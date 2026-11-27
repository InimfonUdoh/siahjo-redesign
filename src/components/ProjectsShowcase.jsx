import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import ImageSlot from './ImageSlot'
import { PROJECTS } from '../data/site'

const FILTERS = ['All', 'Oil & Gas', 'Construction']

function Lightbox({ items, index, onClose, onNav }) {
  const p = items[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onNav])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <ImageSlot src={p.image} label={p.title} ratio="aspect-[16/9]" />
        <div className="flex items-start justify-between gap-6 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-600">
              {p.category} · {p.type}
            </p>
            <h3 className="mt-2 text-2xl text-forest-900">{p.title}</h3>
            <p className="mt-2 max-w-xl text-[15px] text-ink/70">{p.text}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => onNav(-1)}
              aria-label="Previous project"
              className="grid h-10 w-10 place-items-center rounded-full border border-forest-200 hover:bg-forest-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onNav(1)}
              aria-label="Next project"
              className="grid h-10 w-10 place-items-center rounded-full border border-forest-200 hover:bg-forest-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
    </motion.div>
  )
}

export default function ProjectsShowcase({ showFilter = false, limit }) {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)

  const items = useMemo(() => {
    const list = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
    return limit ? list.slice(0, limit) : list
  }, [filter, limit])

  const nav = useCallback(
    (d) => setActive((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length]
  )
  const close = useCallback(() => setActive(null), [])

  return (
    <div>
      {showFilter && (
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                filter === f
                  ? 'border-forest-700 bg-forest-700 text-white'
                  : 'border-forest-200 bg-white text-forest-800 hover:border-forest-500'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => (
            <motion.li
              layout
              key={p.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className={!showFilter && i === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-forest-100 bg-white text-left shadow-soft transition duration-300 hover:shadow-lift"
                aria-label={`View ${p.title}`}
              >
                <div className="overflow-hidden">
                  <ImageSlot
                    src={p.image}
                    label={p.title}
                    ratio={!showFilter && i === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}
                    className="transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-forest-800 opacity-0 shadow-soft transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-600">
                    {p.category} · {p.type}
                  </p>
                  <h3 className="mt-2 text-lg text-forest-900">{p.title}</h3>
                </div>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {active !== null && items[active] && <Lightbox items={items} index={active} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </div>
  )
}
