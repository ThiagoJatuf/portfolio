# Tareas — Spec 001 Portfolio

Leyenda: `[ ]` pendiente · `[x]` hecha · `(RF-xx)` requisito que cubre

## Fase 0 — Setup
- [x] T01 Scaffold de Vite + React + TS, Tailwind v4, limpieza del template
- [x] T02 Tokens de diseño en `index.css`, fuente, `lang="es"`, meta SEO/OG, favicon (RNF-02)
- [x] T03 `types.ts` + `data/profile.ts` con los datos reales (RNF-05)

## Fase 1 — Base
- [x] T04 Hooks: `usePrefersReducedMotion`, `useActiveSection`, `useTypewriter` (el reveal quedó como componente `Reveal`)
- [x] T05 UI base: `SectionHeader`, `Reveal`, `Icons` (RF-08)
- [x] T06 `Navbar` con scroll spy y menú mobile (RF-01)

## Fase 2 — Secciones
- [x] T07 `Hero` + `CodeCard` (RF-02)
- [x] T08 `About` + `Timeline` (RF-03)
- [x] T09 `Skills` agrupadas por categoría (RF-04)
- [x] T10 `Projects` + `ProjectCard` con filtros (RF-05)
- [x] T11 `Contact` con copiar email (RF-06)
- [x] T12 `Footer` (RF-07)

## Fase 3 — Verificación
- [x] T13 Build y lint limpios
- [x] T14 QA responsive (375 / 768 / 1280) y por teclado, reduced motion
- [x] T15 README con instrucciones de desarrollo, cómo editar el contenido y el deploy

## Notas de QA (T14)
- Sin scroll horizontal en 375px y 1280px (se corrigió el desborde de las tarjetas de Contacto con `min-w-0`).
- Menú mobile: abre, cierra con `Esc` y se cierra al elegir un link; `aria-expanded` correcto.
- El scroll spy marca la sección activa; todos los links externos llevan `rel="noopener noreferrer"`.
- Bundle JS: ~77 KB gzip (objetivo < 150 KB).
- Pendiente manual: correr Lighthouse sobre el deploy de Netlify.
