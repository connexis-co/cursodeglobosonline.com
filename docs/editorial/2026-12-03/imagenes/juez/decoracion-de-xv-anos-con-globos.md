# Juez · decoracion-de-xv-anos-con-globos (03-12-2026)

Juez escéptico, sin parecido (no hay personajes). Recortes en `insp/decoracion-de-xv-anos-con-globos/` con prefijo `j_`:
`j_*_full.jpg` (1400 px), `j_*_crop.jpg` (recorte publicado: 16:9 en el hero y 3:2 en la foto 1; los dos casi coinciden
con el original y no cortan nada importante) y `j_*_z_*.jpg` (zooms al 200 % sobre el original). Ninguna candidata tiene
personas, manos ni fotos impresas con caras. El meta solo pide `hero` y `1`: no hay foto 2.

## Recomendación

| Foto | Elegida | Veredicto | Nota |
|---|---|---|---|
| `hero` | **`hero_a`** | aprobada | El `alt` del meta sirve tal cual |
| `1` | ninguna | **rechazo** | Las tres candidatas tienen el centro bajo con globos de unos 9", no de 5". Además el centro pasa los 30 cm que promete el pie. Hay que regenerar (prompt abajo) |

## Foto principal (16:9)

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `hero_a` | 8 | 8 | 8 | ninguno | **aprobada** |
| `hero_b` | 7 | 8 | 8 | ninguno duro. No es la forma pedida: la guirnalda va en diagonal, se sale del panel por la izquierda hasta el piso y no baja por la derecha. El centro de mesa es una pirámide que tapa el florero | rechazo (no recomendada) |

