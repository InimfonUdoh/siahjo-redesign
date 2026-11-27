import useSeo from '../hooks/useSeo'
import PageHeader from '../components/PageHeader'
import Faq from '../components/Faq'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { FAQS } from '../data/site'

export default function FaqPage() {
  useSeo({
    title: 'FAQ',
    description:
      'Answers to common questions about what SIAHJO Nigeria Limited supplies, who we serve and how to request a quote.',
  })
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions."
        text="Quick answers about our services, the sectors we serve and how to get in touch."
        crumbs={[{ label: 'FAQ' }]}
      />
      <section className="section-y">
        <div className="container-x max-w-4xl">
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Contact us and we will get back to you." />
    </>
  )
}
