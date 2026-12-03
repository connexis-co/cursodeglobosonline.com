# Fotos del lote editorial del 03-12-2026 · guía para el director de arte

Método de la skill `~/.claude/skills/imagenes-ultrarrealistas/SKILL.md` y de la renovación del 27-nov (`OFICIO-globos.md`, `JUEZ.md` en esta carpeta). Léelos antes de escribir un prompt.

## Qué se genera

Por artículo, lo que pide `../meta/<slug>.json` en `images`: `hero` (16:9) y 1-2 internas (`1`, `2`; 3:2 o 4:3). La escena en español la escribió el redactor; tú la conviertes en un prompt fotográfico en inglés y decides el encuadre.

**Dos candidatos por foto:** `cand/<slug>/<id>_a.png` con `gemini-3-pro-image` y `cand/<slug>/<id>_b.png` con `gemini-3.1-flash-image`, mismo prompt, 2K. Un trabajo por artículo en `trabajos/<slug>.json` (formato en la cabecera de `gen.py`) y:

```bash
cd /Users/jpmisat/dev/cursodeglobosonline-contenido/docs/editorial/2026-12-03/imagenes
/usr/bin/python3 gen.py trabajos/<slug>.json
```

`gen.py` lleva el gasto en `gasto.csv` con tope duro de **USD 25** para todo el lote (lo comparten todos los directores). Si responde «TOPE ALCANZADO», para y avísalo. Nunca imprimas claves.

## Plantilla de prompt (escenas de decoración, que son la mayoría)

> Real photograph, handheld with a full-frame camera and a 35mm lens at f/4 [o «phone main camera 26mm» para escenas caseras], eye level, natural daylight from a window on the left [o la luz real de la escena], neutral white balance, subtle sensor grain, slightly imperfect casual framing. [ESCENA: lugar concreto de clase media latinoamericana o española, limpio y bonito; la pieza de globos con colores, tamaños en pulgadas y cuántos; cómo se sostiene]. [FÍSICA: ver abajo]. [COMPOSICIÓN: qué entra entero en el cuadro, margen arriba y abajo, dónde queda aire para el recorte 16:9 o 3:2]. Absolutely no text, letters, numbers, logos, watermarks, labels, stickers or printed patterns anywhere; every object is completely plain. No people [o: la persona, qué hace con las manos, no mira a cámara]. No HDR, no oversaturation, no plastic look, no golden haze.

## Física que el juez va a mirar (escríbela en el prompt)

- **Helio:** el globo flota con la cinta **tensa y recta** hasta una **pesa** o una mano; la cinta no se curva hacia arriba ni cuelga floja. Látex con helio con forma de **huevo**, no de pera.
- **Aire:** los globos inflados con aire **cuelgan, descansan o están sujetos** (cinta perforada, estructura, pegamento, pared); nunca flotan sueltos.
- **Arcos y guirnaldas:** estructura creíble (aro metálico, varilla de fibra, tubo de PVC con base lastrada, cinta perforada atada a ganchos). Globos en **tres o cuatro tamaños** mezclados, nudos hacia atrás, sin cinta ni varilla atravesando un globo.
- **Metálicos y cromados:** reflejan **la luz y los colores de esa misma escena** (ventana, pared); no un estudio ni una ciudad que no está. Si hay riesgo de reflejar al fotógrafo, pide «reflections show only the window light and the plain wall».
- **Globos de número o letra:** se pueden pedir **de canto o desenfocados** para que no se lea nada; mejor evitarlos.
- **Burbuja:** transparente, sin globos «fantasma» ni reflejos de cuartos; la escena más difícil: si no hace falta, no la pidas.
- **Manos (si las hay):** dos manos, cinco dedos cada una, uñas cortas, sin anillos; la herramienta bien sujeta y en la etapa correcta (`OFICIO-globos.md`). Prefiere escenas **sin personas**: fallan mucho menos.
- **Ambiente:** casa o salón de clase media, limpio y decorado; nada humilde, sucio ni de catálogo. Nada de personajes, marcas ni símbolos con derechos. Fiestas religiosas: símbolos simples (paloma, cruz lisa) solo si el artículo los pide.

## Después de generar

1. Mira tú cada candidato entero y en recortes al 200 % (con `/usr/bin/python3` y PIL en `insp/<slug>/`). Descarta lo evidente.
2. Si un candidato casi bueno tiene **un** defecto localizado, haz un retoque: nuevo trabajo con `"refs": ["cand/<slug>/<id>_a.png"]` y prompt «Edit this photograph with minimal, invisible retouching: only [arreglo concreto]. Keep everything else identical.» → `<id>_ed.png` con `gemini-3.1-flash-image`.
3. Tope por foto: **5 llamadas** entre candidatos y retoques. Si nada sirve, deja la mejor y escribe por qué en tu informe.
4. Escribe `elegidas/<slug>.json` con tu propuesta por foto (`src`, `slug`, `id`, `aspect`, `crop` opcional) y `notas/<slug>.md` con qué miraste. **El veredicto lo da otro agente (juez)**; tú no exportas.
