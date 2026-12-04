import type { SVGProps } from 'react'

/**
 * Monograma TJ (geometría del SVG original del autor).
 * Los colores salen de los tokens del tema para replicar sus dos versiones:
 * claro → fondo #FFFFFF, T #0F172A, J #2563EB · oscuro → fondo #0D152A, T blanca, J azul claro.
 */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" width={36} height={36} aria-hidden="true" focusable="false" {...props}>
      <rect x="1" y="1" width="118" height="118" rx="28" fill="var(--logo-bg)" stroke="var(--line)" strokeWidth="2" />
      <path d="M24 34H96M42 34V88" fill="none" stroke="var(--heading)" strokeWidth="12" />
      <path d="M78 40V71C78 82 71 87 59 87" fill="none" stroke="var(--accent)" strokeWidth="12" />
    </svg>
  )
}
