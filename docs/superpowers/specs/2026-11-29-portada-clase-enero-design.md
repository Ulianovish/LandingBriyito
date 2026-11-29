# Nueva portada de mamaquefactura.com: clase gratuita del 11 de enero

Fecha: 2026-11-29
Estado: pendiente de aprobación de Briyito

## Qué vamos a hacer y por qué

Reemplazar la portada de mamaquefactura.com por una página de captación para una clase
online gratuita. El tráfico llega desde anuncios de Meta, según los guiones del documento
"Sociedad VIP · Buyers A·B·C·D".

En palabras de Briyito: **"el objetivo real y principal es llenar el grupo de leads"**.
La página pide nombre, email y WhatsApp antes de entregar el enlace del grupo, para que
quede además una base de datos propia con la que hacer email marketing después. La página
de referencia (lideralegacy.com/rg-2335) manda sus siete botones directo a WhatsApp y no
captura nada: ahí nos separamos de ella a propósito.

**El evento:** lunes 11 de enero de 2027, 8:00 p.m. hora de Colombia.
**El grupo destino:** "#1 MQF" — https://chat.whatsapp.com/DPY0slE42PPIMfr8chlPtW?mode=gi_t
**Los anuncios arrancan:** unos 20 días antes de la clase, es decir alrededor del 22 de diciembre.
**La clase se repite cada mes**, pero eso no se dice en la página: solo se anuncia la próxima fecha.

## A quién le habla

El buyer D del PDF ("el aspirante a emprender con claridad"), leído desde la marca de
Briyito: **una mamá profesional que quiere empezar algo propio pero no sabe por dónde.**

Lo que el PDF dice de ella, y que manda sobre todos los textos:

- Su frase: "Quiero comenzar algo, pero necesito que me lo expliquen paso a paso antes de decidir."
- Decide con cautela: primero quiere entender qué vendería y cómo.
- Prefiere ejemplos cotidianos y poca jerga empresarial.
- Su miedo: pagar por algo que no entiende o que no va a poder ejecutar.
- Dolor visible: no sabe qué negocio empezar ni con qué compararlo.
- Dolor emocional: se abruma con la tecnología, los anuncios y la idea de vender.
- Dolor raíz: no tiene un mapa de producto, clientes, ventas y obligaciones.
- Lo que quiere de verdad: entender un negocio real, sus pasos, sus costos y el trabajo que exige.
- Sus objeciones: "¿necesito experiencia?", "¿tengo que crear un producto?",
  "¿qué tendré que hacer después de la clase?".

## Objetivos

1. Llenar el grupo "#1 MQF" de personas interesadas de verdad.
2. Que cada una deje nombre, email y WhatsApp antes de entrar.
3. Que una mamá que llega desde el anuncio entienda en cinco segundos qué es, cuándo es
   y que es gratis.
4. Que la página cumpla las reglas de aprobación del PDF sin excepciones.

## No objetivos (ahora)

- Personalizar la página para los cuatro buyers. Arrancamos solo con el D. Los textos
  quedan centralizados para poder agregar variantes después sin rehacer la página.
- Rediseñar el Círculo de Crecimiento ni el resto del sitio.
- **Hablar de precios, costos de entrada o condiciones económicas.** Decisión de Briyito:
  la oferta se presenta en vivo durante la clase, no en la página.
- Enlazar al Círculo de Crecimiento. Briyito confirma que a esa página se llega por enlace
  orgánico, así que la portada mantiene un solo objetivo y no lleva menú.
- Testimonios. Briyito los enviará después; la sección se agrega cuando existan.

## Anti objetivos (sería un fracaso aunque la página funcione)

- Prometer ingresos, ingresos pasivos, "dinero fácil" o un empleo.
- Inventar testimonios. Los tres que hay hoy en el sitio son de ejemplo, con nombres
  inventados, y no pasan a la página nueva.
- Que parezca una página de oportunidad milagrosa. El perfil al que le hablamos desconfía
  de eso y se va.
- Que la portada quede anunciando una clase que ya pasó, como ocurre hoy con la fecha de
  octubre.

## Restricciones

Del checklist de aprobación del PDF (página 19):

- No aparece el nombre del proveedor comercial final. **Sí se puede nombrar "Sociedad VIP"**,
  que es la estructura comercial, no el proveedor. El producto se describe como una membresía
  que ya existe, sin nombrar a la empresa que la produce.
- La clase se presenta con transparencia como formación sobre una oportunidad empresarial.
- No se afirma que una membresía genere ingresos garantizados ni pasivos.
- No se promete dejar de prospectar ni que un sistema haga las ventas solo.
- El botón conduce a un grupo real, explicado con claridad.
- Netflix, Spotify y Amazon Prime se mencionan solo como ejemplos conocidos del modelo, con
  aviso de que no implican afiliación ni respaldo.

Del proyecto:

