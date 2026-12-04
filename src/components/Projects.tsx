import { useState } from 'react'
import type { Project, ProjectCategory } from '../types'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

type Filter = 'Todos' | ProjectCategory

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('Todos')

  // Las categorías se derivan de los datos (RF-05); los filtros solo aparecen con 2 o más.
  const categories = [...new Set(projects.map((p) => p.category))]
  const filters: Filter[] = ['Todos', ...categories]

  const visible = projects
    .filter((p) => filter === 'Todos' || p.category === filter)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

  return (
    <section id="proyectos" aria-labelledby="projects-title" className="py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          id="projects-title"
          index="03"
          label="Proyectos"
          title="Trabajo seleccionado"
          subtitle="Proyectos reales y académicos donde trabajé de punta a punta, del backend al deploy."
        />

        {categories.length > 1 && (
          <div role="group" aria-label="Filtrar proyectos" className="mb-8 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-md px-4 py-2 font-mono text-sm transition-colors ${
                  filter === f ? 'bg-accent text-[#04120c]' : 'border border-line text-muted hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        <ul className="grid gap-5 md:grid-cols-2">
          {visible.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
