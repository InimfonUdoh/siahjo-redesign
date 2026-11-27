import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import { SITE, waLink } from '../data/site'

export default function Contact() {
  useSeo({
    title: 'Contact Us',
    description:
      'Contact SIAHJO Nigeria Limited by phone, WhatsApp or email, or send an enquiry through our form.',
  })

  const cards = [
    { icon: Phone, label: 'Call us', value: SITE.phoneDisplay, href: `tel:${SITE.phoneTel}` },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: waLink(), external: true },
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: 'Address', value: `${SITE.address}, ${SITE.country}` },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your project."
        text="Send us your requirements and we will respond. You can also call, message us on WhatsApp or email."
        crumbs={[{ label: 'Contact' }]}
      />
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <ul className="space-y-4">
              {cards.map((c) => {
                const body = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest-100 text-forest-700">
                      <c.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest-600">
                        {c.label}
                      </span>
                      <span className="mt-1 block break-words text-[15px] font-medium text-forest-900">{c.value}</span>
                    </span>
                  </>
                )
                const cls =
                  'flex items-center gap-4 rounded-2xl border border-forest-100 bg-white p-5 transition'
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        className={`${cls} hover:border-forest-300 hover:shadow-soft`}
                        {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={cls}>{body}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-forest-100 bg-white p-6 shadow-soft sm:p-10">
              <h2 className="text-2xl text-forest-900 sm:text-3xl">Send an enquiry</h2>
              <p className="mb-8 mt-2 text-sm text-ink/60">Fields marked * are required.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
