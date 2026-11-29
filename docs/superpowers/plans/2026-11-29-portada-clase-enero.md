# Nueva portada: clase gratuita Sociedad VIP — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar la portada de mamaquefactura.com por una página de captación para la clase mensual gratuita, que capture nombre, email y WhatsApp y lleve al grupo "#1 MQF".

**Architecture:** Astro estático. Los textos y la fecha viven en `src/config/site.config.ts`. La página nueva es `src/pages/index.astro`, compuesta de secciones en `src/components/clase/`. El formulario compartido gana una variante de color y un bloque de confirmación. El tema ciruela es una variante más de `theme.css`, para no tocar el Círculo.

**Tech Stack:** Astro 4, Tailwind, TypeScript, bun test, sharp (ya instalado) para la imagen de compartir.

**Spec:** `docs/superpowers/specs/2026-11-29-portada-clase-enero-design.md`

## Global Constraints

- Ningún texto de la página puede afirmar ingresos garantizados o pasivos, prometer que un sistema vende solo, llamar a esto empleo, ni usar "dinero fácil".
- No aparece el nombre del proveedor comercial final. "Sociedad VIP" sí puede nombrarse.
- Netflix, Spotify y Amazon Prime solo como ejemplos, con aviso de que no implican afiliación.
- Ningún precio, costo de entrada ni condición económica: eso se explica en vivo.
- La página no menciona que la clase es mensual. Solo anuncia la próxima fecha.
- Sin menú de navegación y sin enlaces a otras páginas del sitio, salvo la política de privacidad.
- Fecha de la clase: `2027-01-11T20:00:00-05:00`. Grupo: `https://chat.whatsapp.com/DPY0slE42PPIMfr8chlPtW?mode=gi_t`.
- Paleta: fondo `#140F1C`, tarjetas `#241A30`, dorado `#E5B45F`, rosa `#D98BA6`, texto `#F5F0F7`, texto suave `#C9BED4`.
- El Círculo de Crecimiento (`/circulo-de-crecimiento`) debe quedar visualmente idéntico a como está hoy.

## Review Focus

1. **Envío cuando la fecha ya pasó** — el contador llega a cero y el formulario debe seguir guardando registros. Test en Tarea 3.
2. **Dos formularios en la misma página** — los identificadores de los campos no pueden chocar; escribir en uno no puede afectar al otro. Test en Tarea 2.
3. **`window.open` bloqueado en el celular** — si el navegador bloquea la ventana, la mamá debe ver igual un botón visible para entrar al grupo. Test en Tarea 2.
4. **Respuesta del webhook que no es JSON o viene con `ok:false` y HTTP 200** — debe mostrarse el error y conservarse lo escrito. Ya cubierto por `src/utils/registration.test.ts`; se extiende en Tarea 2 al bloque de confirmación.
5. **Teléfonos con paréntesis, espacios y guiones** — `+57 (300) 000-0000` se acepta; `no soy un telefono` se rechaza. Test en Tarea 1 sobre el patrón de la configuración.

---

## Tarea 1: Textos, fecha y enlaces en la configuración

**Files:**
- Modify: `src/config/config.ts` (añadir el tipo `clase` y `links.claseWhatsapp`, `links.claseWebhook`)
- Modify: `src/config/site.config.ts` (contenido; reescribir `seo`)
- Test: `src/config/clase.test.ts` (crear)

**Interfaces:**
- Produces: `siteConfig.clase` con la forma declarada en `SiteConfig['clase']`:
  `{ fecha: string; seo: {title, description}; hero: {etiqueta, titular, subtitular, confianza}; problema: {titular, puntos: string[]}; modelo: {titular, parrafos: string[], aviso: string}; contenido: {titular, tarjetas: {titulo, descripcion}[]}; quienSoy: {titular, parrafos: string[]}; paraQuien: {titular, si: string[], no: string[]}; comoSigue: {titular, pasos: {titulo, descripcion}[], nota: string}; faq: {titular, items: {pregunta, respuesta}[]}; cierre: {titular, subtitular}; legal: {avisos: string[], privacidadTexto: string}; ui: {ctaPrincipal, ctaBarra, barraFecha, formTitulo, formIntro, formLabels, placeholders, consentimiento, errorMessage, exito: {titulo, descripcion, boton}, contadorTitulo, contadorVencido} }`
