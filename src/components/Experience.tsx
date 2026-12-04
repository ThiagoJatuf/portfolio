import type { Experience as ExperienceItem } from '../types'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/SectionHeader'

/** RF-16: línea de tiempo de experiencia. */
export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <Section id="experiencia" title="Experiencia">
      <ol className="relative ml-1.5 border-l border-line">
        {items.map((item) => (
          <Reveal as="li" key={item.org} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
            <span
              className="absolute top-3 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg"
              aria-hidden="true"
            />

            <div className="flex gap-4">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-sm font-bold text-heading"
                aria-hidden="true"
              >
                {item.org.charAt(0)}
              </span>
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-2 font-semibold text-heading">
                  {item.role}
                  {item.current && (
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">Actual</span>
                  )}
                </h3>
                <p className="text-sm font-medium text-ink">{item.org}</p>
                <p className="text-sm text-muted italic">{item.context}</p>
                <p className="text-sm text-muted">{[item.period, item.location].filter(Boolean).join(' · ')}</p>
              </div>
            </div>

            <h4 className="eyebrow mt-6 mb-3">Responsabilidades e impacto</h4>
            <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed">
              {item.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="shrink-0 text-accent" aria-hidden="true">
                    →
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <h4 className="eyebrow mt-6 mb-3">Tecnologías</h4>
            <ul className="flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <li key={t} className="chip text-xs">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
