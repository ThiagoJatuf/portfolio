import { useEffect, useState } from 'react'
import { whatsappUrl } from '../lib/links'
import type { Profile } from '../types'
import { CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon, WhatsAppIcon } from './ui/Icons'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/SectionHeader'

const rowLink = 'btn-secondary px-4 py-2.5 text-sm'

/** RF-18: lista de contactos con botones con borde. */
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

  return (
    <Section
      id="contacto"
      title="Hablemos"
      subtitle="¿Tenés un proyecto en mente o una oportunidad laboral? Estoy disponible para nuevos desafíos."
    >
      <Reveal className="flex flex-col items-start gap-3">
        <div className="flex max-w-full flex-wrap gap-2">
          <a href={`mailto:${profile.email}`} className={`${rowLink} min-w-0`}>
            <MailIcon width={16} height={16} className="shrink-0" />
            <span className="truncate">{profile.email}</span>
          </a>
          <button type="button" onClick={copyEmail} className={rowLink} aria-label="Copiar email">
            <CopyIcon width={16} height={16} />
            {copied ? '¡Copiado!' : 'Copiar'}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Email copiado al portapapeles' : ''}
          </span>
        </div>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={rowLink}>
            <WhatsAppIcon width={16} height={16} /> WhatsApp
          </a>
        )}
        {profile.socials.linkedin && (
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className={rowLink}>
            <LinkedInIcon width={16} height={16} /> LinkedIn
          </a>
        )}
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className={rowLink}>
          <GitHubIcon width={16} height={16} /> GitHub
        </a>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
          <PinIcon width={16} height={16} /> {profile.location}
        </p>
      </Reveal>
    </Section>
  )
}
