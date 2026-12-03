# Enlaces de afiliado en el blog

Bloque «Lo que necesitas para este montaje» al final de los artículos, después del CTA del curso. Cada producto enlaza a la tienda que corresponde al país del lector:

| País | Primero | Si no hay enlace |
|---|---|---|
| Colombia | Mercado Libre Colombia | Amazon.com |
| México | Mercado Libre México → Amazon México | Amazon.com |
| España | Amazon España | (no se muestra) |
| EE. UU. | Amazon.com | — |
| Argentina, Chile | Mercado Libre del país | Amazon.com |
| Otros | Amazon.com | — |

Por qué existe: en la tienda contra entrega con Dropi no hay margen, así que se monetiza con contenido. El informe está en `connexis.co/docs/informes/2026-12-03-adsense/globos-tienda-propuesta.md`, §0 y §7.

## Archivos

| Archivo | Qué hace |
|---|---|
| `src/lib/afiliados/config.ts` | **Única configuración.** IDs por programa, orden por país y constructor de búsquedas de Amazon. Un programa con `id: ''` está apagado. |
| `src/lib/afiliados/productos.ts` | 26 productos (nombre, para qué sirve, búsqueda en español e inglés), los enlaces de Mercado Libre pegados (`ENLACES_ML`) y qué artículo muestra cuáles (`ARTICULOS`, 77 artículos, incluidos los programados hasta febrero de 2027). |
| `src/lib/afiliados/pais-cliente.ts` | País del lector en el navegador: elección guardada, luego `/cdn-cgi/trace` y luego zona horaria. Las páginas se cachean, por eso no se usa `cf-ipcountry`. |
| `src/themes/globos-classic/components/blog/AfiliadosBlock.astro` | El bloque. Sale oculto y solo se muestra si hay al menos un enlace para el país del lector. |
| `src/pages/blog/[slug]/index.astro` | Lo coloca después del CTA del curso. |
| `src/scripts/ad-manager.ts` | `[data-afiliados]` está en la lista protegida: ningún anuncio a menos de 100 px. |
| `tests/afiliados.test.ts` | Ruta por país, etiquetas, apagado sin IDs y consistencia del catálogo. |

**Estado al crearlo (3-dic-2026): todo apagado.** Sin IDs no se renderiza nada, así que producción queda igual que antes.

## Activar

### Mercado Libre Colombia (lo primero)

1. JP se inscribe en «Afiliados y Creadores» (mercadolibre.com.co/l/afiliados) con RUT, municipio habilitado, cuenta bancaria y Mercado Pago.
2. En `config.ts`, poner cualquier valor en `PROGRAMAS['ml-co'].id`. Lo práctico es su ID o usuario de afiliado, como referencia.
3. Con la sesión de JP abierta en el panel de afiliados, generar un enlace por producto. Conviene un producto concreto con buena reputación (verde o amarilla) y buen precio. Pegarlo en `ENLACES_ML`:
   ```ts
   export const ENLACES_ML = {
     'inflador-electrico': { 'ml-co': 'https://mercadolibre.com/sec/XXXX' },
     // …
   };
   ```
   Un producto sin enlace de Mercado Libre cae a Amazon.com en Colombia (si está activo) o no se muestra.
4. Revisar los enlaces cada 2–3 meses: Mercado Libre retira publicaciones.

### Amazon (EE. UU., México, España)

Basta con pegar la etiqueta de cada programa (`xxxxx-20`) en `PROGRAMAS['amazon-us' | 'amazon-mx' | 'amazon-es'].id`. Los enlaces son búsquedas con `tag=`. Amazon cierra la cuenta si no hay 3 ventas en los primeros 180 días.

### Publicar

```sh
npm run test:migration   # incluye tests/afiliados.test.ts
npm run check
npm run deploy:prod      # desde un árbol alineado con feat/seo-diseno-globos-2026-11-11 (ver docs/ADSENSE.md)
```

Revisar en producción un artículo (por ejemplo `/blog/arco-de-globos/`) desde Colombia y desde otro país (con `localStorage.setItem('cdgo-country','es')` en la consola). En GA4, los clics llegan como el evento `click_affiliate` (`program`, `product`, `article`, `country`).

## Apagar

Vaciar los `id` en `config.ts` y desplegar. El bloque desaparece de todos los artículos.

## Reglas

- Aviso visible de afiliación y `rel="sponsored nofollow noopener"` en cada enlace. Lo piden Amazon, la FTC y la guía de la SIC sobre publicidad.
- El bloque va **después** del curso: el curso propio es lo que más deja por visita.
- No recomendar productos con personajes con licencia ni helio a domicilio si la tienda no lo despacha a ese país.
- Artículo nuevo: agregar su slug en `ARTICULOS` con 2–5 productos. El test valida que existan.
