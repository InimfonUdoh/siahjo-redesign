import useSeo from '../hooks/useSeo'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import ImageSlot from '../components/ImageSlot'
import CtaBand from '../components/CtaBand'
import { VALUES } from '../data/site'

export default function About() {
  useSeo({
    title: 'About Us',
    description:
      'SIAHJO Nigeria Limited is a value-driven Nigerian company supporting critical infrastructure and energy projects with safety equipment, industrial materials and skilled personnel.',
  })
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Pioneering excellence in industrial resource delivery."
        text="SIAHJO Nigeria Limited is a forward-thinking, value-driven Nigerian company dedicated to supporting critical infrastructure and energy projects."
        crumbs={[{ label: 'About' }]}
      />

      <section className="section-y">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl text-forest-900 sm:text-4xl">Your reliable partner on site.</h2>
            <p className="mt-6 text-base leading-relaxed text-ink/70 sm:text-lg">
              We supply high-quality safety equipment, essential industrial materials and proven, skilled personnel.
              Our deep experience serves the demanding needs of oil and gas companies, construction and engineering
              firms, and procurement departments.
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              We are committed to delivering on time and within scope, regardless of project size or complexity.
            </p>
            <div className="mt-10 flex items-center gap-5 rounded-2xl border border-forest-100 bg-forest-50 p-6">
              <span className="font-display text-5xl text-forest-700">25+</span>
              <span className="text-sm leading-snug text-ink/70">
                years of experience
                <br />
                in industrial supply and workforce solutions
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ImageSlot label="About: team, warehouse or site photo" ratio="aspect-[4/3]" className="rounded-3xl" />
          </Reveal>
        </div>
      </section>

      <section className="bg-forest-50 section-y">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-forest-800 p-10 text-white">
              <p className="eyebrow !text-forest-200">Our mission</p>
              <h2 className="mt-4 text-3xl">Delivering premium materials, equipment and dependable manpower.</h2>
              <p className="mt-5 text-forest-100">
                Across the Nigerian energy and infrastructure sectors, we deliver premium industrial materials,
                technical equipment and dependable skilled manpower.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-forest-100 bg-white p-10">
              <p className="eyebrow">What we support</p>
              <h2 className="mt-4 text-3xl text-forest-900">Shutdowns, decommissioning, maintenance and rehabilitation.</h2>
              <p className="mt-5 text-ink/70">
                We also support civil and mechanical construction projects by ensuring they have the foundational
                resources needed for success.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="How we conduct our business." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <div className="flex h-full gap-5 rounded-2xl border border-forest-100 p-7 transition hover:border-forest-300 hover:shadow-soft">
                    <span className="font-display text-2xl text-forest-400">0{i + 1}</span>
                    <div>
                      <h3 className="text-xl text-forest-900">{v.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{v.text}</p>
                    </div>
                  </div>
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
