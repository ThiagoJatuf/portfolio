import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import { MenuIcon } from './ui/Icons'

const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'skills', label: 'Skills' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
]
const IDS = NAV_LINKS.map((l) => l.id)

export function Navbar({ name }: { name: string }) {
  const active = useActiveSection(IDS)
  // "Thiago Uriel Jatuf" -> "thiago.jatuf"
  const parts = name.toLowerCase().split(' ')
  const handle = parts.length > 1 ? `${parts[0]}.${parts[parts.length - 1]}` : parts[0]
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = (id: string) =>
    `relative rounded-md px-3 py-2 text-sm transition-colors ${
      active === id ? 'text-white' : 'text-muted hover:text-white'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-line bg-bg/70 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" aria-label={`${name}, ir al inicio`} className="group font-mono text-base font-medium">
          <span className="text-accent-soft">&lt;</span>
          <span className="text-white transition-colors group-hover:text-accent-soft">{handle}</span>
          <span className="text-accent-soft"> /&gt;</span>
        </a>

        <ul className="hidden gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={linkClass(l.id)} aria-current={active === l.id ? 'true' : undefined}>
                {l.label}
                {active === l.id && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-accent-soft" aria-hidden="true" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-md p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          <MenuIcon open={open} />
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="flex flex-col gap-1 px-5 pb-4 md:hidden">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`block ${linkClass(l.id)} ${active === l.id ? 'bg-white/5' : ''}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
