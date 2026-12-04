import { useTypewriter } from '../hooks/useTypewriter'
import { whatsappUrl } from '../lib/links'
import type { Profile } from '../types'
import { CodeCard } from './CodeCard'
import { ArrowIcon, GitHubIcon, LinkedInIcon, WhatsAppIcon } from './ui/Icons'

const iconLink =
  'rounded-lg border border-line bg-surface/60 p-2.5 text-muted backdrop-blur transition-colors hover:border-accent/50 hover:text-white'

export function Hero({ profile }: { profile: Profile }) {
  const role = useTypewriter(profile.roles)
  const wa = whatsappUrl(profile)

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative flex min-h-svh items-center pt-24 pb-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.2fr_1fr]">
        <div>
          {profile.available && (
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm text-muted backdrop-blur">
              <span className="pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              Disponible para nuevos proyectos
            </p>
          )}

          <h1 id="hero-title" className="mt-6 text-5xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-5 min-h-[3.5rem] font-mono sm:min-h-[2rem] text-lg text-accent-soft sm:text-xl">
            <span className="sr-only">{profile.roles.join(', ')}</span>
            <span aria-hidden="true">
              <span className="text-muted">&gt; </span>
              {role}
              <span className="caret" />
            </span>
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#proyectos" className="btn-primary px-5 py-3">
              Ver proyectos <ArrowIcon width={18} height={18} />
            </a>
            <a href="#contacto" className="btn-secondary px-5 py-3">
              Contactame
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
            <div className="flex gap-2">
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
                <GitHubIcon />
              </a>
              {profile.socials.linkedin && (
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
                  <LinkedInIcon />
                </a>
              )}
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={iconLink}>
                  <WhatsAppIcon />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="hidden justify-center sm:flex lg:justify-end">
          <CodeCard profile={profile} />
        </div>
      </div>

      <a
        href="#sobre-mi"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-white md:flex"
      >
        scroll
        <span className="h-10 w-px overflow-hidden bg-line" aria-hidden="true">
          <span className="block h-4 w-px animate-bounce bg-accent-soft motion-reduce:animate-none" />
        </span>
      </a>
    </section>
  )
}
