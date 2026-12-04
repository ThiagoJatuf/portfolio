import type { Education as EducationItem } from '../types'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/SectionHeader'

/** RF-15: formación en tarjetas. */
export function Education({ items }: { items: EducationItem[] }) {
  return (
    <Section id="formacion" title="Formación">
      <ul className="grid gap-5 md:grid-cols-2">
        {items.map((e) => (
          <Reveal as="li" key={e.title} className="flex gap-4 rounded-xl border border-line bg-surface p-5">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-xs font-bold text-accent"
              aria-hidden="true"
            >
              {e.institution.split(' ')[0]}
            </span>
            <div>
              <h3 className="font-semibold text-heading">{e.title}</h3>
              <p className="text-sm text-ink">{e.institution}</p>
              <p className="text-sm text-muted">{e.period}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{e.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
