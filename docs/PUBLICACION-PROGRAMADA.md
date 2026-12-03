# Publicación programada del blog (EmDash + Cron Trigger)

*Revisado el 3-dic-2026. Aplica a producción (`globos-emdash-production`) y a desarrollo (`globos-emdash-development`).*

## Cómo funciona

No hace falta código propio: EmDash 1.1 ya publica con fecha futura y el Worker ya tiene todo conectado.

1. **Programar** guarda la fecha en `scheduled_at` de la entrada (estado `scheduled`). Se hace desde el panel (botón «Programar») o por la API de administración: `POST /_emdash/api/content/blog/{id}/schedule?locale=es` con `{"_rev": …, "scheduledAt": "2026-12-05T11:00:00Z"}`.
2. **Cron Trigger cada minuto** (`"triggers": {"crons": ["* * * * *"]}` en `wrangler.production.jsonc` y `wrangler.jsonc`). Cloudflare llama al `scheduled()` del Worker.
3. **`scheduled: createScheduledHandler()`** (`src/worker-production.ts`, de `@emdash-cms/cloudflare/worker`) ejecuta `runScheduledTasks`: busca en cada colección lo que tiene `scheduled_at` vencido (hasta 100 por colección y minuto), lo publica con `publishedAt = scheduledAt` y borra `scheduled_at`, así que una segunda pasada no hace nada.
4. **Caché (corregido el 3-dic-2026).** Tras cada lote, el manejador de EmDash intenta purgar las etiquetas `[colección, id]` con `cache.purge` de Workers. **Esa purga no llega a la caché de la zona**: un Cron Trigger no tiene zona asociada. En la demostración del 3-dic, el artículo quedó publicado a su hora, pero la página nueva siguió saliendo como 404 desde la caché y el índice y el sitemap sin el artículo (la caché del HTML dura 1 h más 24 h de `stale-while-revalidate`). La purga sí funciona cuando se publica desde el panel, porque esa petición pasa por la zona.

   **Arreglo:** la copia compartida nunca cruza la próxima publicación programada, igual que ya no cruzaba el inicio o el fin de una promoción. `publicCachePolicy` (`src/lib/public-cache.ts`) recibe la próxima `scheduled_at` de cualquier colección pública (`nextScheduledPublication`, `src/lib/cms/snapshot.ts`, una consulta a D1 por render que no sale de caché) y limita `max-age` y `stale-while-revalidate` a esa hora. Entre la hora programada y el tick que la publica (los ticks de producción llegan a los :46 de cada minuto), las copias duran 30 s. Una programación que el cron no publica en 10 minutos (rechazada por una política) deja de limitar la caché, para que una entrada atascada no la apague. El snapshot de contenido en KV cambia de firma porque lee `published_at`, `status` y `scheduled_at` del primario de D1, así que el render siguiente ya trae el artículo.
5. **Anuncios.** Los inserta la plantilla al pintar el artículo (`src/lib/ads/`); un artículo programado sale con sus bloques como cualquier otro.

Las pruebas `tests/scheduled-publishing.test.ts` fijan ese contrato (cron en los dos Workers, export `scheduled`, etiqueta `blog` en la caché compartida, `scheduled_at` en la firma del snapshot, la caché acotada por la próxima salida y el aviso a IndexNow). Si alguien quita una de esas piezas, `npm run test:migration` falla.

## Evidencia

- 19-nov-2026: `decoracion-de-dinosaurios-con-globos`, programado el 11-nov para las 14:00 UTC, quedó con `publishedAt` 2026-11-19T14:00:00Z y `updatedAt` 14:00:49Z: lo publicó el cron.
- 3-dic-2026: demostración con un artículo programado a pocos minutos. Resultado en la sección siguiente.

## Demostración del 3-dic-2026

