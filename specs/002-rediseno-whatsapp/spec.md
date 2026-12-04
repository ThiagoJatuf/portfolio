# Spec 002 — Rediseño visual + contacto por WhatsApp

- **Estado:** Implementada
- **Modifica:** Spec 001 (RF-02, RF-03, RF-04, RF-05, RF-06, el modelo de datos y los tokens visuales)
- **Pedido por:** Thiago (2026-12-04): "algo más profesional", "no me gustan los colores actuales", "que al hacer scroll se vea algo atrás bajando con el mismo scroll", "estaría bueno dejar el WhatsApp".

## 1. Objetivo
Darle al portfolio un look más sobrio y profesional, con una sola paleta neutra y un acento, y un fondo vivo que acompañe el scroll. Sumar WhatsApp como canal de contacto directo.

## 2. Requisitos

### RF-09 Paleta "Grafito + esmeralda"
| Token | Valor | Uso |
|---|---|---|
| `bg` | `#0a0a0b` | Fondo |
| `surface` | `#141416` | Tarjetas |
| `surface-2` | `#1c1c1f` | Chips, elementos internos |
| `ink` | `#ededed` | Texto principal |
| `muted` | `#8a8a93` | Texto secundario |
| `accent` | `#10b981` | Botones primarios, indicadores |
| `accent-soft` | `#34d399` | Texto de acento sobre fondo oscuro (mejor contraste) |

- Se eliminan los gradientes violeta y rosa. Los títulos van en blanco y el acento se usa con moderación.
- Botón primario: fondo `accent` con texto oscuro (contraste AA).

### RF-10 Fondo con luces que siguen el scroll
- Capa fija detrás del contenido con 3 manchas de luz grandes y difusas (esmeralda, verde azulado y una neutra).
- Según el progreso del scroll (0 → 1) cada mancha se desplaza en una dirección y a una velocidad distintas (parallax), así el fondo "baja" con la página.
- Las tarjetas son semitransparentes con blur, para que las luces se vean a través.
- Rendimiento: solo `transform` (GPU), actualizado con `requestAnimationFrame`, sin re-renders de React.
- Con `prefers-reduced-motion` las manchas quedan estáticas.

**Aceptación:** al scrollear de arriba abajo las luces cambian de posición de forma continua y sin saltos; con reduced motion no se mueven.

### RF-11 Estética más profesional
- Encabezados de sección alineados a la izquierda, con etiqueta mono numerada (`01 — Sobre mí`).
- Se quitan los emojis decorativos de la interfaz (badges, skills, stats, timeline e íconos de proyecto). Los proyectos usan un monograma con la inicial.
- En el inicio, un indicador "Disponible para trabajar" con punto pulsante.

### RF-12 WhatsApp
- `profile.socials.whatsapp` guarda el número en formato internacional sin `+` (ej. `5493512080666`).
- Link: `https://wa.me/<numero>?text=<mensaje>`, con un mensaje predefinido ("¡Hola Thiago! Vi tu portfolio y me gustaría hablar con vos.").
- El número **no se muestra escrito**, solo hay botones que abren el chat (reduce el scraping).
- Ubicaciones:
  - **Inicio:** ícono junto a GitHub y LinkedIn.
  - **Contacto:** tarjeta en "Seguime en" y botón "Escribime por WhatsApp" como CTA principal, con el email como secundario.

**Aceptación:** los botones abren `wa.me` en una pestaña nueva con el mensaje cargado; si se quita `whatsapp` de los datos, desaparecen.

## 3. Cambios al modelo de datos (sobre spec 001 §6)
```ts
socials: { github: string; linkedin?: string; whatsapp?: string; whatsappMessage?: string }
// Se eliminan: Stat.icon, IconLabel.icon (pasa a string[]), Skill.icon, Education.icon, Project.icon
interests: string[]; softSkills: string[];
```
