# Juez · decoracion-de-cumpleanos (03-12-2026)

Juez escéptico, sin parecido (no hay personajes). Recortes en `insp/decoracion-de-cumpleanos/` con prefijo `j_`:
`j_<id>_full.jpg` (1400 px), `j_<id>_crop.jpg` (recorte publicado) y `j_<id>_z_*.jpg` (zooms al 200 %; `j_1_b_z_hooks4` al
400 %). Ninguna foto tiene personas.

## Recomendación

| Foto | Elegida | Veredicto | Nota |
|---|---|---|---|
| `hero` | **`hero_b`** | aprobada | El `alt` del meta sirve tal cual |
| `1` | **`1_b`** (no `1_a`) | **retoque** | Borrar las marcas de los ganchos (instrucción abajo); el `alt` del meta sirve |
| `2` | **`2_a`** | aprobada | Usar el `alt` corregido que propuso el director |

## Foto principal (16:9)

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `hero_b` | 8 | 8 | 8 | ninguno | **aprobada** |
| `hero_a` | 8 | 8 | 7 | ninguno duro; el color es turquesa o verde agua y no azul petróleo, así que no corresponde al `alt`; hay más dorado que azul y la sala queda vacía | no recomendada |

**hero_b** (`j_hero_b_z_mid`, `_left`, `_gold2`, `_table`, `_frame`):
- La guirnalda en diagonal es azul petróleo, blanca y dorada cromada, con tres tamaños: rellenos de 5", cuerpo de 11" y
  algunos más grandes. No se ven nudos al frente.
- Los cromados reflejan en borroso la ventana de la izquierda y el cuarto, sin personas.
- Asoma un pedacito de tira entre dos globos, a la izquierda y al centro, apenas visible al 200 %.
- La mesa tiene mantel blanco liso, un pastel de crema blanca en una base y una pila de platos con tenedores. Detrás hay
  una planta sobre un soporte de madera, que explica la pata extra que se ve a la derecha, y una silla de madera. El cuadro
  abstracto no tiene letras y la pared lleva marcas de uso leves, creíbles.
- Defecto blando: la guirnalda es algo rala para ser «orgánica».

## Foto 1 (3:2) · materiales

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_b` | 8 | 8 | 8 | marcas metálicas en las caras de los dos ganchos; la del derecho parece seudotexto («1 ß») (`j_1_b_z_hooks4`) | **retoque** |
| `1_a` | 7 | 8 | 8 | la «tira perforada» es un rollo transparente **sin agujeros** (`j_1_a_z_strip`), igual que lo que se rechazó en la navideña | retoque posible, no recomendado |

**1_b** (`j_1_b_z_strip`, `_sizer`, `_pump`): la tira es perforada de verdad, con su fila de agujeros, y el carrete de
nailon tiene hilo suelto. El inflador es real: émbolo con mango negro, cuerpo gris y boquilla. El calibrador de cartón
tiene tres círculos de distinto tamaño, cortados a mano y dentro del borde: ninguno se sale, como temía el director. Hay
una plancha de puntos de pegamento sin letras y una bolsa transparente vacía sin etiqueta. Los globos se distinguen bien
por tamaño: un montón de 11" azul petróleo y blanco, uno de 5" y seis grandes blancos de 16".

Instrucción de retoque (`1_b`):
`Remove the small metal pin marks and squiggles on the round faces of both white adhesive hooks, leaving smooth plain white plastic like the rest of each hook; change nothing else.`

**1_a:** el inflador y el calibrador están bien (`j_1_a_z_pump`). El rollo de la tira no tiene agujeros y el grupo de 16" se
parece demasiado en tamaño a los de 11". Si se prefiriera: `Add a single row of evenly spaced small round punched holes
along the clear plastic strip on the roll in the center of the table; change nothing else.`

## Foto 2 (3:2) · punta de la guirnalda al gancho

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `2_a` | 8 | 8 | 8 | ninguno | **aprobada** |
| `2_b` | 7 | 8 | 8 | se ven nudos y amarres al frente, cerca de la punta de la tira (`j_2_b_z_knots`); el nailon cuelga del gancho como una cola suelta; grieta vertical en la pared | rechazo |

**2_a** (`j_2_a_z_end`, `_knots`): la tira perforada tiene agujeros reales y su punta libre queda a la vista. El nailon
pasa por el último agujero, va doble y tenso hasta el gancho adhesivo blanco sin marca, y nada atraviesa un globo. Hay
tres tamaños, con pares de 5" en los huecos y un globo grande blanco. No se ven nudos al frente. La luz es suave y pareja.
El color es verde azulado claro y no el azul petróleo del hero. No es defecto, pero el artículo queda con dos tonos
distintos.

`alt` corregido (el que propuso el director): «Punta de una guirnalda de globos verde azulado y blanco atada con hilo de
nailon a un gancho adhesivo removible en la pared».

## Retoque de la foto 1 · `1_j.png` (sobre `1_b.png`)

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_j` | 8 | 8 | 8 | ninguno | **aprobada** |

Revisado entero, en el recorte 3:2 y con zooms (`insp/decoracion-de-cumpleanos/j_1_j_*`, mapa de diferencias en
`j_1_j_diffmap.jpg`):
- **Ganchos** (`j_1_j_z_hooks4`, al 400 %): ya no tienen pasadores ni marcas tipo «1 ß». El plástico blanco queda liso,
  con su relieve circular y sus sombras, sin parches.
- **Cambios no pedidos:** el modelo regeneró la foto entera con cambios leves (diferencia media de unos 3,9/255, sobre
  todo en los bordes de los globos, el inflador y el calibrador). Comparé los objetos uno por uno:
  - la tira sigue perforada y el nailon conserva su hilo (`_strip`);
  - el inflador mantiene la misma forma, con émbolo, cuerpo y boquilla (`_pump`);
  - el calibrador conserva sus tres huecos dentro del borde (`_sizer`);
  - los grupos de globos, la bolsa transparente y la plancha de puntos de pegamento no cambian;
  - no apareció texto nuevo. El pequeño rizo de la esquina del calibrador es el canto del cartón, ya estaba en `1_b`.
- El `alt` del meta sirve tal cual.

**Foto 1 recomendada: `1_j`.**
