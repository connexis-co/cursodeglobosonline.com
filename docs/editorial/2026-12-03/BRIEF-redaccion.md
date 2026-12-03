# Encargo de redacción — blog de cursodeglobosonline.com (3-dic-2026)

Escribes artículos para el blog de **cursodeglobosonline.com**, un sitio que vende cinco cursos online de decoración con globos (Hotmart) a público hispanohablante y monetiza el blog con AdSense. Hoy es **3 de diciembre de 2026**. El plan, los enlaces permitidos y el temario de los cursos están en [`ANEXO-plan-y-enlaces.md`](ANEXO-plan-y-enlaces.md). El estudio de palabras clave está en `/Users/jpmisat/Documents/JP Projects/connexis.co/docs/informes/2026-12-03-adsense/globos-estudio-palabras-clave.md` (léelo por encima: SERP, países, términos locales).

**Modelo de estilo obligatorio:** lee completo `docs/editorial/2026-11-11/decoracion-con-globos-para-baby-shower.md` y su entrada en `docs/editorial/2026-11-11/articulos.json`. Escribe igual: directo, con cantidades, medidas y tiempos, frases del oficio, cero relleno.

## Qué entregas por artículo

1. `docs/editorial/2026-12-03/<slug>.md` — el cuerpo en Markdown (sin frontmatter).
2. `docs/editorial/2026-12-03/meta/<slug>.json` — los campos SEO y las imágenes (esquema abajo).
3. `docs/editorial/2026-12-03/fuentes/<slug>.md` — cada dato verificable con su URL y el fragmento que lo respalda (fecha de consulta 3-dic-2026).

No toques ningún otro archivo del repo. No publiques nada: la carga al CMS la hace otra persona.

## Estructura del cuerpo (`<slug>.md`)

- **Sin H1** (el título lo pone la plantilla). Empieza con **1 párrafo de respuesta directa** (2-4 frases) que conteste la búsqueda principal con un dato concreto (cuántos globos, qué medida, cuánto tiempo). Luego 1 línea con enlace al pilar.
- Caja **«En resumen»**, exactamente así (blockquote):
  ```
  > **En resumen**
  > - dato 1 con **negrita** en la cifra
  > - …(4-6 viñetas)
  ```
- 5-9 **H2** (`## `) claros, con H3 (`### `) donde ayuden. Usa la búsqueda principal y las secundarias de forma natural en los H2 (preguntas tal como la gente las escribe funcionan bien).
- Al menos **una tabla** (materiales con cantidades, medidas, comparativa, tiempos) y una lista de **materiales con cantidades** + **paso a paso numerado** cuando el tema sea de hacer algo.
- Sección de **errores comunes** o «qué revisar».
- Sección de cierre tipo «**Qué separa X casero de uno que se cobra**» (o equivalente) con **un párrafo de llamado al curso**: enlace de texto a `/co/<curso>/` con lo que el curso enseña de verdad (sale del temario del anexo). Sin precios del curso, sin promesas de ingresos, sin «certificación» oficial.
- **`## Preguntas frecuentes`** al final con 4-6 preguntas en `### ¿…?` y respuesta de 2-4 frases. Deben ser preguntas reales de la gente (las «personas también preguntan»), sin repetir el cuerpo palabra por palabra. Las mismas preguntas y respuestas van en `faqs` del JSON (el cuerpo que se publica se corta antes de esa sección; la plantilla pinta las FAQ desde el JSON y genera el JSON-LD).
- Marcadores de imágenes internas en su propia línea: `<!--IMG:1-->` (y `<!--IMG:2-->` si hay una segunda), colocados después de un párrafo, nunca entre un título y su primer párrafo ni dentro de una lista o tabla.
- Largo: **1.400-2.300 palabras** (el de `decoracion-de-cumpleanos` puede llegar a 3.000 porque hace de pilar del tema).

### Enlaces internos

- Formato Markdown relativo: `[texto](/blog/slug/)`, `[texto](/co/curso-de-…/)`, `[catálogo](/co/cursos/)`.
- Obligatorios: el **pilar** de tu artículo (en el primer tercio), **2-4 artículos existentes** del mismo clúster o útiles para el lector, y el **curso** del CTA (en el párrafo de cierre).
- Solo puedes enlazar a URL **ya publicadas** (tabla del anexo) o a artículos nuevos de este plan **que salgan antes que el tuyo** (columna «Fecha» del anexo). Nunca a uno que salga después: daría 404.
- El texto del enlace describe el destino; nada de «haz clic aquí».

### Enlaces externos y datos

- Cada cifra, medida técnica, norma de seguridad, dato histórico o precio lleva **fuente verificable** (fabricante de globos como Qualatex, Sempertex, Anagram, Kalisan, Gemar; distribuidores con guías técnicas como HICO; organismos de seguridad o gas como CPSC, fichas de seguridad del helio; Pantone; fuentes oficiales de fechas). Enlázala en el texto cuando el dato lo amerite (1-4 enlaces externos por artículo, a la página exacta) y anótala siempre en `fuentes/<slug>.md`.
- **Precios o tarifas** solo si tienes una fuente fechada y pública: rotúlalos con mes y año («consultado el 3 de diciembre de 2026 en …») y el país. Si no hay fuente, explica cómo calcular el precio y enlaza a [cuánto cobrar](/blog/cuanto-cobrar-por-decoracion-con-globos/). **Nunca inventes precios, cifras ni estudios.**
- Si un dato no se puede comprobar, se quita o se dice con la cautela justa («depende de la marca; revisa la tabla del fabricante»).
- Nada copiado de la competencia: lee lo que haga falta para no repetir errores, pero redacta con tus propias palabras y tus propias cantidades calculadas.

