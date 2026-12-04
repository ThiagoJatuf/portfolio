import type { Project } from '../types'
import { ExternalIcon, GitHubIcon } from './ui/Icons'

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card group flex h-full flex-col p-6 transition-colors hover:border-accent/30 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-lg font-semibold text-accent-soft"
          aria-hidden="true"
        >
          {p.title.charAt(0)}
        </span>
        <div className="flex flex-wrap justify-end gap-2 font-mono text-xs">
          <span className="rounded-md border border-line px-2.5 py-1 text-muted">{p.category}</span>
          {p.featured && <span className="rounded-md bg-accent/10 px-2.5 py-1 text-accent-soft">Destacado</span>}
        </div>
      </div>

      <h3 className="mt-5 text-xl font-semibold text-white">{p.title}</h3>
      {p.subtitle && <p className="mt-0.5 text-sm text-accent-soft">{p.subtitle}</p>}
      <p className="mt-3 leading-relaxed text-muted">{p.description}</p>

      {p.highlights && (
        <ul className="mt-5 space-y-2 text-sm text-ink/80">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tecnologías">
        {p.tags.map((t) => (
          <li key={t} className="rounded bg-white/5 px-2 py-1 font-mono text-xs text-muted">
            {t}
          </li>
        ))}
      </ul>

      {(p.repoUrl || p.demoUrl) && (
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {p.demoUrl && (
            <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary px-4 py-2 text-sm">
              <ExternalIcon width={16} height={16} /> Ver sitio
              <span className="sr-only"> de {p.title}</span>
            </a>
          )}
          {p.repoUrl && (
            <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary px-4 py-2 text-sm">
              <GitHubIcon width={16} height={16} /> Código
              <span className="sr-only"> de {p.title}</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}
