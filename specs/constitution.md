# Constitución del proyecto — Portfolio Thiago Uriel Jatuf

Principios no negociables que guían todas las decisiones de spec, plan e implementación.

## I. Contenido separado de la presentación
Todo el contenido personal (bio, formación, skills, proyectos, links) vive en **un único módulo de datos tipado** (`src/data/profile.ts`). Los componentes nunca tienen texto personal hardcodeado. Actualizar el portfolio = editar datos, no componentes.

## II. Spec primero
Ninguna funcionalidad se implementa sin estar descrita en `spec.md` con criterios de aceptación. Si la implementación necesita desviarse, primero se actualiza la spec.

## III. Accesible por defecto
- HTML semántico (`header`, `nav`, `main`, `section`, `footer`).
- Contraste mínimo WCAG AA, foco visible, navegable por teclado.
- Animaciones respetan `prefers-reduced-motion`.
- Imágenes con `alt`; emojis decorativos con `aria-hidden`.

## IV. Responsive mobile-first
Funciona desde 360px hasta escritorio ancho. Sin scroll horizontal en ningún breakpoint.

## V. Liviano y estático
Sitio 100% estático (sin backend). Sin dependencias innecesarias: React, Tailwind y nada más salvo justificación en `plan.md`. Objetivo Lighthouse ≥ 90 en Performance, Accessibility, Best Practices y SEO.

## VI. Tipado estricto y calidad
TypeScript en modo `strict`. El build (`npm run build`) y el lint (`npm run lint`) deben pasar sin errores antes de cada commit.

## VII. Commits pequeños y trazables
Cada commit referencia la tarea de `tasks.md` que implementa (ej. `feat(hero): T07 efecto de tipeo`).
