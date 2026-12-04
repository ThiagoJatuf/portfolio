<div align="center">

# &lt;thiago.jatuf /&gt;

**Portfolio personal de Thiago Uriel Jatuf, desarrollador Full Stack**
Estudiante de la Tecnicatura Universitaria en Programación, UTN FRC

[**Ver sitio en vivo**](https://portfolio-thiago-jatuf.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/thiago-uriel-jatuf-b0b208364/) · [GitHub](https://github.com/ThiagoJatuf)

![React](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0b1120?logo=tailwindcss&logoColor=38bdf8)
![Netlify](https://img.shields.io/badge/Netlify-00ad9f?logo=netlify&logoColor=white)

</div>

<p align="center">
  <img src="docs/screenshot-desktop.png" alt="Portfolio en escritorio, modo claro" width="72%" />
  &nbsp;
  <img src="docs/screenshot-mobile.png" alt="Portfolio en mobile" width="22%" />
</p>
<p align="center">
  <img src="docs/screenshot-desktop-dark.png" alt="Portfolio en escritorio, modo oscuro" width="72%" />
</p>

## Sobre el proyecto

Sitio de una sola página para presentar mi perfil como desarrollador: quién soy, mi formación, el stack con el que trabajo y los proyectos que construí, con formas directas de contactarme.

Lo desarrollé con **Spec-Driven Development (SDD)**: cada funcionalidad se especificó con requisitos y criterios de aceptación **antes** de escribir código (ver [Metodología](#metodología-spec-driven-development)).

## Funcionalidades

- **Tema claro y oscuro** con la paleta de mi logo: botón en la navbar, respeta la preferencia del sistema y recuerda la elección.
- **Inicio** con nombre, titular, foto y links directos a GitHub, LinkedIn y WhatsApp.
- **Fondo con luces sutiles** que se desplazan con el scroll (parallax por `requestAnimationFrame`, sin re-renders de React).
- **Experiencia** en línea de tiempo, con responsabilidades, impacto y tecnologías de cada proyecto.
- **Proyectos** con capturas reales y links al sitio y al repositorio.
- **Stack** agrupado en Backend, Frontend, Bases de datos, Testing, DevOps y Prácticas.
- **Contacto** por email (con botón de copiar), WhatsApp con mensaje predefinido, LinkedIn y GitHub.
- **Accesibilidad:** HTML semántico, foco visible, link "saltar al contenido", `aria-live` y soporte de `prefers-reduced-motion`.
- **Responsive** desde 360px, con meta tags para SEO y Open Graph.
- **Liviano:** unos 77 KB de JS (gzip) y sin librerías de UI ni de animación.

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 + TypeScript (modo `strict`) |
| Build | Vite |
| Estilos | Tailwind CSS v4, con tokens por tema (variables CSS + `@theme inline`) |
| Tipografía | Inter (autoalojada con `@fontsource-variable/inter`) |
| Calidad | oxlint |
| Deploy | Netlify |

## Metodología: Spec-Driven Development

Las especificaciones viven en [`specs/`](specs/) y guían todo el desarrollo:

| Documento | Qué define |
|---|---|
| [`constitution.md`](specs/constitution.md) | Principios del proyecto: contenido separado de la UI, accesibilidad, mobile-first y performance |
| [`001-portfolio/spec.md`](specs/001-portfolio/spec.md) | **Qué** hace el sitio: requisitos funcionales (RF) y no funcionales (RNF), con criterios de aceptación |
| [`001-portfolio/plan.md`](specs/001-portfolio/plan.md) | **Cómo** se construye: stack, estructura y decisiones técnicas |
| [`001-portfolio/tasks.md`](specs/001-portfolio/tasks.md) | Tareas trazables a cada requisito, con notas de QA |
| [`002-rediseno-whatsapp/`](specs/002-rediseno-whatsapp/spec.md) | Iteración 2: rediseño grafito + esmeralda, fondo con scroll y WhatsApp |
| [`003-light-theme-redesign/`](specs/003-light-theme-redesign/spec.md) | Iteración 3: estilo minimalista, tema claro/oscuro con la paleta del logo y sección Experiencia |

**Flujo:** spec → plan → tareas → implementación → QA. Si algo cambia durante la implementación, primero se actualiza la spec.

## Estructura

```
├── specs/                  # Especificaciones SDD
├── public/                 # favicon e imagen Open Graph
├── docs/                   # capturas para este README
└── src/
    ├── data/profile.ts     # ÚNICA fuente de contenido (textos, proyectos, links)
    ├── types.ts            # contrato de datos
    ├── components/         # Navbar, Hero, About, Experience, Projects, Skills, Education, Contact...
    │   └── ui/             # Section, Reveal, Icons
    ├── hooks/              # useTheme, useActiveSection, usePrefersReducedMotion
    ├── lib/links.ts        # armado del link de WhatsApp
    └── index.css           # tokens de diseño y animaciones
```

## Correrlo localmente

Requisitos: Node.js 20 o superior.

```bash
git clone https://github.com/ThiagoJatuf/portfolio.git
cd portfolio
npm install
npm run dev       # http://localhost:5173
```

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con hot reload |
| `npm run build` | Chequeo de tipos + build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción |
| `npm run lint` | Linter (oxlint) |

## Editar el contenido

Todo el contenido está en **[`src/data/profile.ts`](src/data/profile.ts)**. Los componentes no tienen texto personal, así que para actualizar el portfolio solo se edita ese archivo:

- **Agregar experiencia:** sumá un objeto a `experience` (rol, organización, responsabilidades y tecnologías).
- **Agregar un proyecto:** sumá un objeto a `projects`; la captura va en `src/assets/projects/`.
- **Agregar una skill:** sumá `{ name, category }` a `skills`.
- **Cambiar la foto:** reemplazá `src/assets/thiago.webp`. Si quitás `avatarUrl`, se muestran las iniciales.
- **WhatsApp:** `socials.whatsapp` (formato internacional sin `+`) y `socials.whatsappMessage`.

## Deploy

El sitio es 100% estático. En Netlify:

Publicado en **https://portfolio-thiago-jatuf.netlify.app/**

1. **Add new site → Import an existing project** y elegir este repo.
2. [`netlify.toml`](netlify.toml) ya configura el comando de build (`npm run build`) y la carpeta a publicar (`dist`).
3. Cada push a `main` se publica automáticamente.

## Contacto

**Thiago Uriel Jatuf**, Córdoba, Argentina

- LinkedIn: [thiago-uriel-jatuf](https://www.linkedin.com/in/thiago-uriel-jatuf-b0b208364/)
- GitHub: [@ThiagoJatuf](https://github.com/ThiagoJatuf)
- Email: [thiagojatuf@gmail.com](mailto:thiagojatuf@gmail.com)
