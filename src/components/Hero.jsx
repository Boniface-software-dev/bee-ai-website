import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.07)_1px,transparent_0)] [background-size:24px_24px]" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-28 text-center md:py-36">
        <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80">
          <span className="h-2 w-2 rounded-full bg-electric" />
          International AI automation agency
        </span>

        <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Automate Smarter. <span className="text-electric">Grow Faster.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-white/70">
          An international AI automation agency helping businesses save time,
          streamline operations and grow using intelligent automation.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-7 py-3.5 font-semibold text-navy-900 transition-colors hover:bg-electric-hover"
          >
            Book a free call <ArrowUpRight size={18} />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition-colors hover:border-electric hover:text-electric"
          >
            Explore services
          </Link>
        </div>
      </div>
    </section>
  )
}