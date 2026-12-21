import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio.js'
import Seo from '../components/Seo.jsx'

    <Seo
        title="Portfolio"
        description="Demonstrations of AI automation for sales, operations, research and customer support, from BEE AI Automation Agency."
        path="/portfolio"
    />

export default function Portfolio() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-electric">
          Portfolio
        </p>
        <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
          Projects and <span className="text-electric">Demonstrations</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
          See how intelligent automation can work in practice across sales, operations, research and support.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-navy-800/60 p-8 transition-colors hover:border-electric/60"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-electric/10 px-3 py-1 text-xs font-semibold text-electric">
                  {project.category}
                </span>
                <span className="text-xs uppercase tracking-widest text-white/45">
                  Demonstration
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-bold">{project.title}</h2>

              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="text-sm font-semibold text-white">The challenge</dt>
                  <dd className="mt-1 text-white/65">{project.challenge}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-white">The solution</dt>
                  <dd className="mt-1 text-white/65">{project.solution}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-white">The outcome</dt>
                  <dd className="mt-1 text-white/65">{project.outcome}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/70">Want a similar solution built for your business?</p>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-electric px-7 py-3.5 font-semibold text-navy-900 transition-colors hover:bg-electric-hover"
          >
            Request a demonstration <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}