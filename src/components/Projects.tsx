import { useState } from 'react'
import type { Project, ProjectCategory } from '../types'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/SectionHeader'

type Filter = 'Todos' | ProjectCategory

export function Projects({ projects, githubUrl }: { projects: Project[]; githubUrl: string }) {
  const [filter, setFilter] = useState<Filter>('Todos')

  // Las categorías se derivan de los datos (RF-05); los filtros solo aparecen con 2 o más.
  const categories = [...new Set(projects.map((p) => p.category))]
  const filters: Filter[] = ['Todos', ...categories]

  const visible = projects
    .filter((p) => filter === 'Todos' || p.category === filter)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

  return (
    <Section id="proyectos" title="Proyectos" subtitle="Proyectos reales y académicos en los que trabajé desde el diseño hasta el despliegue.">
      {categories.length > 1 && (
        <div role="group" aria-label="Filtrar proyectos" className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                filter === f ? 'bg-accent text-on-accent' : 'border border-line text-muted hover:text-heading'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <ul className="grid gap-6 sm:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 100}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </ul>

      <p className="mt-8 text-center">
        <a
          href={`${githubUrl}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted transition-colors hover:text-heading"
        >
          Ver todo en GitHub →
        </a>
      </p>
    </Section>
  )
}