- Produces: `siteConfig.links.claseWhatsapp` y `siteConfig.links.claseWebhook` (el mismo Apps Script propio que ya usa el Círculo).
- Los textos exactos salen de la sección "Estructura de la página" y "Preguntas frecuentes" del spec.

- [ ] **Step 1: Escribir el test de cumplimiento**

```ts
// src/config/clase.test.ts
import { describe, expect, test } from 'bun:test';
import { siteConfig } from './site.config';

const PROHIBIDAS = [
  'ingreso pasivo', 'ingresos pasivos', 'dinero fácil', 'dinero facil',
  'garantiz', 'empleo', 'sin trabajar', 'ingresos automáticos'
];

function todoElTexto(valor: unknown): string {
  // recorre el objeto y concatena todas las cadenas, en minúscula
}

describe('textos de la clase', () => {
  test('no usan ninguna promesa prohibida por el PDF', () => {
    const texto = todoElTexto(siteConfig.clase);
    for (const palabra of PROHIBIDAS) expect(texto).not.toContain(palabra);
  });

  test('no mencionan precios ni que la clase sea mensual', () => {
    const texto = todoElTexto(siteConfig.clase);
    for (const palabra of ['precio', 'cuesta', 'inversión inicial', 'cada mes', 'mensual'])
      expect(texto).not.toContain(palabra);
  });

  test('la fecha trae offset y es válida', () => {
    expect(siteConfig.clase.fecha).toMatch(/(Z|[+-]\d{2}:\d{2})$/);
    expect(Number.isNaN(new Date(siteConfig.clase.fecha).getTime())).toBe(false);
  });

  test('el enlace del grupo es el de #1 MQF y el webhook es https', () => {
    expect(siteConfig.links.claseWhatsapp).toContain('chat.whatsapp.com/DPY0slE42PPIMfr8chlPtW');
    expect(siteConfig.links.claseWebhook).toStartWith('https://script.google.com/');
  });

  test('hay seis preguntas frecuentes, todas con respuesta', () => {
    expect(siteConfig.clase.faq.items).toHaveLength(6);
    for (const item of siteConfig.clase.faq.items) expect(item.respuesta.length).toBeGreaterThan(20);
  });
});
```

- [ ] **Step 2: Correr el test y verlo fallar**

Run: `bun test src/config/clase.test.ts`
Expected: FAIL, `siteConfig.clase` no existe.

- [ ] **Step 3: Añadir el tipo `clase` a `SiteConfig` y el contenido a `site.config.ts`**

Mantener la indentación de 4 espacios del archivo. Reescribir `seo.title` y `seo.description` para que hablen de la clase y no de "ingresos extras" (hoy prometen justo lo prohibido). `seo.openGraph.image` pasa a `/og-image.jpg`.

- [ ] **Step 4: Correr el test y verlo pasar**

Run: `bun test src` — Expected: PASS, incluidos los 14 tests que ya existían.

- [ ] **Step 5: Commit**

```bash
git add src/config/ && git commit -m "feat(clase): textos, fecha y enlaces de la clase del 11 de enero"
```

---

## Tarea 2: El formulario, con variante dorada y bloque de confirmación

**Files:**
- Modify: `src/components/registration-form.astro`
- Test: verificación en el navegador (este componente no tiene arnés de pruebas unitarias; su lógica pura ya está cubierta por `src/utils/registration.test.ts`)

**Interfaces:**
- Consumes: `buildRegistrationPayload`, `submitRegistration` de `~/utils/registration` (sin cambios).
- Produces: props nuevas `variant?: 'rosa' | 'dorado'` (por defecto `'rosa'`, que es como lo usa el Círculo) e `idPrefix?: string` (por defecto el valor de `origen`), más `exito: { titulo: string; descripcion: string; boton: string }`.
- Produces: tras un envío correcto, el `<form>` se oculta y se muestra un bloque `[data-exito]` con un enlace `<a>` al grupo, además del intento de `window.open`.

- [ ] **Step 1: Ajustar el componente**

