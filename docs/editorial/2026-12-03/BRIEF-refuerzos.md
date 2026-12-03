# Encargo de refuerzo — 12 artículos ya publicados (dic-2026)

Refuerzas artículos que ya están publicados y posicionan en cursodeglobosonline.com. No los reescribes: les agregas lo que les falta para competir por sus palabras grandes y para que el lector se lleve algo que no tenía. Cada refuerzo sale como **revisión programada**: la versión en vivo no cambia hasta su fecha, y ese día el sitio muestra la fecha de actualización real. La fecha de publicación original no se toca.

Reglas de estilo, fuentes, idioma, seguridad y certificado honesto: las de [`BRIEF-redaccion.md`](BRIEF-redaccion.md) y [`ANEXO-fase2.md`](ANEXO-fase2.md) (léelos). Temario real de los cursos: sección «Cursos» de [`ANEXO-plan-y-enlaces.md`](ANEXO-plan-y-enlaces.md).

## Qué lees de cada artículo

`docs/editorial/2026-12-03/refuerzos/base/<slug>.vivo.md`: copia de lectura del artículo en vivo, con sus títulos H2 y H3 exactos, su descripción, sus palabras clave y sus FAQ. Léelo entero antes de escribir. Mira también la página en vivo (`https://cursodeglobosonline.com/blog/<slug>/`) y el SERP de su búsqueda principal para ver qué cubren los tres primeros y este no.

## Qué agregas (de fondo, no maquillaje)

Entre **350 y 800 palabras nuevas** por artículo, en 1 a 3 secciones, elegidas por lo que falta. Prioridad:

1. **Materiales con cantidades y costo** para el montaje principal: tabla con cantidades calculadas y, si hay 3 o más publicaciones reales con precio, **rango de precio fechado por país** («consultado el 3 de diciembre de 2026 en Mercado Libre México») con URLs en `fuentes/`. Sin tiendas enlazadas, sin «compra aquí».
2. **Las búsquedas grandes que el texto no cubre** (columna «Palabras» de la tabla de abajo): una sección que las responda de verdad, no una mención.
3. **Errores comunes o qué revisar** si no existe.
4. **Enlaces a los artículos nuevos** que ya estén publicados para la fecha del refuerzo (tabla de fechas en `ANEXO-fase2.md`, sección «Fechas y URL enlazables»: solo fechas anteriores a la del refuerzo) y a la guía madre del tema cuando corresponda (cumpleaños → `/blog/decoracion-de-cumpleanos/`, desde el 7-dic; bebé → `/blog/decoracion-con-globos-para-baby-shower/`, desde el 17-dic).
5. **FAQ**: revisa las existentes; puedes reemplazar la lista entera (4 a 6 preguntas reales de «Más preguntas»), sin repetir el cuerpo.

Nada de cambiar el título, la URL ni la fecha de publicación. Nada de «actualizado para 2027» como gancho vacío. Si un dato viejo del artículo está mal o vencido, corrígelo con un reemplazo puntual y su fuente.

## Qué entregas por artículo

1. `docs/editorial/2026-12-03/refuerzos/<slug>.md`: **solo lo nuevo**, en bloques que empiezan con un ancla en su propia línea:
   ```
   <!-- al final de: ## Título H2 exacto del artículo -->
   ## Título de la sección nueva

   Texto en Markdown, con tablas, listas y enlaces como en el brief.

   <!-- antes de: ## Otro título exacto -->
   ### Subsección nueva
   …
   ```
   `al final de` inserta al terminar esa sección (antes del siguiente H2); `antes de` inserta justo antes de ese título. Con `###` funciona igual para un H3. El título del ancla tiene que ser **idéntico** al de la copia `.vivo.md` (sin el `#` del título del artículo). Sin H1, sin marcadores de imagen, sin «Preguntas frecuentes» (las FAQ van en el JSON).
