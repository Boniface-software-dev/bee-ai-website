import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Layers, TrendingUp } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import ToolsStrip from '../components/ToolsStrip.jsx'
import Reveal from '../components/Reveal.jsx'
import ServicesPreview from '../components/ServicesPreview.jsx'
import Seo from '../components/Seo.jsx'

      <Seo
        description="BEE AI Automation Agency helps businesses save time, streamline operations and grow with AI agents, workflow automation and custom AI solutions. Remote-first from Nairobi, Kenya."
        path="/"
      />
      
const benefits = [
  {
    icon: Clock,
    title: 'Save time',
    text: 'Automate repetitive work so your team can focus on the tasks that need human judgement.',
  },
  {
    icon: Layers,
    title: 'Streamline operations',
    text: 'Connect your tools and processes so information moves smoothly between departments.',
  },
  {
    icon: TrendingUp,
    title: 'Grow with intelligence',
    text: 'Use AI to respond faster, reach better prospects and scale without adding unnecessary cost.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Discover',
    text: 'We learn how your team works today and identify the processes with the most to gain.',
  },
  {
    number: '02',
    title: 'Design',
    text: 'We map the workflow and choose the right AI tools and integrations for your business.',
  },
  {
    number: '03',
    title: 'Build',
    text: 'We build, test and connect the solution to your existing systems.',
  },
  {
    number: '04',
    title: 'Optimise',
    text: 'We review results with you and refine the automation over time.',
  },
]

export default function Home() {
  return (
    <>
      <Hero />

      <ToolsStrip />

      <section className="border-y border-white/10 bg-navy-800/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon className="text-electric" size={28} />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-white/65">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <Reveal>
        <ServicesPreview />
      </Reveal>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-electric">
            How we work
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            A clear path from idea to working automation
          </h2>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="border-t border-electric/40 pt-6">
              <span className="text-sm font-bold text-electric">{step.number}</span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-white/65">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-electric p-10 text-navy-900 md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to automate your busiest processes?
            </h2>
            <p className="mt-3 max-w-xl text-navy-800">
              Book a free consultation and we'll identify where automation can save your team the most time.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Book a free call <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}