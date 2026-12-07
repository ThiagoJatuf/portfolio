import type { Project } from '../types'

/** RF-17: tarjeta con captura del sitio. */
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-shadow hover:shadow-lg hover:shadow-black/5">
      <div className="aspect-video overflow-hidden border-b border-line bg-surface-2">
        {p.image ? (
          <img
            src={p.image}
            alt={`Captura de ${p.title}`}
            width={960}
            height={540}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
            <span className="text-5xl font-bold tracking-tight text-muted/40">{p.title}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-heading">{p.title}</h3>
        {p.subtitle && <p className="text-sm text-muted">{p.subtitle}</p>}
        <p className="mt-3 text-sm leading-relaxed">{p.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologías">
          {p.tags.map((t) => (
            <li key={t} className="chip text-xs">
              {t}
            </li>
          ))}
        </ul>

        {(p.demoUrl || p.repoUrl || p.presentationUrl) && (
          <div className="mt-auto flex flex-wrap gap-5 pt-5 text-sm font-medium">
            {p.presentationUrl && (
              <a href={p.presentationUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Presentación ↗<span className="sr-only"> de {p.title}</span>
              </a>
            )}
            {p.demoUrl && (
              <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Sitio ↗<span className="sr-only"> de {p.title}</span>
              </a>
            )}
            {p.repoUrl && (
              <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Repositorio ↗<span className="sr-only"> de {p.title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