2. `docs/editorial/2026-12-03/refuerzos/<slug>.json`:
   ```json
   {
     "slug": "…",
     "at": "fecha de la tabla de abajo, 2026-12-05T11:30:00Z",
     "motivo": "una línea: qué agrega y por qué (para la bitácora)",
     "keywordsAdd": ["búsquedas nuevas que ahora sí cubre"],
     "faqs": [{"q": "¿…?", "a": "…"}],
     "reemplazos": [["frase exacta que hoy está en el artículo", "frase nueva"]]
   }
   ```
   `faqs` y `reemplazos` son opcionales. Cada frase vieja de `reemplazos` debe aparecer **una sola vez** y dentro de un mismo tramo de texto (sin cruzar negritas ni enlaces): copia frases cortas y exactas de la copia `.vivo.md`. Úsalos para corregir datos o para mejorar el primer párrafo en los de temporada (gancho de la fecha + un dato del oficio).
3. `docs/editorial/2026-12-03/fuentes/refuerzo-<slug>.md`: cada dato nuevo con URL y fragmento (consultado el 3-dic-2026).

Al terminar, aplica `~/.claude/skills/humanizar-es/SKILL.md` a lo nuevo y valida el JSON. Prueba la carga en seco (no publica nada, solo valida anclas, reemplazos y enlaces):

```bash
cd /Users/jpmisat/dev/cursodeglobosonline-contenido
node --import tsx scripts/cms/refuerzo.ts --environment=production --slug=<slug>
```

Si da error, corrige el `.md` o el `.json` hasta que pase. **Nunca uses `--publish`**: lo hace otra persona después de la verificación.

## Los 12

| Fecha (`at`) | slug | Palabras grandes que tiene que cubrir (7 países, al mes) | Productos que conviene nombrar en materiales (sin enlaces) |
|---|---|---|---|
| 2026-12-05T11:30:00Z | `decoracion-con-globos-para-graduacion` | decoración de graduación 8.410; para graduación 5.620; globos de graduación 5.930; adornos para pared 5.930; **decoración de grados** (Colombia 2.900, pico de 14.800 en noviembre: la temporada es ahora) | números del año, globos dorados y cromados, birretes |
| 2026-12-08T11:30:00Z | `arco-de-globos` | arco de globos 24.400 (MX 9.900); arco de globos sencillo, sin base, medio arco | inflador eléctrico, cinta para arco, puntos adhesivos, kit de guirnalda, estructura |
| 2026-12-10T11:30:00Z | `decoracion-para-ano-nuevo-con-globos` | decoración de Año Nuevo con globos 4.640; números 2027; cuenta regresiva; globo con confeti para medianoche | números del año, confeti, cañón de confeti, cromados |
| 2026-12-12T11:30:00Z | `decoracion-con-globos-para-hombre` | para hombre 14.270; sencillo y sorpresa 7.980; sencillo 5.030 | globos negro y dorado, números metalizados, cortina |
| 2026-12-14T11:30:00Z | `decoracion-con-globos` | decoración con globos 21.120 (MX 12.100); decoración de globos 9.420; decoración con globos sencilla | globos pastel o cromados, inflador, cinta |
| 2026-12-16T11:30:00Z | `decoracion-con-globos-para-mujer` | para mujer 12.140; sencilla; elegante | rosa y dorado, letrero, cortina |
| 2026-12-19T11:30:00Z | `decoracion-revelacion-de-genero-con-globos` | revelación de género 7.620 + 5.710; globo gigante con confeti; ideas sencillas | globo gigante con confeti, cañón de confeti, globos pastel |
| 2026-12-21T11:30:00Z | `bouquet-de-globos` | bouquet de globos 10.550; con helio y sin helio; con burbuja | globo burbuja, varillas, helio, pesas |
| 2026-12-23T11:30:00Z | `decoracion-con-globos-para-bautizo` | bautizo 7.100 + 6.500 + 6.170; sencilla; para niño y para niña | globos pastel, letrero, soporte de mesa |
| 2026-12-26T11:30:00Z | `decoracion-con-globos-para-boda` | decoración de bodas 8.360; boda civil; sencilla | kit de guirnalda blanco y dorado, estructura, luces |
| 2026-12-28T11:30:00Z | `globoflexia` | globoflexia 6.940; figuras fáciles; para principiantes | globos 260, inflador manual |
| 2026-12-30T11:30:00Z | `decoracion-de-dinosaurios-con-globos` | decoración de dinosaurios 5.650; sencilla; para niño | set de globos de dinosaurio, guirnalda verde |

Devuelve como máximo 5 líneas: palabras nuevas por artículo, secciones agregadas, resultado de la carga en seco y cualquier dato que no pudiste confirmar.
