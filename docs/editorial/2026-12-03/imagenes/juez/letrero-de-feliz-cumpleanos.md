# Juez · letrero-de-feliz-cumpleanos (03-12-2026)

Recortes en `insp/letrero-de-feliz-cumpleanos/`: `j_*_full.jpg` (1400 px; las candidatas ya vienen en el aspecto pedido, así que el recorte publicado es la imagen entera) y `j_*_z_*.jpg` (200 %; `j_2_ed_z_mancha600.jpg` al 600 %). Regla de esta pareja: cualquier letra o seudoletra legible es rechazo.

## Recomendación

| Foto | Elegida | Veredicto | `alt` |
|---|---|---|---|
| `hero` | — | **rechazo** (ninguna candidata sirve; hay que regenerar con otro concepto) | — |
| `1` | **`1_a`** | aprobada | **corregido** (no está «visto de canto»): «Mano que sujeta un pitillo de papel blanco metido en la válvula transparente de la cola de un globo metalizado dorado en forma de letra, a medio inflar» |
| `2` | `2_ed` | **retoque** (seudotexto diminuto en una pestaña) | el del meta sirve |

## Foto principal (16:9) · tarjeta de Discover

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `hero_ed` | 5 | 6 | 5 | seudoletras todavía reconocibles al 200 % (horquilla tipo «Y» arriba a la derecha, palo con pie tipo «L» abajo al centro); sarta de globos ensartados en un cordón con cordón y nudos a la vista | **rechazo** |
| `hero_c` | 5 | 8 | 6 | letras nítidas con forma: «Y» clara en el centro y «L/J» (`j_hero_c_z_letras`); cordón a la vista en la sarta | rechazo |
| `hero_d` | 4 | 7 | 6 | «O» e «Y» legibles; marco negro de viñeta | rechazo |
| `hero_a` | 5 | 8 | 7 | «HAPPY BIRTHDAY» legible, además en inglés | rechazo |
| `hero_b` | 5 | 8 | 7 | «BIRTHDAY» legible | rechazo |

**hero_ed** (`j_hero_ed_z_letras`, `_sarta`, `_izq`):
- **Letras:** el desenfoque del retoque convirtió el letrero en una franja amarilla, pero al 200 % se siguen viendo palos verticales con forma de letra, una horquilla tipo «Y» arriba a la derecha y un trazo con pie tipo «L». No se lee una palabra, pero sí seudoletras, y la regla de esta pareja las rechaza.
- **Oficio:** la «guirnalda» es una sarta de globos blancos y dorados colgados de un cordón, con los nudos atados a la vista al frente y dos hilos sueltos a la derecha. No es una guirnalda orgánica ni algo que un decorador profesional entregue: en un sitio que vende el curso, enseña lo que no se hace.
- **Discover:** no es una foto que alguien quiera tocar. Es beige sobre beige, la mitad izquierda es pared vacía, la torta queda chica en una esquina, el dorado se volvió amarillo mate al desenfocarse y no hay un sujeto claro. En el borde izquierdo asoma una tabla con algo de pan.

El hero ya gastó las 5 llamadas del tope por foto: regenerar necesita el visto bueno del coordinador. Lección de las 5 rondas: pedir letras «de canto» o «desenfocadas» no funciona, el modelo siempre deja alguna forma de letra. Propongo **sacar las letras del hero**. El artículo también trata del banderín para imprimir, y una fila de banderines lisos de colores sobre una guirnalda orgánica es vistosa y no tiene nada que leer.

Crítica para regenerar (`gemini-3-pro-image`, 16:9):
`Bright, joyful birthday party corner in a light, tidy middle-class living room, photographed at table height with natural window light from the left. Hero subject: a lush organic balloon garland in gold chrome, white and soft blush pink latex balloons of clearly mixed sizes (5, 11 and 18 inch), arching over the upper part of a cream wall and down one side, no strings, tape or knots visible. Below it, a white paper pennant bunting of plain triangular flags in blush pink, white and gold, hanging in a gentle curve from a jute cord, every flag completely blank. In front, a table with a white linen cloth, a simple white buttercream cake on a white cake stand and a short stack of white plates, all sharp. Rich but natural color, real latex texture with a soft satin sheen, shallow depth of field, composition filling the 16:9 frame. Absolutely no letters, numbers, words, letter-shaped balloons, logos or printed marks anywhere; no people, no candles.`

