const YEAR = new Date().getFullYear()

interface FooterProps {
  name: string
  location: string
  github: string
  linkedin?: string
}

/** RF-18 */
export function Footer({ name, location, github, linkedin }: FooterProps) {
  const link = 'transition-colors hover:text-heading'
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {YEAR} {name} · {location}
        </p>
        <div className="flex gap-5">
          <a href={github} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
