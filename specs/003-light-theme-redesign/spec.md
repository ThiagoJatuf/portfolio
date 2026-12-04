# Spec 003 — Rediseño minimalista claro + Experiencia

- **Estado:** Implementada
- **Modifica:** Spec 001 y Spec 002 (RF-09 paleta, RF-10 fondo, RF-11 estética)
- **Pedido por:** Thiago (2026-12-04): llevar el portfolio al estilo de https://portfolio-tobias-moreno.netlify.app/. Se toma el **estilo visual y el layout**, no el contenido.
- **Decisiones del autor:** tema claro con botón para modo oscuro, mantener las luces de fondo pero sutiles, sumar una sección de Experiencia y **usar la paleta de su logo TJ** (claro: fondo blanco, T azul marino y J azul; oscuro: fondo azul marino, T blanca y J azul claro).

## 1. Objetivo
Un portfolio minimalista y profesional, al estilo de un CV de ingeniería: tipografía protagonista, mucho espacio en blanco, un solo acento azul y el foco en la experiencia concreta.

## 2. Requisitos

### RF-13 Tema claro / oscuro
- Tema **claro por defecto**. Si el visitante nunca eligió y su sistema está en modo oscuro, arranca en oscuro.
- Botón en la navbar (sol / luna) que alterna el tema y lo guarda en `localStorage`.
- Sin parpadeo al cargar: un script inline en `index.html` aplica la clase `dark` antes del primer render.
- Los tokens se definen como variables CSS por tema:

| Token | Claro | Oscuro | Origen en el logo |
|---|---|---|---|
| `bg` | `#fbfcfe` | `#0b1628` | Fondo del logo |
| `surface` | `#ffffff` | `#0f1d33` | |
| `surface-2` | `#f1f5f9` | `#16263f` | |
| `heading` | `#0f172a` | `#f8fafc` | Letra "T" |
| `ink` | `#334155` | `#cbd5e1` | |
| `muted` | `#64748b` | `#8a9bb5` | |
| `line` | `rgb(15 23 42 / .09)` | `rgb(148 163 184 / .14)` | |
| `accent` | `#2563eb` | `#60a5fa` | Letra "J" |
| `on-accent` | `#ffffff` | `#0b1628` | Texto sobre el acento (en oscuro va oscuro por contraste) |

- El favicon reproduce el logo en su versión oscura.

**Aceptación:** el tema elegido persiste al recargar; los dos temas cumplen contraste AA en texto.

### RF-14 Luces de fondo sutiles (reemplaza la intensidad de RF-10)
- Se mantiene el mecanismo de RF-10 (luces que se desplazan con el scroll), con tonos azules y opacidad baja: ~4–8% en claro y ~10–16% en oscuro.
- No deben competir con el contenido: a simple vista el fondo se lee "liso con un leve brillo".

### RF-15 Layout minimalista
- Ancho máximo ~1000px; secciones con título simple (h2) alineado a la izquierda y una bajada en gris.
- **Navbar:** **logo TJ** a la izquierda (SVG con colores del tema, replica las versiones clara y oscura del logo), links centrados (Sobre mí, Experiencia, Proyectos, Stack, Formación, Contacto) y el toggle de tema a la derecha.
- **Inicio:** a la izquierda, nombre grande, titular fijo (`Desarrollador Full Stack · Java / Spring Boot · Angular`), bajada, botones *Ver proyectos* y *Contactame*, y links GitHub · LinkedIn · WhatsApp. A la derecha, la **foto grande** con bordes redondeados. Se eliminan el efecto de tipeo y la tarjeta de código.
- **Sobre mí:** bio en párrafos y chips de temas (intereses y habilidades blandas). Se quitan las estadísticas y la tarjeta de perfil (la foto pasa al Inicio).
- **Stack:** columnas por categoría con etiqueta en mayúsculas chicas y chips con borde. Categorías: Backend, Frontend, Bases de datos, Testing, DevOps, Prácticas.
- **Formación:** tarjeta(s) con institución, título, período y descripción.
- **Tipografía:** Inter autoalojada (`@fontsource-variable/inter`). Es la única dependencia nueva: la tipografía es el eje del estilo y Windows no trae Inter (Constitución §V).

### RF-16 Experiencia (nueva sección `#experiencia`)
- Línea de tiempo vertical. Cada ítem tiene un monograma, el rol, un badge "Actual" si corresponde, la organización y su contexto, y el período · ubicación.
- Bloque **RESPONSABILIDADES E IMPACTO** con ítems precedidos por `→`.
- Bloque **TECNOLOGÍAS** con chips.
- Ítems iniciales: *Desarrollador Full Stack Freelance, Barbería Il Magro* y *Desarrollador Full Stack, AulaQuest (UTN FRC, equipo Scrum de 10 personas)*.
- El período es opcional: si no se conoce, no se muestra (no se inventan fechas).

### RF-17 Proyectos con captura
- Tarjetas con **captura real del sitio** arriba, título, descripción corta, tags y links `Sitio ↗` y `Repositorio ↗`.
- Debajo, el link "Ver todo en GitHub →".
- Los logros detallados de cada proyecto pasan a Experiencia (RF-16), para no repetirlos.

### RF-18 Contacto y footer
- **Contacto:** título "Hablemos", bajada y una lista de botones con borde (Email con copiar, WhatsApp, LinkedIn, GitHub), más la ubicación.
- **Footer:** `© año Nombre · Córdoba, Argentina` a la izquierda y links GitHub · LinkedIn a la derecha.

## 3. Modelo de datos (cambios)
```ts
headline: string                 // reemplaza roles[] (se elimina el efecto de tipeo)
role: string
experience: Experience[]         // nuevo
interface Experience {
  role: string; org: string; context: string; period: string; location: string;
  current?: boolean; highlights: string[]; tech: string[];
}
Project.image?: string           // captura del sitio
// Se eliminan: roles, stats, Project.highlights
SkillCategory = 'Backend' | 'Frontend' | 'Bases de datos' | 'Testing' | 'DevOps' | 'Prácticas'
```

## 4. Fuera de alcance
Selector de idioma ES/EN, descarga de CV y sección "Cómo trabajo" (el autor no los eligió).