- Sitio estático en Astro, publicado en Vercel desde `master`. El formulario envía a Google
  Apps Script desde el navegador, sin servidor propio.
- La página se publica terminada, no por partes, porque reemplaza la portada en vivo.

## Caminos que consideramos

1. **Construirla en una dirección temporal y moverla a la portada al final.** Más seguro para
   iterar, pero deja la portada con la fecha vencida unos días.
2. **Reemplazar la portada directamente.** ← elegido por Briyito. Se trabaja en local y se
   publica una sola vez, ya terminada.
3. **Rediseñar todo el sitio con el estilo dorado.** Más coherente como marca, pero mucho más
   trabajo y toca partes que hoy funcionan. Postergado por decisión de Briyito, que sí quiere
   los detalles dorados en la página nueva.

## Identidad visual

Paleta **D · Ciruela con rosa**, elegida por Briyito entre cuatro opciones vistas en el navegador:

| Uso | Color |
|---|---|
| Fondo principal | `#140F1C` (ciruela casi negro) |
| Fondo de tarjetas y bloques | `#241A30` |
| Dorado (acentos, bordes, números, botones) | `#E5B45F` |
| Rosa de acento | `#D98BA6` |
| Texto principal | `#F5F0F7` |
| Texto secundario | `#C9BED4` |

Detalles dorados tomados de las imágenes de referencia: bordes finos con resplandor dorado en
las tarjetas, línea de luz dorada en el borde superior de los bloques destacados, botones con
degradado de dorado a rosa.

Tipografía: Inter, la que ya usa el sitio.

Fotos: las tres nuevas, ya copiadas al proyecto como `briyito-ventana.webp`,
`briyito-agenda.webp` y `briyito-escritorio.webp`.

## Estructura de la página

Sigue las mejores prácticas que entregó Briyito: todo lo importante arriba, un solo objetivo,
sin menú de navegación.

**0. Barra fija**
`Lun 11 ene · 8:00 p.m. · Gratis` + botón `QUIERO MI CUPO`. Arriba en computador, abajo en celular.

**1. Encabezado (todo visible sin bajar)**

- Etiqueta: `CLASE ONLINE GRATUITA · LUNES 11 DE ENERO · 8:00 P.M. (COLOMBIA)`
- Titular: **"Quieres emprender, pero no sabes por dónde empezar."**
- Subtitular: "En esta clase gratuita te explico, paso a paso y sin jerga, cómo funciona un
  negocio de membresías: qué se vende, quién produce el producto y qué tendrías que hacer tú.
  Sin crear un producto propio."
- El botón que baja al formulario. (Cambio pedido por Briyito el 29-11: el formulario
  tapaba su foto, así que vive una sola vez, en el cierre.)
- Contador regresivo.
- Foto de Briyito a la derecha, fundida con el fondo ciruela.
- Bajo el formulario: `100% gratis · Online · El enlace te llega por WhatsApp`.

**2. El problema**
Titular: **"No es que no te esfuerces. Es que nadie te ha explicado el negocio completo."**
Tres frases con los dolores del buyer D: ver mil ideas y no saber cuál comparar; abrumarse con
tecnología, anuncios y la idea de vender; no tener un mapa de qué se vende, a quién, y qué
obligaciones hay.

**3. La solución creíble**
Titular: **"El modelo que ya usas todos los días, visto desde el otro lado."**
El modelo de membresías explicado con Netflix, Spotify y Amazon Prime, con el aviso de que son
ejemplos. Aquí entra la idea del producto que ya existe.

**4. Qué vas a ver en la clase**
Cuatro tarjetas, una por fila a todo el ancho:

1. Qué es un negocio de membresías y por qué funciona.
2. Qué se vende exactamente y quién produce el producto.
3. Qué tendrías que hacer tú, en tareas concretas.
4. Cómo se decide después, sin presión y con la información completa.

**5. Quién te va a explicar**
Briyito, con credenciales reales: ingeniera, gerente de proyectos enfocada en finanzas, coach de
mamás, mamá de dos hijas, y detrás de Mamá Que Factura y del Círculo de Crecimiento.

**6. Para quién sí y para quién no**
Dos columnas. La de "no es para ti" filtra a quien busca dinero fácil y le da confianza a la
cautelosa.

**7. Qué pasa cuando dejas tus datos**
Tres pasos: dejas tus datos → entras al grupo "#1 MQF" → recibes el enlace y los recordatorios.
Con una línea explícita: no se pide ninguna compra para asistir.

**8. Preguntas frecuentes**
Con estas respuestas, que salen de lo que confirmó Briyito:

- *¿Necesito experiencia?* No. La clase empieza desde cero y sin jerga.
- *¿Tengo que crear un producto?* No. El producto ya existe; en la clase se explica cuál es el
  modelo y cómo funciona.
- *¿Cuánto dura?* Alrededor de 90 minutos, en vivo y online.
- *¿Qué pasa después de la clase?* Al final se presenta Sociedad VIP, la estructura comercial con
  la que trabaja Briyito. Es opcional: las condiciones se explican en vivo y cada quien decide
  libremente.
