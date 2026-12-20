# Mapa del diseño: de Figma a React

Equipo: 5 · Emprendimiento: SevenCode · Figma: [PENDIENTE: enlace con permiso de lectura]

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `App` (sección «Landing - Desktop 1440») | `App` | Los servicios de SevenCode, que puede filtrar por categoría y agregar a su cotización. Ve el contador en el encabezado, el resumen de lo elegido, los planes y el formulario de contacto. |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| `header` | `Header` | `quoteCount: number` | No | No | Sangoquiza David |
| `QuoteSummary` (incluye `QuoteItem`) | `QuoteSummary` | `services: array`, `onRemove: function`, `onClear: function` | No | No | Sangoquiza David |
| `footer.sec` | `Footer` | ninguna | No | No | Sangoquiza David |
| `ServiceCard` | `ServiceCard` | `service: object`, `isAdded: boolean`, `onToggle: function` | No | Sí (6) | Cajas Dylan |
| `CategoryFilter` | `CategoryFilter` | `categories: array`, `selectedCategory: string`, `onSelectCategory: function` | No | No | Cajas Dylan |
| `section` (portada) | `Hero` | ninguna | No | No | Cajas Dylan |
| `section#servicios`, `section#cotizacion`, `section#proceso`, `section#planes` | `Section` | `title: string`, `description: string` (opcional) | Sí | Sí (4 usos) | De la Cruz Alejandro |
| `div.plan` | `PlanCard` | `plan: object` | No | Sí (3) | De la Cruz Alejandro |
| `div.step` | `ProcessStep` | `step: object` | No | Sí (4) | De la Cruz Alejandro |
| `form` (en `section#contacto`) | `ContactForm` | `services: array` | No | No | De la Cruz Alejandro |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | Servicios tecnológicos para negocios: desarrollo web, landing pages, sistemas de control, fotografía profesional, edición y mantenimiento web. Están en `src/data/services.js` (`id`, `name`, `category`, `description`). Los planes van en `src/data/plans.js` y los pasos en `src/data/steps.js`. |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | El `id` de cada elemento, un texto fijo, por ejemplo `desarrollo-web`. |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | «Agregar a mi cotización», en cada `ServiceCard`. Si el servicio ya está, el botón permite quitarlo. |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | Cambian el contador del encabezado, el botón de la tarjeta y el resumen. El dueño es `App`, con el state `quoteIds` (los `id` elegidos), que se reemplaza por un array nuevo, sin mutarlo. |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `onToggle(service.id)` sube de `ServiceCard` a `App`. El resultado se ve en `Header` (contador con `aria-live="polite"`) y en `QuoteSummary`. |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | `QuoteSummary` muestra «Tu cotización está vacía» si no hay servicios, o la lista si los hay. El botón de `ServiceCard` cambia entre «Agregar a mi cotización» y «✓ Agregado · Quitar». |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | Con los botones Todo · Web · Sistemas · Foto y edición, con `aria-pressed`. `App` guarda solo `selectedCategory`; la lista visible se calcula en el render con `filter`. |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | Un `useEffect` guarda `quoteIds` en `localStorage`, con dependencias `[quoteIds]`. No lleva limpieza porque no deja nada en marcha. Al cargar se lee con el inicializador de `useState`. |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | Tema claro (colección de variables «SevenCode» en Figma, mismos nombres): `--color-bg` → `#f7f9fb` · `--color-bg-alt` → `#eef2f6` · `--color-card` → `#ffffff` · `--color-border` → `#e2e8f0` · `--color-border-strong` → `#cbd5e1` · `--color-text` → `#0f172a` · `--color-muted` → `#475569` · `--color-accent` → `#047857` · `--color-accent-soft` → `#e7f6ef` · `--font-title` → `"Space Grotesk", sans-serif` · `--font-body` → `"Inter", sans-serif` · `--space-sm` → `12px` · `--space-md` → `20px` · `--space-lg` → `28px` · `--space-xl` → `88px` · `--radius-btn` → `10px` · `--radius-card` → `16px` |
| Qué Auto layout pasa a `flex` y cuál a `grid` | `flex`: `Header`, `CategoryFilter` (con `flex-wrap`), botones de `Hero`, filas de `QuoteSummary`, interior de las tarjetas y `Footer`. `grid`: lista de servicios, planes y pasos, con `repeat(auto-fit, minmax(min(100%, 260px), 1fr))`, y las dos columnas de `Hero` y de contacto, que pasan a una en el teléfono. |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | `Header.module.css` → `.header`, `.nav`, `.counter` · `QuoteSummary.module.css` → `.summary`, `.item`, `.actions`, `.empty` · `Footer.module.css` → `.footer` · `ServiceCard.module.css` → `.card`, `.title`, `.button`, `.added` · `CategoryFilter.module.css` → `.filter`, `.chip`, `.active` · `Hero.module.css` → `.hero`, `.actions`, `.code` · `Section.module.css` → `.section`, `.title`, `.description` · `PlanCard.module.css` → `.plan`, `.price`, `.featured` · `ProcessStep.module.css` → `.step`, `.number` · `ContactForm.module.css` → `.form`, `.field`, `.submit` |
| Contraste del texto principal (DevTools) | Tema claro: texto `#0f172a` sobre `#f7f9fb` = 16,9:1 · texto secundario `#475569` sobre tarjeta `#ffffff` = 7,6:1 · acento `#047857` sobre `#f7f9fb` = 5,2:1 · texto del botón `#f7f9fb` sobre `#047857` = 5,2:1 (todos cumplen AA). [PENDIENTE: confirmar en DevTools] |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | `Section`, `PlanCard`, `ProcessStep`, `ContactForm` | Capas de Figma `section#planes`, `div.plan`, `div.step`, `form` | Nombres del negocio en PascalCase, uno por archivo (commits `38df8b1`, `d004177`, `2f52971`, `f8738a7`) |
| 2 | Props: el nombre del dato o un objeto | `PlanCard`, `ProcessStep`, `ContactForm`, `Section` | Textos escritos en cada capa de Figma | Reciben el objeto completo: `plan`, `step`, el array `services`; `Section` recibe `title`, `description` y `id` (`38df8b1`, `d004177`, `2f52971`, `f8738a7`) |
| 3 | Pureza: los datos llegan por props | `PlanCard`, `ProcessStep` | Precios y pasos escritos a mano en el diseño | Los datos viven en `src/data/plans.js` y `src/data/steps.js` y llegan por props (`edeac7f`) |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `Section`, `PlanCard`, `ContactForm` | Cuatro secciones repetidas con el mismo encabezado | `Section` recibe `children`; `plan.features.map` con `key={feature}` y opciones del `select` con `key={item.id}` (`38df8b1`, `d004177`, `f8738a7`) |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `Section`, `PlanCard`, `ProcessStep`, `ContactForm` | `div.plan`, `div.step` en Figma | `section` con `h2`; `PlanCard` y `ProcessStep` son `article` con `h3`; formulario con `form`, `label` y `button type="submit"` (`38df8b1`, `d004177`, `2f52971`, `f8738a7`) |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `Section`, `PlanCard`, `ContactForm` | Tres enlaces con el mismo texto «Elegir plan» | `Section` une `h2` y `section` con `useId` + `aria-labelledby`; cada enlace del plan lleva `aria-label` con su nombre; cada `label` se asocia a su campo con `useId` + `htmlFor`; confirmación con `aria-live="polite"` (`38df8b1`, `d004177`, `f8738a7`) |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `ContactForm` | Campos sin estado en el diseño | Campos controlados con `useState` dentro de `ContactForm`, que es su dueño; se reemplazan con el setter; sin efectos (`f8738a7`) |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | Los cuatro | — | Cada componente con su `.module.css`, importado con `./`; datos en `src/data/` (`edeac7f` a `f8738a7`) |

