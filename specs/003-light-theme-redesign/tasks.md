# Tareas — Spec 003

## Plan breve
- Tokens como variables CSS en `:root` y `.dark`, expuestos a Tailwind con `@theme inline`. Variante `dark:` por clase.
- `useTheme` alterna la clase `dark` y la guarda en `localStorage`; un script inline en `index.html` la aplica antes del render.
- `Section` reemplaza a `SectionHeader` (título simple + bajada).
- Se eliminan `CodeCard`, `Timeline` y `useTypewriter`; se agregan `Experience` y `Education`.

## Tareas
- [x] T23 Tokens claro/oscuro con la paleta del logo, script anti-parpadeo y toggle en la navbar (RF-13)
- [x] T24 Luces de fondo sutiles con variables por tema (RF-14)
- [x] T25 Inter autoalojada y layout minimalista: navbar, inicio con foto, Sobre mí, Stack y Formación (RF-15)
- [x] T26 Sección Experiencia con línea de tiempo (RF-16)
- [x] T27 Proyectos con captura real del sitio (RF-17)
- [x] T28 Contacto y footer (RF-18)
- [x] T29 Logo TJ en navbar y favicon, con la geometría del SVG original del autor (colores por tema)
- [x] T30 Build, lint y QA en los dos temas (375 y 1280)

## Notas de QA (T30)
- Build y lint limpios. JS ~77 KB gzip.
- El tema persiste al recargar (`localStorage`). Sin parpadeo: la clase se aplica en `<head>`.
- Scroll spy: se observa también `#inicio` para que al volver arriba no quede marcado ningún link.
- 375px: sin scroll horizontal; menú mobile con 6 links, cierra con `Esc`.
- AulaQuest devolvía 502 (Cloudflare) al momento de capturar: su tarjeta usa un placeholder hasta tener captura.
- Períodos confirmados por el autor: Il Magro Nov 2026 — Presente; AulaQuest Ago 2026 — Nov 2026.
