// Contrato de datos — specs 001 §6, 002 §3 y 003 §3

export type SkillCategory = 'Backend' | 'Frontend' | 'Bases de datos' | 'Testing' | 'DevOps' | 'Prácticas' | 'IA aplicada'

export type ProjectCategory = 'Full Stack' | 'Frontend' | 'Backend'

export interface Education {
  period: string
  title: string
  institution: string
  description: string
}

export interface Experience {
  role: string
  org: string
  context: string
  /** Opcional: si no se conoce, no se muestra */
  period?: string
  location: string
  current?: boolean
  highlights: string[]
  tech: string[]
}

export interface Skill {
  name: string
  category: SkillCategory
}

export interface Project {
  title: string
  subtitle?: string
  description: string
  /** Captura del sitio (import de src/assets/projects) */
  image?: string
  tags: string[]
  category: ProjectCategory
  featured?: boolean
  repoUrl?: string
  demoUrl?: string
  /** Publicación o video donde se presenta el producto */
  presentationUrl?: string
}

export interface Profile {
  name: string
  initials: string
  role: string
  headline: string
  tagline: string
  location: string
  email: string
  avatarUrl?: string
  available?: boolean
  socials: {
    github: string
    linkedin?: string
    /** Formato internacional sin "+", ej. 5493511234567 */
    whatsapp?: string
    whatsappMessage?: string
  }
  bio: string[]
  interests: string[]
  softSkills: string[]
  experience: Experience[]
  education: Education[]
  skills: Skill[]
  projects: Project[]
}
