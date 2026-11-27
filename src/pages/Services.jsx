import useSeo from '../hooks/useSeo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ServiceCard from '../components/ServiceCard'
import CtaBand from '../components/CtaBand'
import { SERVICES } from '../data/site'

export default function Services() {
  useSeo({
    title: 'Services',
    description:
      'Safety equipment and PPE, technical equipment and industrial fittings, manpower supply, structural steel, and consumables and tools for on-site operations.',
  })
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Industrial supply and workforce solutions."
        text="Delivering premium industrial materials, technical equipment and dependable skilled manpower across the Nigerian energy and infrastructure sectors."
        crumbs={[{ label: 'Services' }]}
      />
      <section className="section-y">
        <div className="container-x">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <ServiceCard s={s} index={i} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
