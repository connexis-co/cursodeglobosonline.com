# Lote editorial del 3-dic-2026: 32 artículos para diciembre de 2026 y enero de 2027

Estudio y calendario: `connexis.co/docs/informes/2026-12-03-adsense/globos-estudio-palabras-clave.md` y `globos-calendario-editorial.md`. Informe de cierre: `globos-contenido.md` en la misma carpeta.

## Qué hay aquí

| Ruta | Qué es |
|---|---|
| `BRIEF-redaccion.md`, `BRIEF-verificacion.md` | Encargos a redactores y verificadores (reglas de estilo, datos, enlaces, certificado honesto, imágenes) |
| `ANEXO-plan-y-enlaces.md` | Plan con fecha, clúster, pilar, curso y palabras de cada artículo; URLs enlazables; temario real de los cursos |
| `<slug>.md` | Cuerpo del artículo. Lo que sigue a `## Preguntas frecuentes` no se publica en el cuerpo: las FAQ van en el JSON |
| `meta/<slug>.json` | Título, título SEO, título de Discover, descripción, palabras clave, pilar, curso, relacionados, FAQ, fecha (`publishAt`) e imágenes con su texto alternativo |
| `fuentes/<slug>.md` | Cada dato con su URL y el fragmento que lo respalda (consultado el 3-dic-2026) |
| `verificacion/<slug>.md` | Verificación adversaria: afirmación por afirmación, enlaces revisados y `Dictamen: PUBLICAR` |
| `fotos/<slug>-hero.webp`, `-1.webp`, `-2.webp` | Fotos publicadas (principal 1920 px, internas 1600 px, WebP calidad 82, sin metadatos) |
| `imagenes/` | Generador con tope de gasto (`gen.py`, `gasto.csv`), guía y reglas (`GUIA.md`, `OFICIO-globos.md`, `JUEZ-lote.md`), prompts (`trabajos/`), propuestas (`elegidas/`), notas del director y veredictos del juez (`juez/`). Las candidatas (`cand/`) y los recortes (`insp/`) no se versionan |

## Flujo de cada artículo

redacción con fuentes → pasada de `humanizar-es` → verificación adversaria (corrige en el sitio) → fotos: 2 candidatas por foto, juez escéptico independiente, retoque si hace falta → exportación a WebP → carga con fecha:

```bash
node --import tsx scripts/cms/release-2026-12-03-contenido.ts --environment=production            # simula
node --import tsx scripts/cms/release-2026-12-03-contenido.ts --environment=production --publish  # carga y programa
node scripts/cms/programados.mjs --environment=production                                        # revisa el calendario
```

El script no carga un artículo sin dictamen «PUBLICAR», sin sus fotos o con campos SEO fuera de rango, y respalda cada entrada en `.data/release-2026-12-03-contenido/<entorno>/`. Cómo se publica solo: [`docs/PUBLICACION-PROGRAMADA.md`](../../PUBLICACION-PROGRAMADA.md).

## Fase 2 (3-dic, tarde)

- `ANEXO-fase2.md`: 12 artículos nuevos (13-dic a 2-feb) con su búsqueda, clúster, guía madre, curso, enfoque y la tabla de fechas para enlazar. Mismo flujo: redacción → verificación → fotos con juez (`imagenes/FASE2.md`) → carga con `release-2026-12-03-contenido.ts`.
- `BRIEF-refuerzos.md` y `refuerzos/`: 12 refuerzos de artículos ya publicados (5 al 30-dic), como revisiones programadas con `scripts/cms/refuerzo.ts`; `refuerzos/base/*.vivo.md` son copias de lectura del artículo en vivo; `verificacion/refuerzo-<slug>.md`, sus dictámenes.
- Banderín para imprimir: `public/descargas/banderin-feliz-cumpleanos.pdf` (generador en `scripts/descargas/`).
