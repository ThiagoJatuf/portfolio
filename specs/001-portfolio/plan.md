# Plan técnico — Spec 001 Portfolio

## Stack
| Capa | Elección | Motivo |
|---|---|---|
| Build | **Vite** | Dev server rápido, build estático |
| UI | **React 19 + TypeScript (strict)** | Elegido por el autor; componentes reutilizables |
| Estilos | **Tailwind CSS v4** (`@tailwindcss/vite`) | Utilidades, tema con variables CSS y sin CSS muerto |
| Íconos | SVG inline propios (GitHub, LinkedIn, mail) + emojis | Cero dependencias extra (Constitución §V) |
| Lint | oxlint (template actual de Vite) | Calidad, muy rápido |
| Deploy | **Netlify** (`netlify.toml`, publica `dist/`) | Gratis, con deploy automático desde GitHub |

Sin librerías de animación: CSS + `IntersectionObserver` alcanzan.

## Estructura
```
src/
  main.tsx, App.tsx, index.css
  types.ts                 # contrato de datos (spec §6)
  data/profile.ts          # ÚNICA fuente de contenido
  hooks/
    useTypewriter.ts       # RF-02
    useActiveSection.ts    # RF-01 scroll spy
    usePrefersReducedMotion.ts
  components/
    Navbar.tsx  Hero.tsx  CodeCard.tsx  About.tsx  Timeline.tsx
    Skills.tsx  Projects.tsx  ProjectCard.tsx  Contact.tsx  Footer.tsx
    ui/ SectionHeader.tsx  Reveal.tsx (RF-08, IntersectionObserver)  Icons.tsx
```

## Diseño visual (tokens)
- Fondo `#0f0f1e`, superficies `#16162a` / `#1e1e36`, bordes `white/10`.
- Acento: gradiente violeta → rosa (`#8b5cf6` → `#ec4899`).
- Texto `#e5e7eb`, secundario `#9ca3af`.
- Fuente: Inter (sistema como fallback); monospace para la CodeCard.
- Radio `1rem`, glow sutil del acento en hover.

## Decisiones clave
1. **Scroll spy** con un `IntersectionObserver` sobre cada `section[id]` (rootMargin `-50% 0px -50% 0px`).
2. **Typewriter** como hook puro (`roles[]` → string actual), con un `setTimeout` encadenado; con reduced motion devuelve `roles[0]`.
3. **Filtro de proyectos** con estado local; las categorías se derivan de los datos.
4. **CodeCard** se genera desde `profile` para que no haya duplicación.
5. **SEO** en `index.html` (meta y OG estáticos).

## Verificación
- `npm run build` y `npm run lint` sin errores.
- Revisión manual en 375px, 768px y 1280px (Playwright, con screenshots).
- Lighthouse sobre `npm run preview`.
