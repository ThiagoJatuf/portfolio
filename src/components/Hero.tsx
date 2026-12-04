import { whatsappUrl } from '../lib/links'
import type { Profile } from '../types'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './ui/Icons'

const textLink = 'inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-heading'

/** RF-15: nombre grande + titular fijo a la izquierda, foto grande a la derecha. */
export function Hero({ profile }: { profile: Profile }) {
  const wa = whatsappUrl(profile)

  return (
    <section id="inicio" aria-labelledby="hero-title" className="flex items-center pt-28 pb-12 md:min-h-[78svh] md:pb-8">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-6 md:grid-cols-[1.35fr_1fr]">
        <div className="order-2 md:order-1">
          {profile.available && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Disponible para nuevos proyectos
            </p>
          )}

          <h1 id="hero-title" className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-medium text-muted">{profile.headline}</p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#proyectos" className="btn-primary px-5 py-2.5 text-sm">
              Ver proyectos
            </a>
            <a href="#contacto" className="btn-secondary px-5 py-2.5 text-sm">
              Contactame
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className={textLink}>
              <GitHubIcon width={16} height={16} /> GitHub
            </a>
            {profile.socials.linkedin && (
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className={textLink}>
                <LinkedInIcon width={16} height={16} /> LinkedIn
              </a>
            )}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={textLink}>
                <WhatsAppIcon width={16} height={16} /> WhatsApp
              </a>
            )}
          </div>
        </div>

        {profile.avatarUrl && (
          <div className="order-1 flex justify-center md:order-2 md:justify-end">
            <img
              src={profile.avatarUrl}
              alt={`Foto de ${profile.name}`}
              width={480}
              height={480}
              fetchPriority="high"
              className="aspect-square w-44 rounded-2xl border border-line object-cover shadow-sm sm:w-56 md:w-full md:max-w-[320px]"
            />
          </div>
        )}
      </div>
    </section>
  )
}
