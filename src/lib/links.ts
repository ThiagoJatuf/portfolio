import type { Profile } from '../types'

/** RF-12: link a WhatsApp con mensaje predefinido, o undefined si no hay número. */
export function whatsappUrl(profile: Profile): string | undefined {
  const { whatsapp, whatsappMessage } = profile.socials
  if (!whatsapp) return undefined
  const text = whatsappMessage ? `?text=${encodeURIComponent(whatsappMessage)}` : ''
  return `https://wa.me/${whatsapp}${text}`
}
