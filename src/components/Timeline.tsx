import type { Education } from '../types'
import { Reveal } from './ui/Reveal'

export function Timeline({ items }: { items: Education[] }) {
  return (
    <ol className="relative ml-1.5 border-l border-line">
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 120} className="relative mb-6 pl-8 last:mb-0">
          <span
            className="absolute top-6 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg"
            aria-hidden="true"
          />
          <div className="card p-5 transition-colors hover:border-accent/30">
            <p className="font-mono text-xs text-accent-soft">{item.period}</p>
            <h4 className="mt-1.5 text-lg font-semibold text-white">{item.title}</h4>
            <p className="text-sm text-ink/80">{item.institution}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  )
}
