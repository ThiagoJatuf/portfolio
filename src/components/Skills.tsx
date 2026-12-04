import type { Skill, SkillCategory } from '../types'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

const ORDER: SkillCategory[] = ['Backend', 'Frontend', 'Bases de datos', 'DevOps y herramientas']

export function Skills({ skills }: { skills: Skill[] }) {
  const groups = ORDER.map((category) => ({
    category,
    items: skills.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0)

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          id="skills-title"
          index="02"
          label="Skills"
          title="Tecnologías y herramientas"
          subtitle="El stack con el que construyo aplicaciones de punta a punta."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((g, gi) => (
            <Reveal key={g.category} delay={gi * 80} className="card p-6">
              <div className="mb-5 flex items-baseline justify-between">
                <h3 className="font-semibold text-white">{g.category}</h3>
                <span className="font-mono text-xs text-muted">{String(g.items.length).padStart(2, '0')}</span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center gap-2 rounded-md border border-line bg-surface-2/60 px-3 py-2 text-sm text-ink/90 transition-colors hover:border-accent/40 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
