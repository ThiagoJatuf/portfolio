import { useCallback, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

/**
 * RF-13: tema claro/oscuro. La clase inicial la aplica el script inline de index.html
 * (sin parpadeo); este hook lee ese estado y lo alterna, guardando la elección.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', next === 'dark')
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // almacenamiento no disponible (modo privado): el tema igual cambia en la sesión
      }
      return next
    })
  }, [])

  return { theme, toggle }
}
