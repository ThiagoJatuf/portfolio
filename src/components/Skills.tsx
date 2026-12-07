import type { Skill, SkillCategory } from '../types'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/SectionHeader'

const ORDER: SkillCategory[] = ['Backend', 'Frontend', 'Bases de datos', 'Testing', 'DevOps', 'Prácticas', 'IA aplicada']

/** RF-15: stack en columnas por categoría. */
export function Skills({ skills }: { skills: Skill[] }) {
  const groups = ORDER.map((category) => ({
    category,
    items: skills.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0)

  return (
    <Section id="stack" title="Stack" subtitle="Tecnologías, herramientas y prácticas con las que trabajo.">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, gi) => (
          <Reveal key={g.category} delay={gi * 60}>
            <h3 className="eyebrow mb-3">{g.category}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s.name} className="chip">
                  {s.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
