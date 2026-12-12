# Juez · decoracion-de-bodas-de-oro-con-globos (03-12-2026)

Juez escéptico, sin parecido (no hay personajes). Recortes en `insp/decoracion-de-bodas-de-oro-con-globos/` con prefijo `j_`:
`j_<id>_full.jpg` (1400 px), `j_<id>_crop.jpg` (recorte publicado: hero 16:9, foto 1 3:2; en las dos el recorte casi no
quita nada) y `j_<id>_z_*.jpg` (zooms al 200 % sobre el original). No hay personas reales en ninguna escena; las únicas
figuras humanas están en las fotos impresas de la foto 1, y todas van **de espaldas** (ninguna cara visible).
El meta de este artículo solo pide `hero` y `1`: no hay foto `2`.

## Recomendación

| Foto | Elegida | Veredicto | Nota |
|---|---|---|---|
| `hero` | **`hero_b`** (no `hero_a`, que propuso el director) | aprobada | Cambiar el `alt` (abajo) |
| `1` | **`1_ed`** | aprobada | Cambiar `alt` y pie: son **8 racimos de 4** (32 globos), no 18 ni 24 |

## Foto principal (16:9)

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `hero_b` | 8 | 8 | 7 | ninguno | **aprobada** |
| `hero_a` | 7 | 7 | 8 | ninguno aislado; no llega a oficio 8 (ver abajo) | rechazo |

**El «50».** En las dos candidatas son dos globos de foil dorados con forma de número, sobre base de globos de látex. El
encargo los quería de canto, para que no se leyeran, y en las dos se leen de frente. No lo cuento como defecto duro: es el
producto mismo (un globo número), los dígitos están bien formados, no hay seudotexto ni marca y es lo que se usa en unas
bodas de oro. Pero el `alt` del meta («de lado») ya no describe la foto. Si JP quiere la regla al pie de la letra, las dos
caen y hay que regenerar con el prompt de abajo. En los dos «0» hay un pliegue vertical en el centro, arriba y abajo
(`j_hero_a_z_num`, `j_hero_b_z_num`). Pasa por arruga del foil en la cintura del número y se ve igual en ambas.

