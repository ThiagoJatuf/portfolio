import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
}

/** RF-15: sección con título simple alineado a la izquierda y bajada en gris. */
export function Section({ id, title, subtitle, children }: SectionProps) {
  const titleId = `${id}-title`
  return (
    <section id={id} aria-labelledby={titleId} className="py-12 sm:py-14">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="mb-8">
          <h2 id={titleId} className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            {title}
          </h2>
          {subtitle && <p className="mt-2 max-w-2xl text-muted">{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