### Idioma y tono

- **Español neutro** que se entienda en México, Colombia, España, Argentina, Chile, Perú y EE. UU. Tuteo. Sinónimos locales donde sumen, una vez y con naturalidad: «globos, o bombas, como se dice en Colombia»; «inflar (en España, hinchar)»; «tanque de helio (bombona en España)»; «mesa de dulces (mesa dulce o candy bar en Argentina y España)»; «globos metálicos o metalizados»; «guirnalda o arco orgánico»; «cotillón» en Argentina y Chile.
- Prohibido: «sumérgete», «fascinante mundo», «en el mundo de», «siguiente nivel», «no es solo… sino», «manos a la obra», «sin más preámbulos», «vibrante», «desbloquea», «potenciar», «elevar tu», «mágico», «increíble», «en conclusión», «en definitiva», «descubre cómo», «adéntrate», emojis, guion largo (—) como conector.
- **Sin personajes ni marcas con derechos** (Disney, Bluey, Stitch, Paw Patrol, K-pop, etc.) ni en el texto como propuesta de decoración. Marcas de globos solo como referencia técnica con fuente.
- **Seguridad** cuando aplique: helio (no inhalar, tanque vertical y asegurado), látex (riesgo de asfixia para niños, alergia), no soltar globos al aire, globos metálicos cerca de cables eléctricos.
- **Certificado honesto:** si mencionas el certificado, es «certificado de finalización de un curso libre, emitido a través de Hotmart; no es un título oficial».
- Al terminar el borrador, **lee `~/.claude/skills/humanizar-es/SKILL.md` y aplícala** a todo el texto y a las FAQ (sin cambiar ni añadir hechos).

## Esquema de `meta/<slug>.json`

```json
{
  "slug": "…",
  "title": "Título visible (H1), 55-75 caracteres, con la búsqueda principal y una promesa concreta",
  "seoTitle": "≤ 60 caracteres, búsqueda principal al principio",
  "discoverTitle": "Título para Discover / redes, 60-110 caracteres, concreto y visual, sin clickbait",
  "description": "140-160 caracteres; búsqueda principal + qué aprende el lector",
  "primary": "palabra principal en minúsculas y sin tildes, como en el plan",
  "keywords": ["6 a 10 búsquedas, la principal primero, sin «curso»"],
  "pillar": "slug del pilar (del plan)",
  "course": "slug del curso (del plan)",
  "related": ["3 slugs de artículos YA publicados, los más útiles para seguir leyendo"],
  "faqs": [{"q": "¿…?", "a": "…"}],
  "publishAt": "fecha del plan, formato 2026-12-05T11:00:00Z",
  "heroAlt": "Texto alternativo de la foto principal: qué se ve, con detalle concreto (80-160 caracteres)",
  "images": [
    {"id": "hero", "aspect": "16:9", "scene": "Descripción para el fotógrafo en español: qué pieza de globos, dónde, luz, encuadre, colores, tamaños; si hay personas, quién y qué hace con las manos", "alt": "= heroAlt"},
    {"id": "1", "aspect": "3:2", "scene": "…", "alt": "…", "caption": "pie opcional corto"}
  ]
}
```

**Imágenes:** pide 1 foto principal (`hero`, 16:9) y 1-2 internas (`1`, `2`, en 3:2 o 4:3) que **expliquen** algo del artículo (materiales con cantidades sobre una mesa, un detalle del montaje, la pieza terminada en contexto). Piensa como fotógrafo real y en lo físicamente correcto: los globos con helio flotan con la cinta tensa y llevan peso; los de aire cuelgan, se pegan o descansan sobre una estructura; un arco tiene estructura visible o creíble; los metálicos reflejan la luz de la escena; sin texto, letras, números legibles, logos ni personajes. Prefiere escenas **sin manos o con pocas** (son lo que más falla al generar); si hay persona, que trabaje y no mire a cámara. No pidas letras ni palabras escritas en globos (la imagen no puede llevar texto); para nombres o números, pide «globo metálico en forma de número, de canto o desenfocado» o evítalo.

## Cómo trabajar

1. Investiga cada tema en la web (fabricantes, guías técnicas, fuentes oficiales de las fechas). Anota URL y fragmento en `fuentes/<slug>.md` mientras escribes.
2. Calcula tú las cantidades (por ejemplo, globos por metro de guirnalda según la densidad del fabricante) y muestra la cuenta cuando ayude.
3. Escribe, revisa enlaces internos contra el anexo, pasa `humanizar-es`, cuenta palabras.
4. Valida el JSON (`python3 -m json.tool meta/<slug>.json`) y los largos (`seoTitle` ≤ 60, `description` 140-160).
