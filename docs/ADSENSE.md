# AdSense en cursodeglobosonline.com

Desde el 3-dic-2026. El sitio es de categoría «venta con blog»: hay anuncios **solo en el blog**, más un bloque en el footer de esas mismas páginas. La venta de los cursos sigue siendo lo principal.

- Editor: `ca-pub-6213862553989716`. `public/ads.txt` ya tiene su línea.
- Auto ads está **desactivado** en AdSense para este dominio: solo se ven los bloques manuales de aquí.
- El sitio no tiene CMP propio. El mensaje de privacidad lo pone AdSense (Funding Choices), configurado en su panel.

## Archivos

| Archivo | Qué hace |
|---|---|
| `src/lib/ads/config.ts` | **Única configuración**: cliente, espacio → `slot` y atributos `data-*`, alto reservado por espacio, reglas de densidad e interruptor `ADS_ENABLED`. |
| `src/lib/ads/placement.ts` | Decide dónde van los anuncios dentro del cuerpo (Portable Text) de un artículo. |
| `src/themes/globos-classic/components/ads/AdSlot.astro` | Un bloque: rótulo «Publicidad», caja crema con alto reservado y el `<ins>` (sin la clase `adsbygoogle` hasta el push). |
| `src/themes/globos-classic/components/ads/AdsRuntime.astro` | Incluye el gestor solo si hay algún slot configurado. |
| `src/scripts/ad-manager.ts` | Carga diferida de `adsbygoogle.js` y push perezoso de cada bloque. |
| `tests/ads-placement.test.ts` | Pruebas de inserción, y de que las páginas de venta no tienen anuncios. |

## Espacios

| Espacio | Slot | Dónde |
|---|---|---|
| `articulo-arriba` | 7802926132 | Tras la introducción, antes del primer H2 (o tras los 3 primeros párrafos). |
| `articulo-medio` | 8924436112 | In-article. Hasta 3 por artículo (1 cada 500 palabras), con al menos 4 párrafos entre anuncios, preferiblemente justo antes de un H2. Repartidos por el texto y nunca en el último tramo. |
| `articulo-final` | 8402139047 | Antes de las preguntas frecuentes, que lo separan del CTA del curso. Si el artículo no tiene preguntas, va tras la caja del autor. |
| `multiplex-final` | 1521210938 | Antes de «Sigue leyendo». Lleva `mt-28` para quedar lejos del formulario de comentarios y del CTA lateral fijo. |
| `listado` | 3863681128 | `/blog/`: entre temas cada ~6 tarjetas (máximo 3, nunca antes de la llamada a los cursos). `/blog/autor/…`: cada 6 tarjetas (máximo 2). |
| `footer` | 3879158843 | Banda antes del footer, solo en las páginas con `ads` (las del blog). |

Las páginas activan los anuncios con la prop `ads` de `BaseLayout` (hoy: `blog/[slug]`, `blog/index` y `blog/autor/[slug]`). Portada, `/[país]/…` (catálogo, categorías, ciudades, fichas), `/landing/…`, contacto, nosotros, legales, 404, videos y recursos **no** la activan, así que no cargan ni el script. Una página nueva queda sin anuncios mientras no reciba `ads`.

## Reglas que cumple

- Los bloques display usan `data-ad-format="rectangle, horizontal"` en lugar del `auto` del código de AdSense: en móvil, `auto` llegó a servir un anuncio vertical de 812 px (una pantalla entera) en `/blog/`.

- Rótulo «Publicidad» y alto reservado: 280 px; el multiplex, 620 px en móvil y 420 px en escritorio. Sin CLS aunque el bloque quede vacío.
- En móvil la caja ocupa todo el ancho de la pantalla, para que `data-full-width-responsive` no se recorte.
- `adsbygoogle.js` se carga **una vez**, cuando el navegador queda libre tras el `load` o con la primera interacción. Cada bloque se pide al estar a 1,25 pantallas, con un solo push por bloque.
- No se pide un bloque a menos de 100 px (en vertical) de un CTA (`[data-cta]`, `[data-ad-guard]`, `a[data-track^="click_"]`), de enlaces a Hotmart o WhatsApp, o de un formulario. Los elementos fijos o sticky no cuentan.
- Un bloque vacío (`unfilled`) se retira cuando no está a la vista.
- Solo pide anuncios en `cursodeglobosonline.com`/`www`. Nunca en dev, previews ni localhost, ni para navegadores automatizados. `?ads_debug` lo fuerza para revisar.

## Operación

- **Cambiar o apagar un bloque:** editar `slot`/`attrs` en `src/lib/ads/config.ts`. Con `slot: ''` el espacio se apaga, y con `ADS_ENABLED = false` se apagan todos. Luego `npm run deploy:prod`.
- **Desplegar:** `npm run deploy:prod` (cada versión del Worker vacía la caché HTML).
- **Revertir a la versión sin anuncios:** `npx wrangler rollback 714439ba-5883-4044-a32b-c3690b450291 --name globos-emdash-production -m "quitar AdSense"`.
- **Revisar en el navegador:** en `document.querySelectorAll('[data-adslot]')`, `data-adslot-state` vale `requested`, `filled`, `unfilled`, `too-close` o `skipped-dev`.
