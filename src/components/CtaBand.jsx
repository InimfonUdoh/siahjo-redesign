import Btn from './Btn'
import Reveal from './Reveal'
import { SITE, waLink } from '../data/site'

export default function CtaBand({
  title = 'Tell us what your project needs.',
  text = 'Send us your requirements and we will respond with how we can supply the equipment, materials or personnel.',
}) {
  return (
    <section className="px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28" aria-labelledby="cta-title">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-forest-800 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-forest-600/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-forest-500/30 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-title" className="text-3xl text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-base text-forest-100 sm:text-lg">{text}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Btn to="/contact" variant="light">
                Request a quote
              </Btn>
              <Btn href={waLink()} external variant="ghostLight" arrow={false}>
                Chat on WhatsApp
              </Btn>
            </div>
            <p className="mt-6 text-sm text-forest-200">
              Or call{' '}
              <a href={`tel:${SITE.phoneTel}`} className="font-semibold text-white underline-offset-4 hover:underline">
                {SITE.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
