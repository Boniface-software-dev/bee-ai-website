import { useState } from 'react'

export default function ToolLogo({ tool, size = 'md' }) {
  const [failed, setFailed] = useState(false)
  const box = size === 'lg' ? 'h-14 w-14' : 'h-10 w-10'

  if (failed) {
    return (
      <div
        className={`${box} flex shrink-0 items-center justify-center rounded-xl bg-electric/15 text-sm font-bold text-electric`}
      >
        {tool.name.slice(0, 2).toUpperCase()}
      </div>
    )
  }

  return (
    <div className={`${box} flex shrink-0 items-center justify-center rounded-xl bg-white p-1.5`}>
      <img
        src={tool.logo}
        alt={`${tool.name} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  )
}