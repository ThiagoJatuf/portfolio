import { useEffect, useState } from 'react'
import { whatsappUrl } from '../lib/links'
import type { Profile } from '../types'
import { CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon, WhatsAppIcon } from './ui/Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

export function Contact({ profile }: { profile: Profile }) {
  const [copied, setCopied] = useState(false)
  const wa = whatsappUrl(profile)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const socials = [
    ...(wa ? [{ href: wa, label: 'WhatsApp', handle: 'Escribime directo', Icon: WhatsAppIcon }] : []),
    ...(profile.socials.linkedin
      ? [{ href: profile.socials.linkedin, label: 'LinkedIn', handle: profile.name, Icon: LinkedInIcon }]
      : []),
    { href: profile.socials.github, label: 'GitHub', handle: profile.socials.github.replace('https://github.com/', '@'), Icon: GitHubIcon },
  ]

  return (
    <section id="contacto" aria-labelledby="contact-title" className="py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          id="contact-title"
          index="04"
          label="Contacto"
          title="¡Trabajemos juntos!"
          subtitle="¿Tenés un proyecto en mente o una oportunidad laboral? Estoy disponible para nuevos desafíos."
        />

        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="card flex min-w-0 flex-col gap-6 p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-accent-soft">
                <MailIcon />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs text-muted">Email</p>
                <a href={`mailto:${profile.email}`} className="block truncate font-medium text-white hover:text-accent-soft">
                  {profile.email}
                </a>
              </div>
              <button type="button" onClick={copyEmail} className="btn-secondary shrink-0 px-3 py-2 text-xs">
                <CopyIcon width={14} height={14} />
                {copied ? '¡Copiado!' : 'Copiar'}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email copiado al portapapeles' : ''}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-accent-soft">
                <PinIcon />
              </span>
              <div>
                <p className="font-mono text-xs text-muted">Ubicación</p>
                <p className="font-medium text-white">{profile.location}</p>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 px-5 py-3">
                  <WhatsAppIcon width={18} height={18} /> Escribime por WhatsApp
                </a>
              )}
              <a href={`mailto:${profile.email}`} className="btn-secondary flex-1 px-5 py-3">
                <MailIcon width={18} height={18} /> Enviame un email
              </a>
            </div>
          </Reveal>

          <Reveal className="card flex min-w-0 flex-col gap-3 p-6 sm:p-8" delay={100}>
            <h3 className="mb-1 font-mono text-xs tracking-wider text-muted uppercase">Seguime en</h3>
            {socials.map(({ href, label, handle, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-lg border border-line bg-surface-2/50 p-4 transition-colors hover:border-accent/40"
              >
                <Icon width={22} height={22} className="text-muted transition-colors group-hover:text-accent-soft" />
                <div className="min-w-0">
                  <p className="font-medium text-white">{label}</p>
                  <p className="truncate text-sm text-muted">{handle}</p>
                </div>
              </a>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
