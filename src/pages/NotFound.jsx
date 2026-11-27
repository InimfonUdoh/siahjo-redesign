import useSeo from '../hooks/useSeo'
import Btn from '../components/Btn'

export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'The page you are looking for could not be found.' })
  return (
    <section className="section-y">
      <div className="container-x text-center">
        <p className="font-display text-7xl text-forest-300 sm:text-8xl">404</p>
        <h1 className="mt-4 text-3xl text-forest-900 sm:text-4xl">This page could not be found.</h1>
        <p className="mx-auto mt-4 max-w-md text-ink/70">
          The link may be broken or the page may have moved. Head back to the homepage or browse our services.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Btn to="/">Back to home</Btn>
          <Btn to="/services" variant="outline">
            View services
          </Btn>
        </div>
      </div>
    </section>
  )
}
