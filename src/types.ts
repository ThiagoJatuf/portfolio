// Contrato de datos — ver specs/001-portfolio/spec.md §6 y specs/002-rediseno-whatsapp/spec.md §3

export type SkillCategory = 'Frontend' | 'Backend' | 'Bases de datos' | 'DevOps y herramientas'

export type ProjectCategory = 'Full Stack' | 'Frontend' | 'Backend'

export interface Stat {
  value: string
  label: string
}

export interface Education {
  period: string
  title: string
  institution: string
  description: string
}

export interface Skill {
  name: string
  category: SkillCategory
}

export interface Project {
  title: string
  subtitle?: string
  description: string
  highlights?: string[]
  tags: string[]
  category: ProjectCategory
  featured?: boolean
  repoUrl?: string
  demoUrl?: string
}

export interface Profile {
  name: string
  firstName: string
  initials: string
  roles: string[]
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
  stats: Stat[]
  interests: string[]
  softSkills: string[]
  education: Education[]
  skills: Skill[]
  projects: Project[]
}
