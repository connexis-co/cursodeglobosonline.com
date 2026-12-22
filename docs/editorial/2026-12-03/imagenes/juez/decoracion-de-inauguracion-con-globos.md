# Juez · decoracion-de-inauguracion-con-globos (03-12-2026)

Juez escéptico, sin parecido (no hay personajes). Recortes en `insp/decoracion-de-inauguracion-con-globos/`:
`j_*_full.jpg` (1400 px), `j_*_crop.jpg` (recorte publicado: hero 16:9, internas 3:2) y `j_*_z_*.jpg` (zooms al 200 %
sobre el original). Ninguna candidata tiene personas ni manos.

## Recomendación

| Foto | Elegida | Veredicto | Nota |
|---|---|---|---|
| `hero` | **`hero_b` con `crop` [275,110,2752,1503]** | aprobada | El `crop` deja fuera el medidor; el `alt` del meta sirve |
| `1` | **`1_b`** | aprobada | El `alt` del meta sirve (propongo uno más preciso abajo, opcional) |
| `2` | ninguna | **rechazo** | Las tres fallan: inflador imposible en `2_b`/`2_ed`, tubo por delante de los globos en `2_c`. Prompt para regenerar abajo |

## Foto principal (16:9)

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `hero_b` + crop | 8 | 8 | 8 | ninguno dentro del recorte | **aprobada** |
| `hero_a` | 7 | 8 | 7 | ninguno | aprobable, no recomendada |

**Recorte de `hero_b` (comprobado con la misma lógica de `exportar.py`):** el `crop` en px mide 2477 × 1393, que ya es
16:9 (1,778), así que el centrado no corta nada más. Sale a 1920 × 1080 **reduciendo**, sin ampliar. El medidor de luz
del vecino está entre x ≈ 190 y 260 px del original (`j_hero_b_z_meter`), con su tubo en x ≈ 232. El recorte empieza en
x = 275, así que medidor y tubo quedan fuera con unos 15 px de margen. La bajante gris de la izquierda sí queda, sin
letras. Arriba se corta justo bajo el borde del alero y abajo en la calle. Las dos columnas, la cinta y la vitrina
quedan enteras y ningún globo queda cortado (`j_hero_b_crop`).

**hero_b (zooms `j_hero_b_z_*`):**
- Columnas de unos 2 m, a cada lado de la puerta y pegadas a la fachada, con la acera libre. Van en capas de cuatro
  globos de 11" (marino, azul medio, turquesa, blanco, con un ciclo repetido) y tienen un remate blanco grande, de unos
  24", asentado sobre la última capa (`ltop`, `rtop`). Las capas son parejas y redondas y se ven las puntitas oscuras del
  látex, que son reales. No hay nudos al frente ni tubo a la vista.
- Cinta de raso turquesa tensa a la altura de la cintura, con moño y dos colas en el centro (`bow`). Sus puntas entran
  entre los globos de la capa turquesa, atadas al tubo por dentro. Es creíble y no atraviesa ningún globo.
- Guirnalda dentro de la vitrina (`vitr`): cruza arriba, baja por la derecha y hace un pie corto abajo, como una «C»
  invertida más que una «L». Los globos son casi todos del mismo tamaño (defecto blando: no es orgánica). Está detrás
  del vidrio, desenfocada como pide la escena. El vidrio casi no refleja la calle (blando).
- Puerta de aluminio y vidrio con barra de empuje y cerradura, sin calcomanías ni letras (`door`). El interior está
  vacío, con piso de baldosa. En todo el cuadro no hay letras, números ni logos.
- Bases: placa blanca delgada bajo cada columna, sin peso visible (`lbase`, `rbase`). Es blando: en la acera habría que
  lastrar, y justo de eso trata la foto 2. Luz plana de mañana nublada, coherente con las sombras suaves en la acera.
- Barrio latino creíble: el local está pintado y limpio. En el borde derecho del recorte se ve el pilar del vecino con
  revoque sin pintar y bloque a la vista en la azotea (`right`). Se ve algo modesto, pero no sucio, y se acepta.
