import { useState } from 'react'
import { CheckCircle2, Loader2, Send, MessageCircle } from 'lucide-react'
import Btn from './Btn'
import { SERVICES, SITE, waLink } from '../data/site'

const initial = { name: '', company: '', email: '', phone: '', service: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.'
  if (!v.service) e.service = 'Please choose what you need.'
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).'
  return e
}

function Field({ label, id, error, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-forest-900">
        {label} {required && <span className="text-red-600" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactForm() {
  const [v, setV] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const set = (k) => (e) => {
    setV((s) => ({ ...s, [k]: e.target.value }))
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }))
  }

  const summary = () =>
    [
      `Name: ${v.name}`,
      v.company && `Company: ${v.company}`,
      `Email: ${v.email}`,
      v.phone && `Phone: ${v.phone}`,
      `Enquiry about: ${v.service}`,
      '',
      v.message,
    ]
      .filter((l) => l !== false && l !== '')
      .join('\n')

  const onSubmit = (e) => {
    e.preventDefault()
    const err = validate(v)
    setErrors(err)
    if (Object.keys(err).length) {
      const first = Object.keys(err)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    setStatus('sending')
    setTimeout(() => {
      const subject = `Enquiry: ${v.service}`
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        summary()
      )}`
      setStatus('sent')
    }, 600)
  }

  if (status === 'sent') {
    return (
      <div className="rounded-2xl border border-forest-200 bg-forest-50 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-forest-600" aria-hidden="true" />
        <h3 className="mt-4 text-2xl text-forest-900">Thank you, {v.name.split(' ')[0]}.</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink/70">
          Your email app should now be open with your enquiry ready to send to {SITE.email}. Please press send there to
          complete it. If it did not open, you can send the same details on WhatsApp.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Btn href={waLink(summary())} external arrow={false}>
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send on WhatsApp
          </Btn>
          <Btn
            variant="outline"
            arrow={false}
            onClick={() => {
              setV(initial)
              setStatus('idle')
            }}
          >
            New enquiry
          </Btn>
        </div>
      </div>
    )
  }

  const inv = (k) => ({
    'aria-invalid': errors[k] ? 'true' : 'false',
    'aria-describedby': errors[k] ? `f-${k}-err` : undefined,
  })

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Contact form">
      <Field label="Full name" id="f-name" error={errors.name} required>
        <input id="f-name" className="field" autoComplete="name" value={v.name} onChange={set('name')} {...inv('name')} />
      </Field>
      <Field label="Company" id="f-company">
        <input id="f-company" className="field" autoComplete="organization" value={v.company} onChange={set('company')} />
      </Field>
      <Field label="Email" id="f-email" error={errors.email} required>
        <input
          id="f-email"
          type="email"
          className="field"
          autoComplete="email"
          value={v.email}
          onChange={set('email')}
          {...inv('email')}
        />
      </Field>
      <Field label="Phone" id="f-phone" error={errors.phone}>
        <input
          id="f-phone"
          type="tel"
          className="field"
          autoComplete="tel"
          value={v.phone}
          onChange={set('phone')}
          {...inv('phone')}
        />
      </Field>
      <div className="sm:col-span-2">
        <Field label="What do you need?" id="f-service" error={errors.service} required>
          <select id="f-service" className="field" value={v.service} onChange={set('service')} {...inv('service')}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other enquiry">Other enquiry</option>
          </select>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="Message" id="f-message" error={errors.message} required>
          <textarea
            id="f-message"
            rows={5}
            className="field resize-y"
            placeholder="What do you need, in what quantity, and by when?"
            value={v.message}
            onChange={set('message')}
            {...inv('message')}
          />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Btn type="submit" disabled={status === 'sending'} arrow={false} className="w-full sm:w-auto">
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Preparing…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" /> Send enquiry
            </>
          )}
        </Btn>
      </div>
    </form>
  )
}
