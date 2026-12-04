import { Reveal } from './Reveal'

interface SectionHeaderProps {
  index: string
  label: string
  title: string
  subtitle?: string
  id: string
}

/** RF-11: encabezado alineado a la izquierda con etiqueta mono numerada. */
export function SectionHeader({ index, label, title, subtitle, id }: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-sm text-accent-soft">
        <span>{index}</span>
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
        <span className="text-muted">{label}</span>
      </p>
      <h2 id={id} className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-lg text-muted">{subtitle}</p>}
    </Reveal>
  )
}
