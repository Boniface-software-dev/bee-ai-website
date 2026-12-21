import { Link } from 'react-router-dom'
import { ArrowUpRight, Lightbulb, ShieldCheck, Handshake, Globe } from 'lucide-react'
import Seo from '../components/Seo.jsx'

      <Seo
        title="About"
        description="Learn about BEE AI Automation Agency, a remote-first AI automation agency based in Nairobi, Kenya, serving clients locally and internationally."
        path="/about"
      />
      
const pillars = [
  {
    icon: Lightbulb,
    title: 'Practical AI',
    text: 'We focus on automation that solves real business problems, not technology for its own sake.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear, responsible delivery',
    text: 'We explain what we build, how it works and where human oversight belongs.',
  },
  {
    icon: Handshake,
    title: 'Long-term partnership',
    text: 'We measure results, refine what we build and grow alongside your business.',
  },
  {
    icon: Globe,
    title: 'International reach',
    text: 'We operate remotely from Nairobi, Kenya, and work with businesses in Kenya and across borders, adapting to different markets and ways of working.',  },
]

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-electric">
          About BEE
        </p>
        <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
          We help businesses <span className="text-electric">work smarter</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
          BEE AI Automation Agency designs and builds intelligent automation that saves time, streamlines operations and supports growth.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-3xl font-bold">Our story</h2>
        </div>
        <div className="space-y-5 text-lg text-white/70">
          <p>
            BEE was built on a simple belief: many businesses lose hours every week to tasks that technology could handle, and the tools to fix this are now within reach of companies of every size.
          </p>
          <p>
            We work as a partner rather than a vendor. We start by understanding how your team operates, design solutions that fit your existing tools, and then build, test and refine them with you.
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-navy-800/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-electric">
              What we stand for
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Principles behind every project
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-navy-900/60 p-8">
                <Icon className="text-electric" size={28} />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">Let's talk about your automation goals</h2>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-electric px-7 py-3.5 font-semibold text-navy-900 transition-colors hover:bg-electric-hover"
        >
          Book a free call <ArrowUpRight size={18} />
        </Link>
      </section>
    </>
  )
}