**hero_b (zooms `j_hero_b_z_*`):**
- Guirnalda orgánica de verdad sobre el medio contorno derecho del aro: cuatro tamaños (18" de acento, 11"–12" de cuerpo y
  racimos de 5" en blanco, marfil y dorado), con dorado satinado y cromado de reflejos cálidos difusos, sin ventanas ni
  personas reflejadas (`garl_top`, `garl_bot`). No hay nudos al frente ni globos fundidos o atravesados. La guirnalda baja
  hasta el piso junto a la base, y el aro se ve como varilla dorada lisa sobre una base rectangular de tubo, apoyada en la baldosa.
- Mesa con mantel blanco, florero bajo con flores blancas y portarretratos **de espaldas** con su pata de cartón. Hay un
  segundo marco de canto junto al «50» y una guirnalda que rodea la esquina y el lado largo de la mesa, colgando bajo el
  canto (`table`). El «50» va sobre una mesa auxiliar redonda detrás.
- Luz de ventana neutra y suave, grano de foto, sin neblina ni HDR. Es la más fotográfica de las dos.
- Defectos blandos: las dos sillas con brazos están contra la pared, a la derecha del aro, y no detrás de la mesa. Hay una
  tercera silla junto a la ventana. Las patas delanteras de las dos sillas de la derecha quedan pegadas y se confunden
  (`chairs`), aunque se lee como dos sillas juntas. El centro de la pared queda vacío y la mesa entra cortada por la
  izquierda. Se entiende igual como «mesa de homenajeados con aro y 50».
- `alt` corregido: «Mesa con mantel blanco, flores y un portarretratos, con guirnalda de globos blancos, marfil y dorados;
  detrás, un aro con medio contorno de globos y dos globos dorados con el número 50».

**hero_a (zooms `j_hero_a_z_*`):** la puesta en escena es la que pedía el encargo (mesa al frente con guirnalda, sillas
con brazos detrás y portarretratos de espaldas), pero la guirnalda del aro y la de la mesa son casi todas del mismo
tamaño, entre 11" y 13". No hay ningún 5" ni ningún 18", así que no es la guirnalda orgánica que vende el curso
(`garl_top`, `garl_bot`, `tablegar`). La luz de sol bajo tiñe toda la escena de naranja y queda en el límite de la
«neblina dorada». El aro se une a la base con un solo poste (`stand`), algo endeble pero posible. No hay letras fuera del
«50» ni reflejos imposibles. Son defectos de toda la imagen y no se arreglan con un retoque.

**Prompt para regenerar (por si JP prefiere la puesta de hero_a o exige el 50 de canto):**
`Documentary photograph of a small Latin American home living-dining room in soft late-afternoon window light, neutral white balance (no golden haze). In the background, a 2 m gold metal hoop stand on a flat rectangular base, its right half covered by a professional organic balloon garland of matte white, ivory and satin gold latex balloons in four clearly different sizes (a few 18-inch accents, 11- and 12-inch balloons left at slightly different sizes, and clusters of small 5-inch balloons tucked into the gaps), with a few chrome gold balloons reflecting only soft warm room light; no knots visible, nothing piercing any balloon. Beside the hoop, two large gold foil number balloons standing on a small cluster base, turned almost edge-on to the camera so the digits cannot be read. In front, a 1.8 m rectangular table with a white tablecloth, a shorter organic balloon garland in the same colors attached along the front edge, a low vase of white flowers and one photo frame seen from the back with its cardboard stand. Two wooden armchairs placed behind the table, facing the camera. Clean tiled floor with no balloon debris. No people, no text, no letters, no logos.`

## Foto 1 (3:2) · fotos de la pareja en la pared

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_ed` | 8 | 8 | 8 | ninguno | **aprobada** |
| `1_c` | 4 | 7 | 6 | globos sueltos con el **nudo colgando al frente** (`j_1_c_z_knots`); globos en forma de pera; no son racimos | rechazo |
| `1_b` | 3 | 4 | 6 | siete marcos y no seis; dos fotos casi en blanco, fantasmales (`j_1_b_z_right`); un globo blanco **translúcido y fundido** con el marco 2; globos en pera con el nudo visible | rechazo |

**1_ed (zooms `j_1_ed_z_*`):**
- **Conteo.** Seis marcos en línea, con ocho racimos: seis sobre la esquina superior derecha de cada marco y dos bajo los
  marcos 5 y 6. Cada racimo es un **trébol de cuatro** (dorado atrás, dorado arriba a la derecha, blanco adelante a la
  izquierda y dorado abajo), bien visible en `fr12`, `fr34`, `fr5` y `fr6`. El último racimo de abajo muestra tres y el
  cuarto queda tapado. Son **8 × 4 = 32 globos**: ni 18 (el pie del meta) ni 24 (la nota del director, que los contó de a tres).
- Los nudos quedan ocultos en el centro de cada racimo (asoma apenas un punto metálico, creíble). Los racimos están pegados
  a la pared o al canto del marco, sin cinta a la vista, y ningún globo está fundido ni atravesado. El dorado es satinado,
  con un brillo suave que no refleja nada imposible.
- **Tamaño.** Comparados con los marcos, los globos parecen de 7"–9", no de 11". El pie no debe afirmar «11 pulgadas».
  Si el cuerpo del artículo habla de 11", conviene revisarlo o aceptar que la foto muestra globos más chicos.
- **Caras.** Las seis fotos impresas muestran a la pareja de espaldas (camino, banca, sendero, playa, parque y muelle).
  Ninguna cara es visible ni reconocible.
- **Texto.** No hay letras ni números en marcos, mesa ni puerta. Las bisagras de la puerta son reales y los postres
  (cupcakes y alfajores en bases de torta blancas) están bien formados (`cakes`, `door`).
- Defectos blandos: los ocho racimos son idénticos (tres dorados y un blanco, mismo tamaño y misma orientación), lo que
  da un aire de catálogo. Los racimos van en las esquinas de los marcos y no en los huecos entre fotos, como pedía el
  encargo. Pared y luz muy limpias.
- `alt` corregido: «Seis fotos enmarcadas de una pareja de espaldas colgadas en línea en la pared, con racimos de cuatro
  globos dorados y blancos en las esquinas de los marcos».
- Pie corregido: «Una foto por década: seis fotos y ocho racimos de cuatro globos dorados y blancos.»

**1_c (si se quisiera rescatar):** no tiene arreglo con un retoque. Son globos sueltos y no racimos, y casi todos tienen el
nudo a la vista.