**En desarrollo** (`globos-emdash-dev`): `decoracion-navidena-para-puertas-con-globos` programado a las 10:28:00 UTC → publicado por el cron (`publishedAt` 10:28:00), visible a las 10:28:52 con sus 2 imágenes internas, 7 bloques de anuncio, en `/blog/` y en el sitemap, con `FAQPage` y `BlogPosting`. Ahí se vio que el componente de imagen nativo de EmDash pedía `/_image` y daba 404; se cambió por `RichImage.astro` (PR #34).

**En producción** (`globos-emdash-production`, versión `383f21fb`), mismo artículo programado a las 10:37:00 UTC:

| Hora (UTC) | Qué pasó |
|---|---|
| 10:32:59 | Carga con `release-2026-12-03-contenido.ts --at=2026-12-03T10:37:00Z --publish`: estado `scheduled` |
| 10:33:04-10:33:27 | Artículo 404, fuera de `/blog/` y del sitemap; los tres ya en caché (HIT) |
| 10:37:46 | Tick del cron: `[scheduled] Published 1 scheduled item(s)`; `publishedAt` = 10:37:00 |
| 10:38:00-10:38:13 | **Fallo:** el CMS lo da por publicado, pero la URL sigue en 404 desde caché (`age: 300`) y `/blog/` y el sitemap sin el artículo. La purga del cron no llega a la caché de la zona |
| 10:39:46 | Aviso a IndexNow, una sola vez, según lo previsto: `api.indexnow.org` respondió 429 (luego se pasó a `bing.com/indexnow`, que responde 200) |
| 10:41 | Desplegado el arreglo (PR #35, versión `9e9bd202`): artículo 200 con 7 bloques de anuncio, `FAQPage` y `BlogPosting`, 2 imágenes internas por `/cdn-cgi/image` (200), presente en `/blog/` y en `/sitemaps/sitemap-blog.xml` |

**Segunda demostración, ya con el arreglo y sin tocar nada** (`tanque-de-helio-para-globos`, adelantado del 5-dic a las 10:54:00 UTC con `scripts/cms/reprogramar.mjs`):

| Hora (UTC) | Artículo | `/blog/` | Sitemap |
|---|---|---|---|
| 10:50:38-10:52:19 | 404 (MISS → HIT) | sin el artículo (HIT) | sin el artículo (HIT) |
| 10:54:12 | 404 `EXPIRED` | `EXPIRED` | `EXPIRED`: las copias caducaron a la hora programada |
| 10:54:32-10:54:48 | 404 | sin el artículo | sin el artículo: copias de 30 s mientras llega el tick |
| 10:55:06 | el CMS ya lo da por publicado (`publishedAt` 10:54:00, tick de las 10:54:46) | | |
| **10:55:22** | **200, 7 bloques de anuncio** | **aparece** | **aparece** |

Del momento programado a verse en el índice: 82 s, sin despliegue ni purga manual.

## Refuerzos programados (revisiones de artículos ya publicados)

Un artículo publicado también puede llevar una **revisión programada**: la versión en vivo no cambia hasta la fecha y el cron publica la revisión igual que un artículo nuevo (probado en desarrollo el 3-dic: palabra clave de prueba programada a las 11:10 UTC, en vivo en el tick siguiente, luego revertida).

- **Herramienta:** `node --import tsx scripts/cms/refuerzo.ts --environment=production --slug=<slug> [--publish] [--rehacer]`. Lee `docs/editorial/2026-12-03/refuerzos/<slug>.md` (secciones nuevas con anclas `<!-- al final de: ## Título -->` o `<!-- antes de: ## Título -->`) y `refuerzos/<slug>.json` (fecha `at`, palabras clave nuevas, FAQ, reemplazos puntuales). Inserta sobre el cuerpo en vivo sin reconvertirlo (conserva tablas e imágenes), fija `editorial_updated_at` = fecha del refuerzo (la fecha de modificación visible y la del schema solo cambian ese día), no toca la fecha de publicación original y exige el dictamen `PUBLICAR` en `verificacion/refuerzo-<slug>.md`. Valida que cada enlace interno nuevo ya esté publicado en esa fecha. `--rehacer` vuelve a armar un refuerzo ya programado desde el respaldo de la versión publicada (`.data/refuerzos/<entorno>/<slug>-antes.json`).
- **Ojo:** mientras hay un refuerzo pendiente, la API de administración devuelve el **borrador** al leer la entrada; la página pública sigue mostrando la versión publicada. No edites esa entrada en el panel sin mirar el borrador.
- **IndexNow** también avisa cuando sale un refuerzo (`editorial_updated_at` en la ventana del minuto).
- 12 refuerzos programados del 5 al 30-dic-2026 a las 11:30 UTC (ver `connexis.co/docs/informes/2026-12-03-adsense/globos-calendario-editorial.md`).

## Cambiar la fecha de algo programado

Usa siempre `node scripts/cms/reprogramar.mjs --environment=production --slug=<slug> --at=<ISO>`: mueve `scheduled_at` y también `original_published_at` (la fecha que se ve). Reprogramar desde el panel deja la fecha visible vieja: así salió «Tanque de helio» el 3-dic mostrando el 5-dic (corregido).

## Prueba de punta a punta con una entrada de prueba (3-dic-2026, desarrollo)

`.data/estudio/e2e_dev.ts` (no versionado) crea una entrada de prueba en el clúster de arcos, la programa a 2-3 minutos y mide cada 15 s; al final la borra.

| Hora (UTC) | Qué pasó |
|---|---|
| 11:39:59 | Creada y programada para las 11:42:00 (`scheduled`), 404, fuera del índice, del sitemap y del índice del pilar |
| 11:42:42 | Publicada por el cron: 200, en `/blog/`, en `sitemap-blog.xml` y en «Todas las guías de arcos y guirnaldas» del pilar, con sus anuncios |
| 11:42:53 | Borrada: 404 y fuera del índice y del sitemap |

En desarrollo la caché se salta (autenticación básica) y no hay IndexNow; esas dos piezas se comprobaron en producción con las demostraciones de la mañana y con la salida de San Valentín (ver abajo).

**En producción, 3-dic 14:00 UTC, con un artículo real** (`decoracion-de-san-valentin-con-globos`): las copias en caché caducaron a las 14:00:11; el cron lo publicó en el tick de las 14:00:46; a las 14:01:25 daba 200 con 6 anuncios y estaba en `/blog/`, en el sitemap y en el índice del pilar (85 s). El aviso automático a IndexNow recibió 429 de Bing; un reintento manual a las 14:05 dio 200. Si el 429 se repite, conviene un reintento dentro del aviso.

## Salida de San Valentín en producción (3-dic-2026)

Programado a las 14:00:00 UTC. El CMS lo dio por publicado a las 14:01:02 y a las 14:01:25 ya daba 200, con 6 anuncios, en `/blog/`, en el sitemap y en la guía principal. Bing respondió 429 al aviso de IndexNow: si se repite, conviene agregar un reintento.

## Operación

- **Ver lo programado:** `node scripts/cms/programados.mjs --environment=production` (solo lee; muestra la hora en UTC y en Bogotá y los últimos publicados).
- **Cargar un lote con fechas:** `node --import tsx scripts/cms/release-2026-12-03-contenido.ts --environment=production --publish` (sin `--publish` solo simula). Cada artículo lleva su `publishAt` en `docs/editorial/2026-12-03/meta/<slug>.json`; si la fecha ya pasó, se publica al momento.
- **Cambiar una fecha:** en el panel, abrir la entrada y reprogramar; o volver a llamar a `/schedule` con la nueva fecha.
- **Despublicar o adelantar:** en el panel, «Publicar ahora» o «Quitar programación».
- **Hora recomendada:** 11:00 UTC (06:00 en Bogotá y Lima, 05:00 en Ciudad de México, 12:00 en Madrid).

## Qué revisar si algo no sale

1. Que el Worker en producción tenga el cron: Cloudflare › Workers › `globos-emdash-production` › Settings › Trigger events. `npm run deploy:prod` lo publica junto con el código, a partir de `wrangler.production.jsonc`.
2. Registros: `npx wrangler tail globos-emdash-production --config wrangler.production.jsonc` y buscar `[scheduled]` / `[scheduled-publish]`. Un artículo rechazado por una política (`PUBLISH_REJECTED`, p. ej. `globos-integrity` por búsqueda principal duplicada) se queda programado y no se publica: corregirlo en el panel.
3. Que la entrada no tenga un borrador pendiente con errores (el panel lo muestra).
4. Si la caché sirve el índice viejo: cada despliegue vacía la caché HTML; para forzar sin desplegar, publicar cualquier cambio en el blog purga la etiqueta `blog`.
