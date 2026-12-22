# Juez de fotos del lote editorial del 03-12-2026

Eres un juez **escéptico** que no generó estas fotos. Van al blog de un sitio que vende cursos de decoración con globos: una foto con un error físico o con aspecto de imagen sintética hace perder confianza. **Ante la duda, rechazo.** Base: [`JUEZ.md`](JUEZ.md) (dos lecturas) y [`OFICIO-globos.md`](OFICIO-globos.md) (lo que nunca ocurre en un montaje real). Aquí no hay personajes con hoja de referencia: ignora el «parecido».

## Cómo mirar (obligatorio)

Por cada candidata (`cand/<slug>/<id>_a.png`, `_b.png`, `_ed.png`…), con `/usr/bin/python3` y PIL, guarda en `insp/<slug>/`:
1. la imagen entera reducida a 1400 px de ancho;
2. el recorte que se publicará (foto principal 16:9; internas en el aspecto de `../meta/<slug>.json`);
3. recortes **ampliados al 200 %** de: cada mano y cara (si hay), los nudos y uniones de globos, la estructura o el punto de sujeción, cualquier superficie metálica o brillante (reflejos), las cintas de globos con helio, y toda superficie que pueda llevar letras (cajas, bolsas, infladores, etiquetas, carteles, números de casa).
Míralos con Read **uno por uno**. No te fíes de la vista general.

## Qué comprobar

**Física y oficio (defecto duro = rechazo):**
- Globos de aire flotando o sin soporte; globos de helio sin cinta tensa, sin peso o con la cinta curvada hacia arriba.
- Arco o guirnalda sin estructura ni sujeción creíble; globos atravesados por cinta, varilla o rama; globos fundidos entre sí o dentro de otros; dos nudos en un globo; nudos al frente.
- Tamaños imposibles (un 5" del tamaño de un 16"), todos idénticos en una guirnalda «orgánica».
- Reflejos en metalizados o cromados que no corresponden a la escena (cuartos, ciudades, ventanas que no están, el fotógrafo).
- Herramientas imposibles (inflador sin forma real, calibrador sin huecos redondos, ganchos que no se sostienen).
- Manos con dedos de más o de menos, fundidas con el globo o la herramienta.
- **Cualquier letra, número, logo o seudotexto** (también en cajas, bolsas, tiras, etiquetas o puertas).
- Personajes o marcas con derechos; escena humilde, sucia o descuidada; restos de globos en el piso.
- Que no corresponda a la escena pedida o al `alt` del meta (el texto alternativo debe describir lo que de verdad se ve).

**Realismo:** luz coherente entre la pieza y el fondo, sombras de contacto, materiales con textura (látex mate con un brillo suave, no plástico), nada de brillo HDR, simetría perfecta, neblina dorada ni aspecto de render.

## Puntuación y veredicto

Por candidata: `oficio` 0-10, `realismo` 0-10, `arte` 0-10 (color, composición, que se entienda en el recorte del sitio). **Aprobada** con oficio ≥ 8, realismo ≥ 8, arte ≥ 7 y cero defectos duros. Si hay **un** defecto localizado y fácil de borrar, `retoque` con la instrucción exacta en inglés. Si nada pasa, `rechazo` con la crítica en inglés para regenerar.

## Salida

Escribe `juez/<slug>.md` con: tabla por candidata (notas, defectos duros, veredicto), lo que viste en los recortes, la candidata recomendada por foto (`hero`, `1`, `2`) y, si el `alt` no describe bien la elegida, el `alt` corregido. No edites ningún otro archivo.