`fieldId()` usa `idPrefix` en vez de `origen`. La variante `dorado` cambia las clases de los campos y del botón a la paleta ciruela/dorada; la variante `rosa` conserva exactamente las clases de hoy. El bloque de éxito se renderiza oculto y el script lo muestra tras `result.ok`, antes de intentar `window.open`.

- [ ] **Step 2: Verificar en el navegador que el Círculo no cambió**

Run: `bun run build` y abrir `/circulo-de-crecimiento` en el panel.
Expected: el formulario se ve igual que hoy; `data-variant` ausente o `rosa`.

- [ ] **Step 3: Verificar los tres casos del Review Focus**

Con `fetch`, `fbq` y `window.open` falsos, en una página de prueba con dos formularios:
- Escribir en el formulario de arriba no cambia el de abajo (`ids` distintos).
- Con `window.open` devolviendo `null` (bloqueado), el bloque `[data-exito]` queda visible con su enlace al grupo.
- Con respuesta `{"ok":false}` y HTTP 200, aparece el error y los campos conservan lo escrito.

- [ ] **Step 4: Commit**

```bash
git add src/components/registration-form.astro && git commit -m "feat(formulario): variante dorada, ids propios y bloque de confirmación"
```

---

## Tarea 3: Tema ciruela, encabezado y contador

**Files:**
- Modify: `src/styles/theme.css` (bloque `[data-theme="vip"]`)
- Modify: `src/layouts/base.astro` (prop `theme?: 'light' | 'vip'`, por defecto `'light'`)
- Create: `src/components/clase/countdown.astro`
- Create: `src/components/clase/hero.astro`
- Modify: `src/pages/index.astro` (queda solo con el encabezado al final de esta tarea)
- Test: `src/utils/countdown.test.ts` (añadir el caso de fecha vencida)

**Interfaces:**
- Consumes: `getCountdown(target, now)` y `formatMasterclassDate(date)` de `~/utils/countdown`; `siteConfig.clase`.
- Produces: `<Countdown fecha={string} titulo={string} textoVencido={string} />`, que al llegar a cero oculta los números y muestra `textoVencido`.
- Produces: `<Hero />`, que incluye `<RegistrationForm variant="dorado" idPrefix="hero" origen="clase-vip" />`.

- [ ] **Step 1: Escribir el test de la fecha vencida**

```ts
test('una clase que ya pasó no deja números en el contador', () => {
  const pasada = new Date('2027-01-11T20:00:00-05:00');
  const ahora = new Date('2027-01-12T09:00:00-05:00');
  const c = getCountdown(pasada, ahora);
  expect(c.remainingMs).toBe(0);
  expect([c.days, c.hours, c.minutes, c.seconds]).toEqual(['00', '00', '00', '00']);
});
```

- [ ] **Step 2: Correr y verlo pasar o fallar**

Run: `bun test src/utils/countdown.test.ts` — si pasa de una vez, la lógica ya estaba cubierta; dejar el test como protección.

- [ ] **Step 3: Implementar tema, contador y encabezado**

En `theme.css`, `[data-theme="vip"]` define `--color-background: #140F1C`, `--color-background-offset: #241A30`, `--color-text: #F5F0F7`, `--color-text-offset: #C9BED4`, `--color-primary: #E5B45F`, `--color-secondary: #D98BA6`, `--color-border: rgba(229,180,95,.25)`. En `base.astro`, el `data-theme` del `<html>` y el script en línea usan la prop. El encabezado no usa animaciones de aparición.

- [ ] **Step 4: Verificar en el navegador**

Expected: en `/`, fondo `rgb(20, 15, 28)`; el formulario y el contador visibles sin desplazarse en 1280×800 y en 375×812; `/circulo-de-crecimiento` sigue en claro.

- [ ] **Step 5: Commit**

```bash
git add src/styles/theme.css src/layouts/base.astro src/components/clase/ src/pages/index.astro src/utils/countdown.test.ts
git commit -m "feat(clase): tema ciruela, contador con estado vencido y encabezado"
```

---

## Tarea 4: El resto de la página

**Files:**
- Create: `src/components/clase/barra-fija.astro`, `faq.astro`, `pie.astro`
- Modify: `src/pages/index.astro` (secciones 2 a 9 en línea, siguiendo el patrón de `circulo-de-crecimiento.astro`)

