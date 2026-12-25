import ToolLogo from './ToolLogo.jsx'
import { tools } from '../data/tools.js'

export default function ToolsStrip() {
  // Repeat the list so the scrolling loop looks seamless
  const loop = [...tools, ...tools]

  return (
    <section className="border-y border-white/10 bg-navy-800/30 py-8">
      <p className="mb-6 text-center text-sm uppercase tracking-widest text-white/50">
        Tools we build with
      </p>
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee">
          {loop.map((tool, i) => (
            <div
              key={`${tool.name}-${i}`}
              className="flex shrink-0 items-center gap-3 pr-12 text-white/80"
            >
              <ToolLogo tool={tool} />
              <span className="whitespace-nowrap font-semibold">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}