# Tareas — Spec 002

## Plan breve
- Tokens nuevos en `@theme` (`index.css`). Se reemplazan `text-gradient` y `bg-gradient` por utilidades del acento.
- Nuevo componente `ScrollBackground` (fixed, `-z-10`): un listener de scroll + `requestAnimationFrame` escribe `--p` (0..1) en el contenedor y cada mancha calcula su `transform` con `calc()` en CSS. Así no hay estado de React.
- `whatsappUrl(profile)` en `src/lib/links.ts` para armar la URL de WhatsApp en un solo lugar.

## Tareas
- [x] T16 Tokens grafito + esmeralda y utilidades base (RF-09)
- [x] T17 `ScrollBackground` con parallax por scroll y soporte de reduced motion (RF-10)
- [x] T18 Modelo de datos: `whatsapp` y sacar íconos emoji (§3)
- [x] T19 Restyle de `SectionHeader`, `Navbar`, `Hero`, `CodeCard` (RF-09, RF-11)
- [x] T20 Restyle de `About`, `Timeline`, `Skills`, `Projects`, `ProjectCard`, `Footer` (RF-11)
- [x] T21 WhatsApp en Inicio y Contacto (RF-12)
- [x] T22 Build, lint y QA visual en 375 y 1280

## Notas de QA (T22)
- Build y lint limpios. Bundle JS ~78 KB gzip.
- `--p` pasa de 0 a 1 con el scroll; la luz principal se desplaza unos 576px en X y 560px en Y, y se reduce al 75% (verificado en 1280px).
- Los 3 links de WhatsApp apuntan a `wa.me/5493512080666` con el mensaje codificado, `target=_blank` y `rel="noopener noreferrer"`.
- 375px: sin scroll horizontal. Se reservan 2 líneas para el rol del tipeo en mobile, para evitar saltos de layout.