**Interfaces:**
- Consumes: `siteConfig.clase` para todos los textos; `<RegistrationForm idPrefix="cierre" />` en el llamado final.
- Produces: nada que otras tareas usen.

- [ ] **Step 1: Implementar las secciones**

Orden exacto del spec: problema, modelo, contenido (4 tarjetas, una por fila a todo el ancho), quién soy, para quién sí y para quién no, qué pasa cuando dejas tus datos, preguntas frecuentes, llamado final, pie. La barra fija va arriba en computador y abajo en celular. Las tarjetas llevan borde dorado tenue y resplandor.

- [ ] **Step 2: Verificar en el navegador**

Expected: las nueve secciones en orden; sin desbordamiento horizontal en 375 px; las cuatro tarjetas a una por fila; el segundo formulario funciona igual que el primero.

- [ ] **Step 3: Commit**

```bash
git add src/components/clase/ src/pages/index.astro && git commit -m "feat(clase): secciones de problema, modelo, contenido, FAQ y cierre"
```

---

## Tarea 5: Política de privacidad, textos para compartir e imagen

**Files:**
- Create: `src/pages/privacidad.astro`
- Create: `scripts/generar-og.ts`
- Create: `public/og-image.jpg` (generado)
- Modify: `src/components/clase/pie.astro` y el consentimiento del formulario (enlaces a `/privacidad`)

**Interfaces:**
- Produces: `/privacidad`, en tema ciruela, con el texto base de tratamiento de datos: quién es el responsable, qué datos se recogen (nombre, email, WhatsApp), para qué (información de la clase y comunicaciones de Mamá Que Factura), por cuánto tiempo, y cómo pedir acceso, corrección o eliminación escribiendo a su correo.
- Produces: `bun scripts/generar-og.ts` escribe `public/og-image.jpg` de 1200×630 recortando `src/assets/briyito-escritorio.webp` sobre fondo `#140F1C`.

- [ ] **Step 1: Escribir la página y generar la imagen**

Marcar en la página, de forma visible, que el texto debe revisarlo alguien con criterio legal antes de lanzar los anuncios. La imagen se genera una vez y se versiona.

- [ ] **Step 2: Verificar**

Run: `bun run build`
Expected: tres páginas construidas; `/privacidad` responde; `dist/og-image.jpg` existe y mide 1200×630; el `<meta property="og:image">` de `/` apunta a ella.

- [ ] **Step 3: Commit**

```bash
git add src/pages/privacidad.astro scripts/generar-og.ts public/og-image.jpg src/components/clase/pie.astro
git commit -m "feat: política de privacidad e imagen para compartir"
```

---

## Tarea 6: Limpieza y verificación final

**Files:**
- Delete: `src/components/splash.astro`, `classes.astro`, `about.astro`, `target-audience.astro`, `testimonials.astro`, `faq.astro`, `call-to-action.astro`, `modal.astro`, `countdown.astro`, `intro.astro`, `profile-card.astro`, `starfield.astro` (los que ya no importe ninguna página)
- Modify: `src/pages/circulo-de-crecimiento.astro` (el texto del enlace de regreso ya no puede decir "Volver a la masterclass")
- Modify: `src/config/site.config.ts` (retirar lo que quedó sin uso de la landing vieja, si algo queda)

- [ ] **Step 1: Borrar solo lo que no importa ninguna página**

Comprobar con `grep -rn "nombre-del-componente" src/` antes de borrar cada uno. El Círculo todavía usa `registration-form.astro` y `meta-pixel.astro`: esos se quedan.

- [ ] **Step 2: Verificación completa**

Run: `bun test src` y `bun run build`
Expected: todos los tests en verde; tres páginas.
En el navegador: `/` completa en computador y celular; envío exitoso y fallido simulados en los dos formularios; `/privacidad`; `/circulo-de-crecimiento` idéntico a como estaba.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "chore: retirar la landing anterior de la masterclass"
```

---

## Después del plan

Publicar es un paso aparte, con permiso explícito de Briyito, porque reemplaza la portada en vivo. Antes de publicar, ella tiene que pegar una línea en su Apps Script para que los registros caigan en la pestaña "Clase Sociedad VIP".