- *¿Tiene algún costo?* La clase es gratuita y no se pide ninguna compra para asistir.
- *¿Y si no puedo conectarme ese día?* Entra igual al grupo: ahí se comparten los recordatorios
  y la información.

**9. Llamado final**
El formulario otra vez, con el contador al lado.

**10. Pie**
Aviso legal (no se garantizan ventas, clientes ni ingresos; no es oferta de empleo; Netflix,
Spotify y Amazon Prime son ejemplos educativos) y enlace a la política de privacidad.

## El formulario y los datos

- **Campos:** nombre, email y WhatsApp. Los tres obligatorios.
- **Botón:** `QUIERO MI CUPO GRATIS`.
- **Consentimiento,** bajo el botón: "Al registrarte recibirás los detalles de la clase y, después,
  correos de Mamá Que Factura. Puedes salirte cuando quieras." Con enlace a la política de privacidad.
- **Al enviar bien:** el formulario se reemplaza por un bloque de confirmación con un botón grande
  **"ENTRAR AL GRUPO #1 MQF"**, además de intentar abrir el grupo automáticamente.
- **Al fallar:** mensaje en rojo dentro del formulario, sin perder lo escrito.
- **Dónde se guarda:** el Apps Script propio de Briyito, con `origen: "clase-vip"`, en una pestaña
  llamada "Clase Sociedad VIP". Como la clase es mensual, todas las ediciones van a la misma
  pestaña y se distinguen por la fecha.
- **Meta Pixel:** `Lead` y `CompleteRegistration` solo cuando el registro quedó guardado de verdad.
- Reutiliza el formulario compartido y la lógica ya probada de `registration.ts`.

## Decisiones que tomé yo

Salieron de la revisión técnica del documento anterior:

1. **Bloque de confirmación tras el envío.** En celular, los navegadores suelen bloquear la ventana
   que se abre después de esperar una respuesta del servidor. Sin este bloque, una mamá podía
   quedarse con el formulario vacío, sin grupo y sin saber qué pasó: justo el objetivo principal roto.
2. **Cuando la fecha pasa, la página no muestra ceros.** El contador desaparece y en su lugar aparece
   "La próxima clase se anuncia en el grupo", con el formulario todavía funcionando. Así la portada
   nunca queda anunciando algo vencido.
3. **La fecha vive en un solo lugar.** Cambiarla cada mes es editar una línea.
4. **Política de privacidad nueva**, en `/privacidad`, enlazada desde el formulario y el pie. Briyito
   no tiene una, y Meta suele exigirla en páginas que piden datos, además de la ley colombiana de
   habeas data. Texto base redactado por mí, para que lo revise alguien con criterio legal.
5. **Imagen para compartir en WhatsApp.** Hoy el sitio apunta a una imagen que no existe y a una
   descripción que promete ingresos. Se genera una imagen a partir de una de las fotos nuevas y se
   reescriben los textos.
6. **Los dos formularios de la página llevan identificadores distintos**, para que no choquen entre sí.
7. **El formulario compartido recibe una variante de color** dorada/ciruela. El Círculo se queda
   exactamente como está.
8. **El enlace "Volver a la masterclass" del Círculo** cambia de texto, porque la portada ya no es
   la masterclass.
9. **La landing actual de la masterclass desaparece** de la portada y queda en el historial de Git.
   No se publica en otra dirección: su fecha ya pasó.
10. **La clase dura unos 90 minutos.** Es mi suposición y aparece en las preguntas frecuentes; si es
    otra duración, se cambia en una línea.

## Lo que hay que hacer por fuera del código

1. **Pegar una línea en el Apps Script** para que estos registros caigan en su propia pestaña. Te paso
   los pasos exactos y el texto.
2. **Confirmar los textos** del encabezado y las preguntas frecuentes.
3. **Hacer revisar la política de privacidad** por alguien con criterio legal.
4. **Enviar los testimonios** cuando los tengas, para agregar la sección.

## Cómo se verifica

- `bun test src` para la lógica de envío, el contador y el estado de "fecha pasada".
- `bun run build` para el sitio completo.
- En el navegador, en computador y en celular: envío exitoso y fallido simulados con datos falsos,
  sin mandar nada real a Google, Meta ni WhatsApp; teléfono válido e inválido; el bloque de
  confirmación; el contador; la página de privacidad; y el Círculo intacto.
- Publicar solo cuando todo lo anterior esté en verde.

## Lo que queda a criterio de quien construye

- Espaciados, tamaños de tipografía y cómo se resuelve el resplandor dorado.
- Si se usan animaciones de aparición. Preferencia: no en el encabezado, para que el formulario nunca
  aparezca en blanco.
- El orden interno de las preguntas frecuentes.
- Nombres de archivos y componentes.