- `alt` del meta: sirve («Entrada de un local con dos columnas de globos azul marino, turquesa y blanco y una cinta de
  corte entre ellas, con la vitrina decorada detrás»).

**hero_a:** fachada lila y limpia, con una puerta de marco negro y una vitrina aparte. Las columnas son espirales de
tres colores sin capas definidas. Entre los globos se ve el tubo en dos o tres puntos (`lcol`, `rcol`). Son delgadas y
la de la derecha queda pegada al marco de la vitrina, así que la cinta solo cubre la puerta. Dentro de la vitrina hay
estantes con productos borrosos, sin texto legible (`win`). Dos cámaras de seguridad blancas sin marca en la cornisa.
No tiene defectos duros, pero es menos pulida que `hero_b`.

## Foto 1 (3:2) · vitrina con guirnalda en L invertida

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_b` | 8 | 9 | 8 | ninguno | **aprobada** |
| `1_c` | 7 | 8 | 8 | ninguno, pero la guirnalda rodea tres lados (izquierda, arriba y abajo hasta el centro): no es la «L invertida» pedida | no recomendada |

**1_b (zooms `j_1_b_z_*`):**
- Guirnalda orgánica de verdad: tres o cuatro tamaños (5", 11" a medidas distintas y acentos de 18"), coral, arena y
  blanco repartidos sin manchas de un solo tono, racimos de 5" en trébol (`topL`, `topR`, `midL`). Recorre el borde
  izquierdo y cruza arriba casi hasta la derecha. Abajo a la izquierda remata con un pie que llega al 45 % del ancho
  (`bot`). No hay nudos al frente, globos fundidos ni nada atravesado. Las puntitas del látex se ven reales.
- Centro libre: maniquí sin cabeza de costurera, con remate metálico y pie negro de hierro, y una camisa de lino con
  arrugas y botones reales (`mani`). Banco de pino con nudos de madera y dos bolsos lisos, camel y marrón (`bags`). En
  la boca del bolso marrón hay un rectángulo repujado ciego, sin letras: se acepta.
- Reflejos suaves de la calle (fachada de enfrente, un auto, una lámpara), coherentes con el vidrio (`refl`). No
  reflejan letreros ni texto. Las juntas verticales del vidrio parten la vitrina en tres paños, como en una vitrina
  real.
- Defecto blando: la fachada de ladrillo y el aluminio se ven más norteamericanos que latinos.
- `alt` del meta: sirve. Opcional, más exacto: «Vitrina de tienda con una guirnalda orgánica de globos coral, arena y
  blanco que baja por el borde izquierdo y cruza arriba, dejando libre el centro con un maniquí y dos bolsos». El pie
  vale tal cual.

**1_c:** buena factura y reflejo de la calle con árbol, sin texto (`j_1_c_z_refl`). Pero la guirnalda forma una «U»
acostada que también tapa el piso de la vitrina, y el `alt` dice «en forma de L». La guirnalda de arriba a la derecha
queda bajo un reflejo lavado que la blanquea (`topR`).

## Foto 2 (3:2) · base lastrada de la columna y materiales

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `2_ed` | 4 | 7 | 7 | inflador imposible: tiene una tercera boquilla alta detrás a la izquierda y un segundo asa negra en bucle que se funde con el asa de la caja (`j_2_ed_z_pump`); acera sucia con basuritas y escalón de madera podrido y despintado (`j_2_ed_z_floor`); el tubo se ve entero entre las dos mitades de cada capa y los globos no lo cubren (`j_2_ed_z_pole`) | **rechazo** |
| `2_b` | 3 | 7 | 7 | lo mismo que `2_ed` y además una etiqueta roja con seudotexto en el inflador (`j_2_b_z_pump`) | rechazo |
| `2_c` | 4 | 8 | 7 | el tubo pasa **por delante** de las dos columnas de globos, con un cincho blanco a la vista, y la estructura queda expuesta de arriba abajo (`j_2_c_z_pole`); calcomanía con impresión de colores en el costado de la caja; un rollo de cable en vez de cinchos; interruptor con símbolos | rechazo |

Detalle:
- En `2_b` y `2_ed` las capas son de dos globos a cada lado de un tubo desnudo, no un racimo de cuatro que lo abrace. La
  columna está separada casi un metro de la fachada, así que no corresponde al `alt` («pegada a la fachada»). La bolsa
  de globos sin inflar y la caja con cinchos están bien.
- `2_c` tiene el mejor inflador (doble boquilla, forma real), pero la estructura a la vista es justo lo que el artículo
  enseña a esconder.
- No es un retoque: son tres defectos distintos en `2_ed` (herramienta, suciedad y estructura), y en `2_c` hay que
  rehacer la columna entera.

Prompt para regenerar:
`Documentary photo, knee-height view at dawn, cool low blue-hour light, slight film grain. On a clean, swept concrete sidewalk in front of a small light-painted Latin American shopfront (plain smooth wall, aluminium-framed glass door, no signage), the base of a balloon column stands right against the facade, touching the wall. The column base is a square dark steel plate with a vertical silver metal pole; a canvas sandbag wrapped in plain white cloth sits on the plate around the pole as extra weight. Starting directly above the base, the first three layers of the column are tight four-balloon clusters of 11-inch matte latex balloons, alternating white and sand-beige layers, each cluster fully wrapping the pole so the pole is completely hidden between the balloons, knots turned inward, balloons round and evenly sized. Beside the base on the sidewalk: a small clear plastic storage box holding a bundle of white cable ties, a closed grey electric balloon inflator with exactly two black nozzles on top and one single carrying handle, its black power cord neatly coiled, and a clear zip bag of uninflated white and sand latex balloons. The sidewalk is clean, no debris, no balloon scraps, no peeling paint. No people, no text, no numbers, no logos, no stickers or labels anywhere (box, bag, inflator, door, wall). Shallow depth of field, focus on the sandbag and the lowest clusters.`

Si sale bien, el `alt` del meta sirve tal cual. El pie también.

## Ronda 2 · Foto 2 (3:2) · `2_ra` (pro) y `2_rb` (nb2), regeneradas con el prompt de arriba

Vistas, recorte 3:2 y zooms al 200 % en `insp/decoracion-de-inauguracion-con-globos/j_2_ra_*` y `j_2_rb_*`. Sin
personas ni manos.

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `2_rb` | 8 | 8 | 8 | seudotexto en la bolsa zip («SOPFRS» y letra chica en la franja blanca, `j_2_rb_z_bag`) y en la plaquita oscura junto al asa del inflador (`j_2_rb_z_toplabel`) | **retoque** |
| `2_ra` | 4 | 7 | 7 | inflador con **cuatro** boquillas (dos altas detrás y dos cortas delante) y letras en el asa y una etiqueta de colores encima (`j_2_ra_z_pump`); bolsa con seudomarca «Shinxsē» y letra chica (`j_2_ra_z_bag`); la placa de la base sobresale del borde del andén y queda en voladizo (`j_2_ra_z_base`); columna separada de la fachada, frente a la puerta, con ~60 cm de tubo desnudo | rechazo |

**2_rb:**
- Columna pegada a la fachada, a la derecha de la puerta de aluminio. Las capas son redondas, de 11" parejos, en látex
  mate con manchitas de la punta creíbles. Orden blanco / arena / arena / blanco (el prompt pedía alternar; defecto
  blando). El tubo se asoma apenas en rendijas finas entre capas y queda desnudo unos 25 cm entre el saco y la primera
  capa: aceptable para una base en armado, no es la estructura expuesta de la ronda 1 (`j_2_rb_z_col`).
- Base: placa de acero cuadrada con esquinas reales y el saco de lona blanca anudado sentado sobre ella, junto al tubo
  (no lo envuelve, pero lastra) (`j_2_rb_z_base`). Caja transparente con cinchos que sí tienen cabeza (`j_2_rb_z_ties`).
- Inflador eléctrico gris con **exactamente dos boquillas** y **un asa**, rejilla lateral y cable negro enrollado con
  enchufe de dos patas y tierra: forma real (`j_2_rb_z_pump`). Bolsa zip con globos blanco y arena sin inflar.
- Acera de concreto barrida, sin restos ni pintura descascarada (`j_2_rb_z_floor`). Puerta de vidrio sin vinilos ni
  letreros; el reflejo es la calle oscura y desenfocada. En el riel inferior de la puerta hay una marquita de 3-4
  caracteres en relieve casi invisible (`j_2_rb_z_doorbot`): se borra en la misma pasada.
- Luz fría de amanecer coherente, grano de película, sin HDR. Fachada lisa clara: se lee como local latino.

Instrucción de retoque:
`Remove the white printed label panel with pseudo-text and the small fine print on the clear zip bag of uninflated balloons (leave plain clear plastic showing the balloons inside), remove the small dark nameplate with faint lettering next to the handle on top of the grey inflator (leave plain grey plastic), and remove the tiny embossed mark on the bottom aluminium rail of the glass door; change nothing else. Keep the same composition, colors, light and grain.`

`alt` del meta: sirve tal cual («Base de una columna de globos pegada a la fachada de un local, con saco de arena forrado
y materiales de montaje al amanecer»). El pie también.

**Foto 2 que se publica: `2_rb` tras el retoque** (el `2_j` resultante debe pasar por este juez: comprobar que las tres
zonas quedan lisas y que el inflador conserva dos boquillas y un asa).

## Ronda 3 · Foto 2 (3:2) · `2_k` (retoque de `2_rb`)

Vista, recorte 3:2 (de 2528×1696 solo se recortan 11 px de alto: no corta nada) y zooms al 200 % en
`insp/decoracion-de-inauguracion-con-globos/j_2_k_*`. Sin personas ni manos.

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `2_k` | 8 | 8 | 8 | ninguno | **aprobada** |

**Hallazgos (`2_k` contra `2_rb`):**
- **Bolsa zip** (`j_2_k_z_bag`): ya no tiene el panel blanco con seudotexto ni la letra chica. Queda plástico transparente
  liso con el cierre zip, sin la franja de color de antes, y se ven los globos blanco y arena sin inflar. No hay parches
  ni manchas.
- **Inflador** (`j_2_k_z_pump`): la plaquita oscura con letras junto al asa ya no está y queda plástico gris liso.
  Conserva **dos boquillas** negras, **un asa**, la rejilla estriada a los lados y la abertura lateral. El cable negro
  enrollado y el enchufe de dos patas siguen iguales. No hay letras en ningún lado.
- **Riel de la puerta** (`j_2_k_z_doorbot`): el aluminio quedó liso, sin la marquita en relieve.
- **Resto** (`j_2_k_z_col`, `j_2_k_z_base`, `j_2_k_z_door`): la columna está igual (capas blanco / arena / arena /
  blanco de 11", manchitas de punta creíbles, tubo con rendijas finas y unos 25 cm desnudos sobre el saco), y también la
  placa de acero, el saco de lona anudado, la caja de cinchos, la acera barrida y el vidrio con la calle oscura
  desenfocada, sin vinilos ni letreros. La composición es idéntica. La diferencia media de píxeles es de unos 6/255,
  repartida en toda la foto (el modelo regeneró la imagen entera); es un poco mayor abajo a la derecha (bolsa e inflador)
  y abajo a la izquierda (acera), sin cambios visibles. No apareció texto nuevo.
- Siguen los defectos blandos de la ronda 2: el orden de colores de la columna no alterna y se ve un poco de tubo
  desnudo, aceptable para una base en armado.

`alt` y pie del meta: sirven tal cual.

**Foto 2 que se publica: `2_k`.**
