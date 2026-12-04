import type { Profile } from '../types'
import { Timeline } from './Timeline'
import { PinIcon } from './ui/Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

function ChipList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-3 font-mono text-xs tracking-wider text-muted uppercase">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="rounded-md border border-line bg-surface-2/60 px-3 py-1.5 text-sm text-ink/90">
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function About({ profile }: { profile: Profile }) {
  return (
    <section id="sobre-mi" aria-labelledby="about-title" className="py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader id="about-title" index="01" label="Sobre mí" title="Conocé mi historia" />

        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <Reveal className="flex flex-col gap-6">
            <div className="card p-6">
              <div className="flex items-center gap-4">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`Foto de ${profile.name}`}
                    width={80}
                    height={80}
                    loading="lazy"
                    className="h-20 w-20 rounded-xl object-cover ring-1 ring-line"
                  />
                ) : (
                  <span className="flex h-20 w-20 items-center justify-center rounded-xl bg-surface-2 text-2xl font-bold">
                    {profile.initials}
                  </span>
                )}
                <div>
                  <h3 className="text-lg font-semibold text-white">{profile.name}</h3>
                  <p className="text-sm text-accent-soft">{profile.roles[0]}</p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted">
                    <PinIcon width={14} height={14} /> {profile.location}
                  </p>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
                {profile.stats.map((s) => (
                  <div key={s.label} className="bg-surface p-4">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-2xl font-bold text-white">{s.value}</dd>
                    <dd className="mt-1 text-xs leading-snug text-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="card flex flex-col gap-6 p-6">
              <ChipList title="Intereses" items={profile.interests} />
              <ChipList title="Habilidades blandas" items={profile.softSkills} />
            </div>
          </Reveal>

          <div className="flex flex-col gap-12">
            <Reveal className="card p-6 sm:p-8" delay={100}>
              <div className="space-y-4 text-lg leading-relaxed text-muted">
                {profile.bio.map((p, i) => (
                  <p key={p.slice(0, 24)} className={i === 0 ? 'text-ink' : undefined}>
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            <div>
              <Reveal as="h3" className="mb-6 font-mono text-xs tracking-wider text-muted uppercase">
                Formación
              </Reveal>
              <Timeline items={profile.education} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
