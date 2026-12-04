const YEAR = new Date().getFullYear()

export function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-sm text-muted sm:flex-row">
        <p>
          © {YEAR} {name}
        </p>
        <p className="font-mono text-xs">Hecho con React + TypeScript</p>
      </div>
    </footer>
  )
}
