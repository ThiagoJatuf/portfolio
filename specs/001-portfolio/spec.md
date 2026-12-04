# Spec 001 — Portfolio personal

- **Estado:** Implementada (v1). Diseño y contacto modificados por [spec 002](../002-rediseno-whatsapp/spec.md)
- **Autor:** Thiago Uriel Jatuf
- **Referencia visual:** https://portfoliotahirm.netlify.app/

## 1. Objetivo
Una página web pública donde reclutadores, docentes y otros desarrolladores puedan conocer en menos de un minuto quién es Thiago, qué estudia (Tecnicatura Universitaria en Programación, UTN FRC), qué tecnologías maneja y qué proyectos construyó, y contactarlo fácilmente.

## 2. Usuarios y escenarios
| Usuario | Escenario | Lo que necesita |
|---|---|---|
| Reclutador/a | Llega desde LinkedIn o un CV | Ver rápido el perfil, el stack y cómo contactarlo |
| Docente / compañero UTN | Recibe el link | Ver proyectos y el código en GitHub |
| Dev / cliente potencial | Busca colaborar | Ver demos y escribirle |

## 3. Alcance

### Dentro
Single page con 5 secciones, navegación por anclas, tema oscuro, en español.

### Fuera (por ahora)
Blog, CMS, backend propio, multi-idioma, modo claro (ver §7, posibles mejoras).

## 4. Requisitos funcionales

### RF-01 Navbar
- Fija arriba, con logo `<Thiago />` y links: Inicio, Sobre mí, Skills, Proyectos, Contacto.
- El link de la sección visible se resalta (scroll spy).
- En mobile (< 768px) se colapsa en un menú hamburguesa accesible (`aria-expanded`, se cierra al elegir un link o con `Esc`).
- Al hacer scroll gana fondo con blur.

**Aceptación:** clic en cada link → scroll suave a la sección; en 375px el menú abre y cierra con el mouse y con el teclado.

### RF-02 Hero (`#inicio`)
- Saludo, nombre completo y un rol con **efecto de tipeo** que rota entre varios textos (ej. "Estudiante de Programación", "Desarrollador Full Stack").
- Bajada de 1-2 líneas.
- Botones: **Ver proyectos** (→ `#proyectos`) y **Contactame** (→ `#contacto`).
- Íconos de GitHub y LinkedIn.
- Tarjeta decorativa estilo editor de código (`portfolio.ts`) con un objeto `developer` generado desde los datos.
- Indicador "Scroll".

**Aceptación:** con `prefers-reduced-motion` el rol se muestra estático; la tarjeta de código se oculta o se apila en mobile sin romper el layout.

### RF-03 Sobre mí (`#sobre-mi`)
- Tarjeta de perfil: avatar (foto o iniciales), nombre, rol, ubicación.
- Estadísticas (ej. proyectos, años programando, tecnologías).
- Texto de bio (1-3 párrafos).
- Intereses y habilidades blandas como chips.
- **Timeline de formación**: período, título, institución y descripción. Primer ítem: Tecnicatura Universitaria en Programación — UTN FRC.

**Aceptación:** la timeline se lee en orden cronológico inverso y en mobile pasa a una sola columna.

### RF-04 Skills (`#skills`)
- Grilla de tecnologías con ícono y nombre, agrupadas por categoría (Backend, Frontend, Bases de datos, DevOps y herramientas).

**Aceptación:** agregar una skill en `profile.ts` la muestra sin tocar componentes.

### RF-05 Proyectos (`#proyectos`)
- Filtros por categoría: Todos, Frontend, Backend, Full Stack (los botones se generan a partir de las categorías presentes y **solo se muestran si hay 2 o más categorías**).
- Tarjeta por proyecto: emoji, título, subtítulo (contexto: cliente real / académico), badge "Destacado" si corresponde, descripción, lista de logros (`highlights`), tags de tecnologías, botón **Código** (GitHub, opcional) y botón **Ver sitio** (opcional).
- Los proyectos destacados aparecen primero.

**Aceptación:** al filtrar solo quedan los proyectos de esa categoría; un proyecto sin `demoUrl` no muestra el botón Ver sitio y uno sin `repoUrl` no muestra Código; los links externos abren en otra pestaña con `rel="noopener noreferrer"`.

### RF-06 Contacto (`#contacto`)
- Título "¡Trabajemos juntos!" y una bajada.
- Email (`mailto:`), ubicación y redes (GitHub, LinkedIn).
- Botón para copiar el email al portapapeles, con feedback visual "¡Copiado!".

**Aceptación:** el botón copiar funciona y anuncia el cambio a lectores de pantalla (`aria-live`).

### RF-07 Footer
- © año actual (dinámico) + nombre + "Hecho con React".

### RF-08 Animaciones de aparición
- Las secciones aparecen con un fade/slide al entrar en el viewport (IntersectionObserver).
- Se desactivan con `prefers-reduced-motion`.

## 5. Requisitos no funcionales
- **RNF-01 Performance:** Lighthouse ≥ 90 en mobile y bundle JS inicial < 150 KB gzip.
- **RNF-02 SEO:** `<title>`, meta description, Open Graph, favicon, `lang="es"`.
- **RNF-03 Accesibilidad:** ver Constitución §III.
- **RNF-04 Deploy:** build estático deployable en Netlify o Vercel (o GitHub Pages).
- **RNF-05 Mantenibilidad:** todo el contenido en `src/data/profile.ts` con tipos en `src/types.ts`.

## 6. Modelo de datos (contrato)
```ts
interface Profile {
  name: string; firstName: string; initials: string; roles: string[]; tagline: string;
  location: string; email: string; avatarUrl?: string;
  socials: { github: string; linkedin?: string };
  bio: string[];
  stats: { icon: string; value: string; label: string }[];
  interests: { icon: string; label: string }[];
  softSkills: { icon: string; label: string }[];
  education: { period: string; title: string; institution: string; description: string; icon: string }[];
  skills: { name: string; icon: string; category: SkillCategory }[];
  projects: Project[];
}
type SkillCategory = 'Frontend' | 'Backend' | 'Bases de datos' | 'DevOps y herramientas';
type ProjectCategory = 'Frontend' | 'Backend' | 'Full Stack';
interface Project {
  title: string; subtitle?: string; description: string; highlights?: string[]; icon: string;
  tags: string[]; category: ProjectCategory; featured?: boolean;
  repoUrl?: string; demoUrl?: string;
}
```

## 7. Posibles mejoras (fuera de esta spec)
Modo claro, botón para descargar el CV, versión en inglés, formulario de contacto (Formspree), y traer los repos dinámicamente de la API de GitHub.

## 8. Preguntas abiertas
- [x] Datos reales: provistos por Thiago (2026-12-01).
- [x] Foto de perfil: sí (`src/assets/thiago.webp`); si se quita `avatarUrl` se muestran las iniciales.
- [x] Deploy: Netlify (`netlify.toml`).
- [ ] Repo público de AulaQuest: si existe, agregar `repoUrl`.
