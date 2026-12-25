import Reveal from './Reveal.jsx'
import ToolLogo from './ToolLogo.jsx'
import { tools } from '../data/tools.js'

export default function ToolsWeUse() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-electric">
          Our toolkit
        </p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          The platforms we use to build your automations
        </h2>
        <p className="mt-4 text-white/65">
          We choose the tool that fits each project, whether that's a visual builder, a self-hosted platform or a Microsoft 365 setup.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool, i) => (
          <Reveal key={tool.name} delay={i * 100}>
            <article className="flex h-full gap-5 rounded-2xl border border-white/10 bg-navy-800/60 p-8 transition-all hover:-translate-y-1 hover:border-electric/60 hover:shadow-[0_0_30px_rgba(255,214,10,0.12)]">
              <ToolLogo tool={tool} size="lg" />
              <div>
                <h3 className="text-xl font-semibold">{tool.name}</h3>
                <p className="mt-2 text-white/75">
                  <span className="font-medium text-white">Best for:</span> {tool.bestFor}
                </p>
                <p className="mt-2 text-white/65">
                  <span className="font-medium text-white">Integrations:</span> {tool.integrations}
                </p>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-sm font-semibold text-electric hover:text-electric-hover"
                >
                  Visit {tool.name} ↗
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}