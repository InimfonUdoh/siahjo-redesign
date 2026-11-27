import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Clock, Handshake, ShieldCheck, Quote } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import Btn from '../components/Btn'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ImageSlot from '../components/ImageSlot'
import ServiceCard from '../components/ServiceCard'
import ProjectsShowcase from '../components/ProjectsShowcase'
import CtaBand from '../components/CtaBand'
import { AUDIENCES, SERVICES, TESTIMONIALS, VALUES } from '../data/site'

const whyIcons = [Handshake, Clock, BadgeCheck, ShieldCheck]

export default function Home() {
  useSeo({
    title: null,
    description:
      "SIAHJO Nigeria Limited supplies safety equipment, industrial materials, structural steel and skilled manpower to Nigeria's oil & gas, construction and engineering sectors.",
  })
  const reduce = useReducedMotion()

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div aria-hidden="true" className="slot-pattern absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-forest-100 blur-3xl"
        />
        <div className="container-x relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              Industrial supply &amp; workforce solutions
            </motion.p>
            <motion.h1
              id="hero-title"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[2.5rem] leading-[1.05] text-forest-900 sm:text-6xl lg:text-[4.25rem]"
            >
              Equipment, materials and people for Nigeria&rsquo;s{' '}
              <span className="italic text-forest-600">critical projects.</span>
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70"
            >
              SIAHJO Nigeria Limited supplies high-quality safety equipment, essential industrial materials and
              proven, skilled personnel, delivered on time and within scope.
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Btn to="/contact">Request a quote</Btn>
              <Btn to="/services" variant="outline">
                Explore services
              </Btn>
            </motion.div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-forest-100 pt-8">
              {[
                ['25+', 'Years of experience'],
                ['5', 'Supply categories'],
                ['3', 'Sectors served'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="block font-display text-3xl text-forest-800 sm:text-4xl">{n}</span>
                    <span className="mt-1 block text-xs leading-snug text-ink/60">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="grid grid-cols-5 grid-rows-6 gap-3 sm:gap-4">
              <ImageSlot
                label="Hero: industrial site or crew in PPE"
                ratio="aspect-auto"
                className="col-span-3 row-span-4 min-h-[16rem] rounded-3xl sm:min-h-[22rem]"
                priority
              />
              <ImageSlot
                label="Safety equipment"
                ratio="aspect-auto"
                className="col-span-2 row-span-3 rounded-3xl"
              />
              <ImageSlot
                label="Structural steel"
                ratio="aspect-auto"
                className="col-span-2 row-span-3 rounded-3xl"
              />
              <ImageSlot label="Skilled manpower" ratio="aspect-auto" className="col-span-3 row-span-2 rounded-3xl" />
            </div>
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-forest-100 bg-white px-5 py-4 shadow-lift sm:-left-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-700 text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-forest-900">Compliance-driven</p>
                <p className="text-xs text-ink/60">Honest. Reliable. On scope.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTORS STRIP */}
      <section aria-label="Sectors we serve" className="border-y border-forest-100 bg-forest-50">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-12 gap-y-3 py-6 text-sm font-semibold text-forest-800">
          <span className="text-xs uppercase tracking-[0.16em] text-forest-500">Serving</span>
          <span>Oil &amp; Gas Companies</span>
          <span className="hidden text-forest-300 sm:inline" aria-hidden="true">/</span>
          <span>Construction &amp; Engineering Firms</span>
          <span className="hidden text-forest-300 sm:inline" aria-hidden="true">/</span>
          <span>Procurement Departments</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-y" aria-labelledby="intro-title">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <ImageSlot label="Company introduction: team or operations" ratio="aspect-[5/4]" className="rounded-3xl" />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A forward-thinking Nigerian company built on trust."
            />
            <Reveal delay={0.1}>
              <p id="intro-title" className="mt-6 text-base leading-relaxed text-ink/70 sm:text-lg">
                SIAHJO Nigeria Limited is a value-driven company dedicated to supporting critical infrastructure and
                energy projects. We are a reliable partner for high-quality safety equipment, essential industrial
                materials and proven, skilled personnel, with deep experience serving oil and gas companies,
                construction and engineering firms, and procurement departments.
              </p>
              <div className="mt-8">
                <Btn to="/about">About SIAHJO</Btn>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-forest-50 section-y" aria-labelledby="services-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div id="services-title">
              <SectionHeading
                eyebrow="What we do"
                title="Comprehensive industrial services: your project's foundation."
              />
            </div>
            <Reveal>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:text-forest-900"
              >
                All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <ServiceCard s={s} index={i} />
                </Reveal>
              </li>
            ))}
            <li>
              <Reveal delay={0.16} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl bg-forest-800 p-8 text-white">
                  <div>
                    <h3 className="text-2xl">Not sure what you need?</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-forest-100">
                      Describe your project and we will tell you how we can support it.
                    </p>
                  </div>
                  <div className="mt-8">
                    <Btn to="/contact" variant="light">
                      Talk to us
                    </Btn>
                  </div>
                </div>
              </Reveal>
            </li>
          </ul>
        </div>
      </section>

      {/* WHY */}
      <section className="section-y" aria-labelledby="why-title">
        <div className="container-x">
          <div id="why-title">
            <SectionHeading
              eyebrow="Why SIAHJO"
              title="Experience you can rely on, values you can hold us to."
              text="With more than 25 years of experience behind our approach, we focus on delivering what we promise."
            />
          </div>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const Icon = whyIcons[i]
              return (
                <li key={v.title}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <div className="h-full rounded-2xl border border-forest-100 p-7 transition duration-300 hover:-translate-y-1 hover:border-forest-300 hover:shadow-lift">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-100 text-forest-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-6 text-xl text-forest-900">{v.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{v.text}</p>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* AUDIENCES */}
      <section className="bg-forest-900 section-y" aria-labelledby="aud-title">
        <div className="container-x">
          <div id="aud-title">
            <SectionHeading
              light
              eyebrow="Who we serve"
              title="Strategic partnerships across energy and infrastructure."
            />
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 lg:grid-cols-3">
            {AUDIENCES.map((a, i) => (
              <li key={a.title} className="bg-forest-900">
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="flex h-full flex-col p-8 sm:p-10">
                    <span className="font-display text-sm text-forest-300">0{i + 1}</span>
                    <h3 className="mt-4 text-2xl text-white">{a.title}</h3>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-forest-100/85">{a.text}</p>
                    <p className="mt-6 border-t border-white/10 pt-5 text-sm text-forest-200">
                      <span className="font-semibold text-white">Focus: </span>
                      {a.focus}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-y" aria-labelledby="proj-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div id="proj-title">
              <SectionHeading eyebrow="Projects" title="Where our supply and people go to work." />
            </div>
            <Reveal>
              <Btn to="/projects" variant="outline">
                View all projects
              </Btn>
            </Reveal>
          </div>
          <div className="mt-12">
            <ProjectsShowcase limit={4} />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-forest-50 section-y" aria-labelledby="testi-title">
        <div className="container-x">
          <div id="testi-title">
            <SectionHeading
              align="center"
              eyebrow="Testimonials"
              title="What clients can expect from working with us."
            />
          </div>
          <p className="mx-auto mt-4 w-fit rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-xs font-medium text-amber-800">
            Sample testimonials. Replace with verified client feedback before launch.
          </p>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <li key={t.role}>
                <Reveal delay={i * 0.08} className="h-full">
                  <figure className="flex h-full flex-col rounded-2xl border border-forest-100 bg-white p-8 shadow-soft">
                    <Quote className="h-7 w-7 text-forest-300" aria-hidden="true" />
                    <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/80">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-6 border-t border-forest-100 pt-5">
                      <span className="block text-sm font-semibold text-forest-900">{t.name}</span>
                      <span className="text-sm text-ink/60">{t.role}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-20 lg:pt-28">
        <CtaBand />
      </div>
    </>
  )
}
