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

(Se completa con la prueba en vivo: hora programada, hora de publicación, aparición en `/blog/`, en `/sitemaps/sitemap-blog.xml` y bloques de anuncio en el artículo.)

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