**hero_a (zooms `j_hero_a_z_*`):**
- **Guirnalda** (`gartop`, `garleft`): sube por la izquierda desde el piso, cruza el borde superior del panel y termina en la mitad. Remata con un racimo aparte en la esquina superior derecha, que baja unos 60 cm y no hasta la mitad del lado derecho como pedía la escena. El centro del panel queda liso. Tiene tres o cuatro tamaños reales (18" cromados, 11" en varios calibres y racimos de 5"), en rosa palo y blanco mate con dorado cromado. No hay ningún nudo al frente, ningún globo fundido ni cinta a la vista. Los cromados reflejan solo manchas cálidas de los candelabros, sin ventanas ni personas.
- **Aro** (`hoop`): el aro dorado está **completo** y queda a la derecha del sillón, no detrás. Tiene un racimo solo arriba a la izquierda y pie circular con poste. La parte baja del arco pasa por detrás de las patas del sillón con continuidad creíble. El panel tiene sus pies metálicos a la vista en los dos extremos, lo que da realismo.
- **Columnas** (`midcol`, `right`): dos columnas bajas sobre base blanca con varilla transparente, con capas de cuatro globos de 11" que alternan colores. El racimo de la esquina derecha sobresale del canto del panel, pero está montado en él.
- **Centro de mesa** (`table`): ocho globos rosa palo alrededor de un florero de vidrio con rosas blancas y gypsophila. Si se comparan con la cabeza de las rosas (unos 7 cm), miden alrededor de 15 cm, que es un 5"–6" visto de cerca: cuadra con «globos pequeños».
- **Salida de emergencia** (`exit`): caja roja iluminada sobre la puerta de la izquierda, **sin letras legibles**. No es defecto duro. Si se quiere limpiar del todo: `Remove the small red illuminated emergency exit sign above the door on the far left wall, leaving plain beige wall; change nothing else.`
- **Techo** (`ceil`): rejillas de ventilación y casetones reales, sin texto.
- Defectos blandos: la guirnalda no baja por la derecha y el aro es completo, no medio. La luz es cálida y coherente (candelabros y ventanales), no hay HDR y el piso tiene reflejos suaves.
- `alt` (vale el del meta): «Salón de fiesta con fondo de guirnalda de globos rosa palo, blanco y dorado sobre un panel blanco y un sillón tapizado para la quinceañera».

**hero_b (zooms `j_hero_b_z_*`):** se ve como foto real, con una paleta muy bien lograda. Pero la guirnalda es un tramo diagonal desde el piso izquierdo, por fuera del panel, hasta la esquina superior derecha, y no sube, cruza ni baja como pedía la escena. Detrás del sillón, a su derecha, hay un racimo rosa, blanco y dorado (`chair`) que parece apoyado en la parte baja del aro, aunque la unión no se ve. El centro de mesa (`table`) son ocho globos rosa apilados en dos pisos delante del florero, y lo tapan. En la pared izquierda hay un detector de incendio rojo sin texto (`left`) y en el pie del panel derecho una marca diminuta (`right`). Si se usara, el `alt` sería: «Salón de fiesta con una guirnalda de globos rosa palo, blanco y dorado en diagonal sobre un panel blanco, un aro dorado y un sillón blanco tapizado».

## Foto 1 (3:2) · centro bajo y centro alto

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_ed` | 5 | 8 | 8 | centro bajo con globos de unos 9" y no de 5", y con unos 36 cm de alto, más que los 30 cm que dice el pie. El ramo alto tiene 2 de látex y 1 foil, no 3 + 1 | rechazo |
| `1_c` | 4 | 8 | 7 | lo mismo que `1_ed`, y además un ramo alto de helio con las cintas metidas en el florero de la mesa de adelante (mezcla bajo y alto en la misma mesa, lo contrario de lo que enseña el pie) | rechazo |
| `1_b` | 4 | 8 | 7 | ramo alto de helio con las cintas bajando al centro bajo de la mesa de adelante; centro bajo con seis globos de unos 8"–9", no siete de 5" | rechazo |

**1_ed (zooms `j_1_ed_z_*`):**
- **Tamaño del centro bajo** (`front`): la copa de vino de adelante está a la misma profundidad que los globos. La copa mide unos 20 cm y los globos tienen casi su misma altura, o sea unos 22 cm de diámetro: **9", no 5"**. Un 5" (unos 12–13 cm) no llegaría ni al cáliz de la copa. Con las rosas, el centro mide unos 36 cm sobre el mantel. El pie dice «Bajo, de 30 cm o menos», así que la foto contradice el texto que ilustra. El aviso del director es correcto. Son siete globos (4 nude y 3 vino) y están bien repartidos. Es un defecto de toda la pieza: no se borra con un retoque.
- **Ramo alto** (`bouquet`, `ribbons`, `weight`): tres cintas doradas, tensas y rectas hasta una pesa dorada en el centro de la mesa de atrás. Muy bien. Pero hay solo dos globos de látex (nude y vino) y uno de foil redondo dorado: la escena pedía tres de látex y uno de foil. En el foil, desenfocado, hay un reflejo claro con una manchita roja que recuerda una cara. No se reconoce a nadie, pero es raro.
- **Fondo**: columna de globos al fondo (`backcol`) y termostato en la pared (`leftwall`), sin texto. En el borde derecho (`rightedge`) se ve una puerta o espejo con una figura oscura muy desenfocada, sin cara. La mesa de la izquierda tiene sillas de madera sin vestir, que es un defecto blando.

**1_b / 1_c:** el ramo alto de la mesa de adelante tiene las cintas metidas en el florero del centro bajo. Es justo la combinación que el artículo desaconseja, y de ahí vino el retoque `1_ed`. En los dos, los globos del centro bajo también miden 8"–9" (`j_1_b_z_front`). El espejo de la derecha de `1_b` (`j_1_b_z_mirror`) muestra una silueta oscura desenfocada, sin cara reconocible.

### Prompt para regenerar la foto 1 (inglés)

`Documentary photograph of a quinceañera banquet room before guests arrive, warm light from a crystal chandelier plus soft daylight, camera at the eye level of a seated guest, 3:2. Two round banquet tables with white tablecloths, dressed white chair covers, white plates, folded white napkins, cutlery and clear wine glasses. FRONT TABLE (sharp focus): a LOW centerpiece only — seven small 5-inch matte latex balloons (each about 12 cm across, clearly smaller than the bowl of a wine glass, about half the height of the wine glasses next to them) in burgundy and nude, sitting in a tight ring around a short clear glass vase with a few pink roses; the whole centerpiece, roses included, stays below the rim of the wine glasses, under 30 cm tall; NO ribbons, NO helium balloons and NO weight on the front table. BACK TABLE (slightly out of focus): a TALL helium bouquet — three 11-inch latex balloons (burgundy, nude, burgundy) and one 18-inch round gold foil balloon, each on its own straight taut gold curling ribbon, all ribbons converging to one small gold balloon weight in the center of the back table, the balloons floating about 1 m above the table, well above a seated person's head. The gold foil reflects only blurred warm chandelier light. Matte latex with a soft sheen, real contact shadows, no HDR, no golden haze. No people, no faces, no mirrors showing people, no text, letters, numbers or logos anywhere.`

`alt` y pie del meta: sirven tal cual si la nueva foto cumple el prompt. Si se publicara `1_ed` pese a todo, el `alt` correcto sería «Dos mesas de banquete: una con centro bajo de globos medianos vino y nude alrededor de rosas, otra con un ramo de globos de helio con cintas tensas sobre una pesa». Y el pie ya no serviría, porque ese centro supera los 30 cm.

## Ronda 2 (03-12-2026) · `hero_j`, `1_ra`, `1_rb`

Mismos criterios. Recortes nuevos en `insp/decoracion-de-xv-anos-con-globos/`: `j_hero_j_*`, `j_hero_a_z_exitcmp`, `j_hero_j_diff.jpg` (diferencia ×6 contra `hero_a`), `j_1_ra_*` y `j_1_rb_*`.

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `hero_j` | 8 | 8 | 8 | ninguno nuevo, pero **el retoque no se hizo**: la caja roja iluminada sigue sobre la puerta de la izquierda, en el mismo lugar y tamaño, solo un poco más clara (`j_hero_a_z_exitcmp` contra `j_hero_j_z_exitcmp`) | rechazo (no aporta nada sobre `hero_a`) |
| `1_ra` | 3 | 8 | 7 | el ramo de helio de tres globos tiene la **pesa en la mesa de adelante**, junto al centro bajo (`j_1_ra_z_weight`): otra vez la mezcla que el artículo desaconseja. Los globos del centro bajo son del alto de la copa (~9"–10", no 5") y las rosas pasan el borde de las copas. Además, en la mesa de atrás hay un segundo ramo (1 foil + 2 látex) | rechazo |
| `1_rb` | 3 | 8 | 8 | igual: la **pesa dorada del ramo alto está en la mesa de adelante** (`j_1_rb_z_weight`). Los siete globos del centro bajo son tan grandes como las copas (~10") y las flores pasan el borde. El centro bajo de la mesa de atrás es otro igual, también grande. El ramo sí es 3 látex + 1 foil con cintas tensas y rizadas | rechazo |

**hero_j:** comparé con `hero_a` objeto por objeto. La diferencia media es de 2–6/255 en toda la foto (más alta en candelabros y en la esquina superior izquierda, que es ruido de la regeneración). Guirnalda, aro, columnas, centro de mesa y ventanales quedaron iguales, y no apareció texto. Pero el letrero de salida, que era lo único que tenía que desaparecer, sigue ahí. Como en `hero_a` ese letrero no tiene letras legibles (era un retoque opcional), se publica `hero_a` y no hace falta otro intento.

**1_ra / 1_rb:** los dos modelos ignoraron las dos órdenes centrales del prompt. Pusieron la pesa del ramo de helio en la mesa de adelante y volvieron a hacer el centro bajo con globos de 9"–11". En `1_ra` la luz y el grano de película se ven muy reales. `1_rb` tiene la mejor composición. Ninguno tiene caras, espejos con personas, letras ni números, y los reflejos del foil son manchas cálidas. Ninguno sirve: la foto existe para mostrar «bajo en una mesa, alto en otra», y las dos los mezclan en la misma mesa.

### Prompt para regenerar la foto 1 (inglés, v2)

El prompt cambia de estrategia. La mesa de adelante queda sola en primer plano y el ramo alto se separa a una mesa claramente lejana, en el otro tercio del cuadro. El tamaño del 5" se mide contra el plato, porque los modelos estiran el globo hasta la altura de la copa.

`Documentary photograph of a quinceañera banquet room before guests arrive, warm crystal-chandelier light plus soft window daylight, natural film grain, camera at the eye level of a seated guest, 3:2. LEFT-FOREGROUND TABLE (sharp focus, fills the lower-left half of the frame): a round banquet table with a white tablecloth, white dinner plates, folded white napkins, cutlery and tall clear wine glasses. Its centerpiece is LOW and SMALL: a short clear glass bud vase with three pink roses cut very short, surrounded by a ring of nine tiny 5-inch matte latex balloons in burgundy and nude; each tiny balloon is about the size of an orange, less than half the diameter of the dinner plate beside it and lower than the bowl of the wine glasses; the whole centerpiece, roses included, stays clearly below the rim of the wine glasses. This front table has NO ribbons, NO balloon weight and NO floating balloons anywhere above it. RIGHT-BACKGROUND TABLE (about 4 m behind, on the right third of the frame, slightly out of focus): a TALL helium bouquet of three 11-inch latex balloons (burgundy, nude, burgundy) and one 18-inch round gold foil balloon, each on its own straight taut gold curling ribbon, all four ribbons going down to ONE small gold balloon weight standing on the center of that back table; the balloons float about 1 m above that back table, well above a seated person's head. The only balloon weight in the whole image is on the back table. White dressed chair covers around both tables. The gold foil reflects only blurred warm chandelier light. Matte latex with a soft sheen, real contact shadows. No people, no faces, no mirrors, no text, letters, numbers or logos anywhere. No HDR, no golden haze, no oversaturation, no plastic look.`

Si un modelo vuelve a fallar en la pesa, un plan B creíble es dejar solo el centro bajo en la foto 1 y mostrar el ramo alto en otra mesa al fondo, sin cintas en cuadro. En ese caso habría que cambiar el `alt` y el pie.

### Recomendación tras la ronda 2

| Foto | Se publica | Veredicto |
|---|---|---|
| `hero` | **`hero_a`** | aprobada (el `alt` del meta sirve) |
| `1` | ninguna | **rechazo**: regenerar con el prompt v2 |

El `alt` y el pie del meta sirven tal cual si la foto nueva cumple el prompt v2.

## Ronda 3 (03-12-2026) · `1_sa`, `1_sb` (prompt v2)

Mismos criterios. Recortes nuevos en `insp/decoracion-de-xv-anos-con-globos/`: `j_1_sa_full`, `j_1_sa_crop`, `j_1_sa_z_weight`, `j_1_sb_full`, `j_1_sb_crop` y `j_1_sb_z_*` (front, bouquet, weight, backleft, ceilwin, rightedge). El recorte 3:2 solo quita 11 px de alto en las dos, así que no corta nada.

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_sb` | 8 | 8 | 8 | ninguno | **aprobada** |
| `1_sa` | 3 | 8 | 7 | **la pesa del ramo de helio vuelve a estar en la mesa de adelante**, en el borde derecho junto a un puesto (`j_1_sa_z_weight`). El ramo alto y el centro bajo quedan en la misma mesa, la mezcla que el artículo desaconseja. Además, el centro bajo es una pila de globos en dos pisos, más alta que las copas | rechazo |

**1_sb (zooms):**
- **Centro bajo** (`j_1_sb_z_front`): es un anillo de unos nueve globos mate, vino y nude, alrededor de un florero corto con rosas rosadas. Medidos contra el plato de pan que está a la misma profundidad (unos 16 cm), cada globo mide unos 12–13 cm: ahora sí son de 5". Todos quedan bajo el borde de las copas y no se ve ningún nudo al frente. Las rosas llegan a unos 28–32 cm sobre el mantel. Pasan un poco el borde de las copas, pero en el recorte la pieza se lee claramente como «baja». Es un defecto blando, al límite del pie («30 cm o menos»).
- **Ramo alto** (`j_1_sb_z_bouquet`, `j_1_sb_z_weight`): está en la mesa de **atrás a la derecha**, como pedía el prompt. Tiene un foil redondo dorado y tres látex (nude, vino, vino). Cada globo lleva su cinta dorada, recta y tensa, y las cuatro bajan a **una sola pesa dorada en el centro de esa mesa**. Las puntas están rizadas. Los globos flotan a ~1 m sobre la mesa, por encima de la cabeza de quien se sentaría. El foil refleja solo manchas cálidas de los candelabros, sin ventanas ni personas.
- **Resto** (`j_1_sb_z_backleft`, `j_1_sb_z_ceilwin`, `j_1_sb_z_rightedge`): en el fondo izquierdo hay otra mesa con un centro bajo igual. La mancha oscura detrás es un mueble desenfocado, no una persona. Candelabros y ventanales no tienen letras ni números, no hay salida de emergencia ni espejos, y en ningún lado hay caras ni texto. El grano de película, la luz de ventana con candelabros y las sombras de contacto en el mantel son creíbles.
- Defectos blandos: hay nueve globos en el anillo y no siete como dice la escena (el `alt` no da el número); las rosas están al límite de altura; las sillas vestidas son todas iguales, como en cualquier salón de eventos.
- Retoque opcional, no hace falta para aprobar: `Shorten the pink roses in the low front centerpiece so the blooms sit just above the rim of the small glass vase, clearly below the rim of the wine glasses; change nothing else.`

**1_sa:** la luz, los candelabros y el grano son muy buenos y el ramo es 3 látex + 1 foil con cintas tensas. Pero la pesa está en la mesa de adelante, que es justo lo que el prompt v2 prohibía. No sirve para este artículo.

`alt` y pie del meta: sirven tal cual para `1_sb` («Dos mesas de banquete: una con centro bajo de globos pequeños vino y nude, otra con globos de helio altos sobre una pesa» · «Bajo, de 30 cm o menos, o alto, por encima de 61 cm: en medio tapa la vista.»).

### Recomendación tras la ronda 3

| Foto | Se publica | Veredicto |
|---|---|---|
| `hero` | **`hero_a`** | aprobada (el `alt` del meta sirve) |
| `1` | **`1_sb`** | aprobada (el `alt` y el pie del meta sirven) |
