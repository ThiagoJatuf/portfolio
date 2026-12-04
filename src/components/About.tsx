import type { Profile } from '../types'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/SectionHeader'

/** RF-15: bio en párrafos + chips de temas. */
export function About({ profile }: { profile: Profile }) {
  const topics = [...profile.interests, ...profile.softSkills]
  return (
    <Section id="sobre-mi" title="Sobre mí">
      <Reveal className="max-w-3xl">
        <div className="space-y-4 text-[1.0625rem] leading-relaxed">
          {profile.bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Temas">
          {topics.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
