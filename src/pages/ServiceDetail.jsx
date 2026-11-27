import { Link, useParams } from 'react-router-dom'
import { Check, ArrowRight, Phone } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ImageSlot from '../components/ImageSlot'
import Btn from '../components/Btn'
import CtaBand from '../components/CtaBand'
import NotFound from './NotFound'
import { SERVICES, SITE } from '../data/site'

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = SERVICES.find((x) => x.slug === slug)
  useSeo({
    title: s ? s.title : 'Service not found',
    description: s ? `${s.short} ${s.intro}` : undefined,
  })
  if (!s) return <NotFound />

  const others = SERVICES.filter((x) => x.slug !== s.slug)

  return (
    <>
      <PageHeader
        eyebrow="Service"
        title={s.title}
        text={s.short}
        crumbs={[{ label: 'Services', to: '/services' }, { label: s.title }]}
      />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Reveal>
              <ImageSlot src={s.image} label={s.title} ratio="aspect-[16/9]" className="rounded-3xl" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-12 text-3xl text-forest-900">Overview</h2>
              <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">{s.intro}</p>

              <h2 className="mt-12 text-3xl text-forest-900">What we provide</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {s.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-3 rounded-xl border border-forest-100 bg-white p-4 text-[15px] text-forest-900"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest-100 text-forest-700">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 text-3xl text-forest-900">Who we serve</h2>
              <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">{s.serves}</p>
            </Reveal>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-forest-800 p-8 text-white">
              <h3 className="text-2xl">Request this service</h3>
              <p className="mt-3 text-sm leading-relaxed text-forest-100">
                Tell us your requirements and timeline and we will respond.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Btn to="/contact" variant="light">
                  Request a quote
                </Btn>
                <Btn href={`tel:${SITE.phoneTel}`} variant="ghostLight" arrow={false}>
                  <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phoneDisplay}
                </Btn>
              </div>
            </div>
            <div className="rounded-3xl border border-forest-100 p-6">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-forest-600">
                Other services
              </h3>
              <ul className="mt-4 divide-y divide-forest-100">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      to={`/services/${o.slug}`}
                      className="group flex items-center justify-between gap-3 py-3 text-sm font-medium text-forest-900 hover:text-forest-600"
                    >
                      {o.title}
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
