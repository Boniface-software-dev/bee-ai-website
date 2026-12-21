import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services.js'

export default function ServicesPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-electric">
          Our services
        </p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Intelligent automation for every part of your business
        </h2>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <article
              key={service.id}
              className="group rounded-2xl border border-white/10 bg-navy-800/60 p-8 transition-colors hover:border-electric/60"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric/10 text-electric">
                <Icon size={24} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-white/65">{service.description}</p>
            </article>
          )
        })}
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 font-semibold text-electric hover:text-electric-hover"
        >
          View all services <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  )
}