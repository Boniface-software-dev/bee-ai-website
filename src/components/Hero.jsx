import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="dot-grid absolute inset-0 -z-10 opacity-70" />
      <div className="absolute -top-32 left-1/4 -z-10 h-96 w-96 animate-drift rounded-full bg-electric/20 blur-3xl" />
      <div className="absolute right-0 top-24 -z-10 h-[28rem] w-[28rem] animate-pulse-glow rounded-full bg-sky-500/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-900/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-electric" />
            Remote-first AI automation agency
          </span>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Automate Smarter.{' '}
            <span className="gradient-text">Grow Faster.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70 lg:mx-0">
            An international AI automation agency helping businesses save time,
            streamline operations and grow using intelligent automation.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-7 py-3.5 font-semibold text-navy-900 shadow-[0_0_30px_rgba(255,214,10,0.35)] transition-all hover:-translate-y-0.5 hover:bg-electric-hover"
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

        <div className="relative flex justify-center">
          <div className="absolute inset-0 m-auto h-72 w-72 animate-pulse-glow rounded-full bg-electric/25 blur-3xl" />
          <img
            src="/bee.svg"
            alt="BEE AI Automation Agency logo"
            width="320"
            height="320"
            className="relative h-64 w-64 animate-float drop-shadow-[0_0_40px_rgba(255,214,10,0.35)] md:h-80 md:w-80"
          />
        </div>
      </div>
    </section>
  )
}