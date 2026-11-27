import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X, Phone } from 'lucide-react'
import Logo from './Logo'
import Btn from './Btn'
import { SERVICES, SITE } from '../data/site'

const linkCls = ({ isActive }) =>
  `relative px-1 py-2 text-sm font-medium transition-colors ${
    isActive ? 'text-forest-700' : 'text-ink/70 hover:text-forest-700'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(false)
  const [mobSvc, setMobSvc] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const ddRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    setDd(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onDown = (e) => {
      if (ddRef.current && !ddRef.current.contains(e.target)) setDd(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDd(false)
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-forest-100 bg-white/90 shadow-soft backdrop-blur-md'
          : 'border-transparent bg-white'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest-700 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="container-x flex h-[72px] items-center justify-between" aria-label="Primary">
        <Link to="/" aria-label="SIAHJO Nigeria Limited home">
          <Logo />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <NavLink to="/" end className={linkCls}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkCls}>
            About
          </NavLink>

          <div
            ref={ddRef}
            className="relative"
            onMouseEnter={() => setDd(true)}
            onMouseLeave={() => setDd(false)}
          >
            <button
              type="button"
              aria-expanded={dd}
              aria-haspopup="true"
              onClick={() => setDd((v) => !v)}
              className={`flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith('/services') ? 'text-forest-700' : 'text-ink/70 hover:text-forest-700'
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${dd ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence>
              {dd && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3"
                >
                  <div className="rounded-2xl border border-forest-100 bg-white p-2 shadow-lift">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-forest-50"
                      >
                        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-forest-100 text-forest-700">
                          <s.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-forest-900">{s.title}</span>
                        </span>
                      </Link>
                    ))}
                    <Link
                      to="/services"
                      className="mt-1 block rounded-xl bg-forest-50 px-3 py-2.5 text-center text-sm font-semibold text-forest-700 hover:bg-forest-100"
                    >
                      View all services
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/projects" className={linkCls}>
            Projects
          </NavLink>
          <NavLink to="/faq" className={linkCls}>
            FAQ
          </NavLink>
          <NavLink to="/contact" className={linkCls}>
            Contact
          </NavLink>
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="flex items-center gap-2 text-sm font-medium text-forest-800 hover:text-forest-600"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {SITE.phoneDisplay}
          </a>
          <Btn to="/contact" className="!px-5 !py-2.5">
            Request a quote
          </Btn>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-forest-200 text-forest-800 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto border-t border-forest-100 bg-white lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-6">
              {[
                ['/', 'Home'],
                ['/about', 'About'],
              ].map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3.5 text-lg font-medium ${
                      isActive ? 'bg-forest-50 text-forest-700' : 'text-ink/80'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}

              <button
                type="button"
                aria-expanded={mobSvc}
                onClick={() => setMobSvc((v) => !v)}
                className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium text-ink/80"
              >
                Services
                <ChevronDown className={`h-5 w-5 transition-transform ${mobSvc ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {mobSvc && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 flex flex-col border-l border-forest-200 pl-4">
                      <Link to="/services" className="py-2.5 text-[15px] font-semibold text-forest-700">
                        All services
                      </Link>
                      {SERVICES.map((s) => (
                        <Link key={s.slug} to={`/services/${s.slug}`} className="py-2.5 text-[15px] text-ink/75">
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {[
                ['/projects', 'Projects'],
                ['/faq', 'FAQ'],
                ['/contact', 'Contact'],
              ].map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3.5 text-lg font-medium ${
                      isActive ? 'bg-forest-50 text-forest-700' : 'text-ink/80'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}

              <div className="mt-4 flex flex-col gap-3 border-t border-forest-100 pt-6">
                <Btn to="/contact" className="w-full">
                  Request a quote
                </Btn>
                <Btn href={`tel:${SITE.phoneTel}`} variant="outline" arrow={false} className="w-full">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call {SITE.phoneDisplay}
                </Btn>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