Si aun así se quiere ver un globo letra en la tarjeta, la vía segura no es el modelo: elegir una base con las letras ya rotuladas y desenfocarlas en local con un desenfoque gaussiano fuerte, por máscara, sobre la franja de letras, hasta que no quede ninguna forma reconocible. Juzgarla de nuevo después.

Con este concepto, el `alt` sería: «Rincón de cumpleaños con guirnalda orgánica de globos dorados, blancos y rosa palo, un banderín de papel sin letras y una torta blanca en la mesa».

## Foto 1 (4:3) · inflar la letra con pitillo

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `1_a` | 8 | 8 | 8 | ninguno | **aprobada** |
| `1_b` | 6 | 7 | 7 | el pitillo apenas toca la boca de la válvula (no entra); válvula como un embudo transparente rígido; la mano derecha no se puede seguir: índice encima, medio debajo, una yema suelta en el borde derecho y un dedo doblado con uña abajo, sin cuenta clara de dedos | rechazo |

**1_a** (`j_1_a_z_mano`, `_valvula`, `_foil`):
- **Conteo de la mano** (una sola mano adulta):
  - pulgar al frente, con uña corta y lisa, piel con pliegues y poros;
  - índice subiendo por la izquierda, con la punta oculta tras la cola del globo;
  - medio y anular detrás del pitillo, con las yemas asomando arriba;
  - meñique doblado abajo a la derecha, con la uña hacia la cámara (coherente con la palma hacia la cámara).

  Son 5 dedos y ninguno se funde con el pitillo ni con la lámina. Sin anillos.
- **Agarre:** el pitillo entra en la manga transparente de la cola. La lengüeta plana de la válvula sale de la manga y queda entre el pitillo y los dedos de atrás, así que el pulgar pellizca **el pitillo contra la válvula**, como pide el meta y como explica el artículo («soplas apretando los lados»). El dibujo de la manga (un collar transparente redondo alrededor del pitillo) es más simple que una válvula real de lámina, pero así se ve una válvula abierta por un pitillo, y al tamaño del sitio se lee bien.
- **Pitillo:** de papel con la espiral del enrollado, sin marcas.
- **Lámina:** dorada con arrugas y pliegues reales. La parte visible de la letra (`j_1_a_z_foil`) es un contorno ondulado que no se reconoce como ninguna letra.
- **Fondo y texto:** liso y claro. Sin texto.

El `alt` del meta dice «visto de canto», pero la cola se ve de frente y plana, y la mano es lo principal. Va corregido en la tabla de arriba.

## Foto 2 (3:2) · banderines y herramientas

| Candidata | oficio | realismo | arte | Defectos duros | Veredicto |
|---|---|---|---|---|---|
| `2_ed` | 8 | 8 | 8 | **una marca diminuta de seudotexto** en la pestaña del primer banderín (izquierda): al 600 % parece «3un» con una rayita debajo (`j_2_ed_z_mancha600`). No se ve al tamaño publicado, pero es seudotexto | **retoque** |
| `2_b` | 7 | 8 | 8 | la cinta métrica tiene marcas impresas; la misma marca en la pestaña | superada por `2_ed` |
| `2_a` | 5 | 7 | 6 | triángulos con cortes raros, montados unos sobre otros como dientes de sierra; cinta métrica con marcas | rechazo |

**2_ed** (`j_2_ed_z_pest`, `_pest1`, `_regla`, `_metro`):
- **Banderines:** 5 triángulos blancos por el reverso liso.
- **Pestaña:** doblada y con el yute pasando por dentro. La pestaña queda algo más ancha que el triángulo en el pliegue, que es lo que pasa al doblar una pestaña recta sobre un triángulo que se angosta.
- **Resto:** ovillo de yute real, tijeras grises, barra de pegante sin etiqueta y regla de acero con rayas de graduación y **sin números** (revisada al 200 %).
- **Cinta métrica:** totalmente blanca. Es poco real (una cinta sin marcas no mide), pero al tamaño del sitio no se nota. Defecto blando.

Retoque (`2_ed`; se puede hacer en local con un parche de clonado, sin gastar llamada):
`Remove the tiny dark printed mark in the middle of the folded top tab of the leftmost paper pennant, so that tab is plain white paper like the other four; change nothing else.`

Al 200 % se ve la marca en la pestaña del primer banderín, a unos 520 × 416 px del original (2528 × 1696). Con ese retoque queda aprobada.
