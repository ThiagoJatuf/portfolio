import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const TYPE_MS = 70
const DELETE_MS = 35
const HOLD_MS = 1800

/** RF-02: escribe y borra cada texto de `words` en bucle. Con reduced motion devuelve el primero. */
export function useTypewriter(words: string[]): string {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced || words.length === 0) return
    const word = words[index % words.length]

    let delay = deleting ? DELETE_MS : TYPE_MS
    if (!deleting && length === word.length) delay = HOLD_MS

    const id = window.setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true)
      } else if (deleting && length === 0) {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else {
        setLength((l) => l + (deleting ? -1 : 1))
      }
    }, delay)
    return () => window.clearTimeout(id)
  }, [reduced, words, index, length, deleting])

  if (reduced) return words[0] ?? ''
  return words[index % words.length]?.slice(0, length) ?? ''
}
