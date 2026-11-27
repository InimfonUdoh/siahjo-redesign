import useSeo from '../hooks/useSeo'
import PageHeader from '../components/PageHeader'
import ProjectsShowcase from '../components/ProjectsShowcase'
import CtaBand from '../components/CtaBand'

export default function Projects() {
  useSeo({
    title: 'Projects',
    description:
      'Project experience across shutdowns, decommissioning, maintenance, rehabilitation and construction, including IGE Decommissioning and Port Harcourt Refinery Rehabilitation.',
  })
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Project experience across energy and infrastructure."
        text="Our project focus includes shutdowns, decommissioning, maintenance and rehabilitation, along with civil and mechanical construction support."
        crumbs={[{ label: 'Projects' }]}
      />
      <section className="section-y">
        <div className="container-x">
          <ProjectsShowcase showFilter />
        </div>
      </section>
      <CtaBand />
    </>
  )
}
