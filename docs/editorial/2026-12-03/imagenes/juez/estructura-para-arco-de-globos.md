# Juez · estructura-para-arco-de-globos (03-12-2026)

Juez escéptico, sin parecido (no hay personajes). Recortes en `insp/estructura-para-arco-de-globos/` con prefijo `j_`:
`j_<id>_full.jpg` (1400 px), `j_<id>_crop.jpg` (recorte publicado) y `j_<id>_z_*.jpg` (zooms al 200 %). Ninguna foto tiene
personas.

## Recomendación

| Foto | Elegida | Veredicto | Nota |
|---|---|---|---|
| `hero` | **`hero_a`** | aprobada | El `alt` del meta sirve tal cual |
| `1` | **`1_a`** | **retoque** | Achicar el cople (instrucción abajo) y usar el `alt` corregido |
| `2` | **`2_b`** | aprobada | El `alt` del meta sirve tal cual |

## Foto principal (16:9)

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `hero_a` | 8 | 8 | 8 | ninguno | **aprobada** |
| `hero_b` | 6 | 8 | 7 | bolsa con globos multicolor que no corresponden a la paleta; cinchos sueltos tirados en el piso; la guirnalda cuelga baja y el arco se ve torcido | rechazo |

**hero_a** (`j_hero_a_z_bucketL`, `_bucketR`, `_bagbox`, `_ties`, `_top`): el arco de tubo blanco encintado tiene cada
punta metida en una cubeta negra de 20 L con asa. El relleno se ve granuloso, como concreto sin alisar o con agregado a la
vista; es creíble en una base hecha en casa. La mitad izquierda está cubierta por una guirnalda apretada en salvia, crema
y blanco, con tres tamaños y sin nudos al frente. La mitad derecha muestra el tubo con cinta en espiral y tres cinchos
colgando. Al pie hay una bolsa zip transparente con globos salvia y crema, sin etiqueta, y una caja de cartón abierta con
cinchos. El salón vacío tiene piso de madera clara y ventanales, con luz lateral coherente. No hay texto en ningún lado.
Defecto blando: el tubo entra a la cubeta izquierda algo inclinado, lo que es normal en la pata de un arco.

## Foto 1 (3:2) · materiales

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_a` | 7 | 8 | 8 | **cople incoherente**: el cople blanco mide unos 6–7 cm de diámetro y el tubo enrollado de ¾" unos 2,3 cm (ratio cerca de 3), así que ese cople no puede unir ese tubo (`j_1_a_z_left`) | **retoque** |
| `1_b` | 6 | 8 | 8 | seudotexto impreso en el núcleo de **las dos** cintas (`j_1_b_z_tapes`); varilla de la cubeta derecha clavada en diagonal; el mismo cople sobredimensionado (`j_1_b_z_left`) | rechazo |

**1_a** (`j_1_a_z_buckets`, `_tapes`, `_left`): las dos cubetas negras tienen concreto fraguado con poros y una varilla
corrugada vertical en el centro de cada una. Las asas de alambre tienen una agarradera blanca lisa, sin letras. La cinta
blanca y la cinta americana gris tienen el núcleo de cartón liso. Hay un puñado de cinchos y un carrete de nailon con
hilo. El piso de cemento, la luz suave y las sombras son coherentes. Fallas:
- **El cople no corresponde al tubo**: le queda grande. Es un defecto localizado y fácil de corregir.
- Salió **un solo** tubo enrollado, aunque se pidieron dos; lo arregla el `alt` corregido.
- Defecto blando: la punta cortada del tubo se ve casi maciza y casi no deja ver el hueco.

Instrucción de retoque (`1_a`):
`Make the white PVC coupler next to the coiled tube much slimmer: a 3/4-inch slip coupler whose outer diameter is only slightly larger than the coiled white tube (about 3 cm wide and 4 cm long), standing in the same spot with the same lighting and shadow; change nothing else.`

`alt` corregido (el que propuso el director): «Materiales para una estructura de arco de PVC: tubo de ¾ de pulgada
enrollado, un cople, dos cubetas con concreto y varilla, cintas, cinchos e hilo».

## Foto 2 (3:2) · base al aire libre

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `2_b` | 8 | 8 | 8 | ninguno | **aprobada** |
| `2_a` | 5 | 8 | 7 | la varilla va **al lado** del tubo y no dentro: así no sujeta nada | rechazo |

**2_b** (`j_2_b_z_base`, `_top`, `_stake`, `_right`): el tubo blanco termina sobre una varilla oscura clavada en el pasto
(el tubo entra por encima de la varilla). Tiene dos sacos de tela blanca atados con cordel alrededor del pie del tubo. El
nailon tenso sale de un amarre de varias vueltas en el tubo y baja en diagonal hasta una estaca metálica en forma de gancho
clavada a cerca de 1 m. A la derecha, desenfocados, se ven el viento y la base de la otra pata, coherentes. Arriba, los
racimos arena y blanco están amarrados al tubo, con los nudos hacia el tubo y no al frente. El pasto está cortado, la luz
es pareja de tarde nublada y no hay texto.

## Retoque de la foto 1 · `1_j.png` (sobre `1_a.png`)

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_j` | 8 | 8 | 8 | ninguno | **aprobada** |

Revisado entero, en el recorte 3:2 y con zooms (`insp/estructura-para-arco-de-globos/j_1_j_*`, mapa en `j_1_j_diffmap.jpg`):
- **Cople** (`j_1_j_z_left`): ahora es un tubito corto de unos 3,5–4 cm de diámetro frente a los 2,3 cm del tubo, en el
  mismo lugar, con su sombra y la boca hueca a la vista. Todavía queda algo holgado para un cople de ¾" (lo real sería
  unos 3,3 cm), pero ya no es tres veces el tubo y pasa por un cople de ese tubo. Lo dejo como defecto blando.
- **Cambios no pedidos:** el modelo regeneró la foto con cambios leves (diferencia media de unos 4,5/255). Comparé las
  cubetas, el concreto, las varillas, las asas, las dos cintas con su núcleo liso, los cinchos y el carrete de nailon
  (`_buckets`, `_tapes`): todo está igual y no apareció texto.
- `alt`: usar el corregido de arriba (un solo tubo enrollado).

**Foto 1 recomendada: `1_j`.**
