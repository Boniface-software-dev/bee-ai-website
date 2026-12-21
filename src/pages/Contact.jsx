import { useState } from 'react'
import { Mail, MapPin, CheckCircle2, AlertCircle, Send } from 'lucide-react'
import { services } from '../data/services.js'
import Seo from '../components/Seo.jsx'

      <Seo
        title="Contact"
        description="Book a free consultation with BEE AI Automation Agency, based in Nairobi, Kenya, serving clients locally and internationally."
        path="/contact"
      />
      
const initialForm = {
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
  website: '', // honeypot: hidden from people, filled in only by spam bots
}

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-navy-900 px-4 py-3 text-white placeholder-white/40 outline-none transition-colors focus:border-electric ${
    hasError ? 'border-red-400' : 'border-white/15'
  }`

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (values.message.trim().length < 10)
    errors.message = 'Please tell us a little more (at least 10 characters).'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // Spam bots fill the hidden field. Pretend success and send nothing.
    if (form.website) {
      setStatus('success')
      return
    }

    if (!endpoint) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          service: form.service,
          message: form.message.trim(),
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      setForm(initialForm)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 pt-24">
      <div className="grid gap-16 lg:grid-cols-5">
        {/* Left: contact details */}
        <div className="lg:col-span-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-electric">Contact</p>
          <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight">
            Let's discuss your <span className="text-electric">automation</span>
          </h1>
          <p className="mt-6 text-lg text-white/70">
            Tell us about your business and where time is being lost. We'll respond with next steps and offer a free consultation.
          </p>

          <ul className="mt-12 space-y-6">
            <li className="flex items-start gap-4">
              <Mail className="mt-1 shrink-0 text-electric" size={22} />
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:beeaiautomationagency@gmail.com" className="text-white/70 hover:text-electric">
                  beeaiautomationagency@gmail.com
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <MapPin className="mt-1 shrink-0 text-electric" size={22} />
              <div>
                                <p className="font-semibold">Based in</p>
                <p className="text-white/70">
                  Nairobi, Kenya. Remote-first, serving businesses in Kenya and internationally.
                </p>
                <p className="mt-2 text-sm text-white/50">
                  Consultations, demonstrations and support are held online by appointment.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Right: form */}
        <div className="rounded-3xl border border-white/10 bg-navy-800/60 p-8 md:p-10 lg:col-span-3">
          {status === 'success' ? (
            <div className="flex flex-col items-start gap-4 py-10">
              <CheckCircle2 className="text-electric" size={48} />
              <h2 className="text-2xl font-bold">Thank you. Your enquiry has been sent.</h2>
              <p className="text-white/70">
                We'll review your details and get back to you to arrange a free consultation.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-4 font-semibold text-electric hover:text-electric-hover"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">
                    Full name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass(errors.name)}
                    placeholder="Jane Doe"
                    autoComplete="name"
                  />
                  {errors.name && <p className="mt-2 text-sm text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass(errors.email)}
                    placeholder="jane@company.com"
                    autoComplete="email"
                  />
                  {errors.email && <p className="mt-2 text-sm text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="company" className="mb-2 block text-sm font-medium">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className={inputClass(false)}
                    placeholder="Your company"
                    autoComplete="organization"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="mb-2 block text-sm font-medium">
                    Service you're interested in
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={inputClass(false)}
                  >
                    <option value="">Not sure yet</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  How can we help? *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={inputClass(errors.message)}
                  placeholder="Briefly describe the processes you'd like to automate."
                />
                {errors.message && <p className="mt-2 text-sm text-red-400">{errors.message}</p>}
              </div>

              {/* Honeypot field: hidden from people and screen readers */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              {status === 'error' && (
                <div className="flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-400/10 p-4 text-sm text-red-200">
                  <AlertCircle className="mt-0.5 shrink-0" size={18} />
                  <p>
                    {endpoint
                      ? 'Something went wrong while sending your enquiry. Please try again, or email us directly.'
                      : 'The enquiry form is not connected yet. Please email us directly.'}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-8 py-3.5 font-semibold text-navy-900 transition-colors hover:bg-electric-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                {status !== 'sending' && <Send size={18} />}
              </button>

              <p className="text-xs text-white/45">
                Fields marked * are required. We use your details only to respond to your enquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}