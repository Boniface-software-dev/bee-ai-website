import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { services } from '../data/services.js'
import ToolsWeUse from '../components/ToolsWeUse.jsx'
import Seo from '../components/Seo.jsx'
      <Seo
        title="AI Automation Services"
        description="Six AI automation services: AI agents and chatbots, workflow automation, lead generation, sales and support automation, research automation and custom AI integrations."
        path="/services"
      />
export default function Services() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-electric">
          Our services
        </p>
        <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
          AI automation solutions built for <span className="text-electric">your business</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
          Six core services, each designed to save time, streamline operations and help your business grow.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="divide-y divide-white/10 border-y border-white/10">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <article
                key={service.id}
                id={service.id}
                className="grid scroll-mt-28 gap-10 py-16 md:grid-cols-2 md:gap-16"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-electric">
                      0{index + 1}
                    </span>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric/10 text-electric">
                      <Icon size={24} />
                    </div>
                  </div>
                  <h2 className="mt-6 text-3xl font-bold">{service.title}</h2>
                  <p className="mt-4 text-lg text-white/65">{service.description}</p>
                </div>

                <ul className="flex flex-col justify-center gap-5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-0.5 shrink-0 text-electric" size={20} />
                      <span className="text-white/85">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </section>
      <ToolsWeUse />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-navy-800/60 p-10 md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-bold">Not sure which service fits?</h2>
            <p className="mt-3 max-w-xl text-white/65">
              Tell us about your processes and we'll recommend where automation will help most.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-electric px-7 py-3.5 font-semibold text-navy-900 transition-colors hover:bg-electric-hover"
          >
            Book a free call <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}