# Verificación: letrero-de-feliz-cumpleanos

Verificador adversario, 3-dic-2026. Sale el 3-ene-2027. Fuentes abiertas hoy; el PDF del banderín, revisado en `public/descargas/banderin-feliz-cumpleanos.pdf`.

| # | Afirmación | Veredicto | Evidencia: URL + fragmento literal | Cambio aplicado |
|---|---|---|---|---|
| 1 | FELIZ CUMPLEAÑOS = 15 letras, 13 distintas, E y L repetidas; HAPPY BIRTHDAY = 13 y le faltan F, Z, C, U, M, L, E, O, S, Ñ | Confirmado (cuenta) | F-E-L-I-Z + C-U-M-P-L-E-A-Ñ-O-S; H-A-P-P-Y B-I-R-T-H-D-A-Y | «Un kit de 13 letras es HAPPY BIRTHDAY» → «suele ser» (resumen y errores): no todo kit de 13 lo es |
| 2 | Planificador de Balloon Messages: LOVE ≈ 4 ft 4 in; HAPPY BIRTHDAY ≈ 14 ft 8 in; letras de 16″ con aire; «varían según la marca» | Confirmado | https://www.balloonmessages.com/: «about 4 ft 4 in of wall»; «About 14 ft 8 in of wall»; «16" letters are filled with air and hung»; «Wall widths are a guide — real letters vary by brand» | Ninguno |
| 3 | «33 cm por letra, contando la separación» y «16 cm por espacio» | Corregido | 52 in / 4 = 13 in = 33 cm; 176 − 13 × 13 = 7 in ≈ 18 cm (los 16 cm salían de un ejemplo, «3 2 1», que el texto no cita) | Espacio a 18 cm (tabla y texto; el total sigue en 5,1 m: 15 × 33 + 18 = 513 cm). Se aclara que los 33 cm son pared por letra en promedio, no el ancho de una letra (mezcla la I angosta con la O ancha e incluye la separación) |
| 4 | Una fila 5,1 m; FELIZ 1,65 m; CUMPLEAÑOS 3,30 m | Confirmado (cuenta) | 15 × 33 + 18 = 513; 5 × 33 = 165; 10 × 33 = 330 | Ninguno |
| 5 | Letras de 16″ miden «unos 40 cm» de alto; las de 40″ «alrededor de 1 m» | Corregido | https://support.bargainballoons.ca/support/solutions/articles/27000068652-number-and-letter-balloons-measurements: «We provide the largest size of the balloon– width or height– in the size field online»; unos fabricantes miden antes de inflar y otros después | «Hasta unos 40 cm», «hasta 1 m, más o menos»; alto de dos filas «hasta unos 90 cm» en texto y FAQ |
| 6 | No hay estándar; una I y una O del mismo alto miden 15 y 34″ de ancho | Confirmado | Misma URL: «The letter "I" measures 15 inches wide and the letter "O" measures 34 inches» | Ninguno |
| 7 | Solo flotan letras de 18″ o más; 7, 14 y 16″ son «Air Fill Only»; no mezclar marcas | Confirmado | https://support.bargainballoons.ca/support/solutions/articles/27000068642-letter-and-number-balloons: «only letter and number balloons 18-inch or larger will float with helium»; «Different brands will not look good together because the colors, shapes and sizes will not match» | Ninguno |
| 8 | Por qué no flotan: demasiado pequeñas para que el helio venza su peso | Confirmado | https://support.bargainballoons.ca/support/solutions/articles/27000068537-how-to-search-for-airfill-balloons: «they are too small for the helium to overcome the weight of the balloon» | Enlace pasado a solo fuentes (7 externos; el brief pide 1-4) |
| 9 | Un litro de helio levanta un poco más de 1 g a nivel del mar | Confirmado | https://en.wikipedia.org/wiki/Lifting_gas: «(1.292 − 0.178) kg/m3 = 1.114 kg/m3», «at sea level at 0 °C» | Se dice que es Wikipedia y a 0 °C; enlace pasado a solo fuentes |
| 10 | En la altura flotan mejor los de 21″ o más que los de 18″ | Confirmado | https://www.burtonandburton.com/education/basics/balloon-basics/helium-filled-balloons-and-weights.aspx: «Balloons that are 21" or larger are more likely than 18" to float in high altitudes.» | Enlace pasado a solo fuentes |
| 11 | Inflado con pitillo: entre las dos capas, solo lo necesario, apretar los lados, no inflar de más, sacar pellizcando; el aliento caliente se enfría; algunas marcas traen pitillo | Confirmado | https://support.bargainballoons.ca/support/solutions/articles/27000056132-how-to-blow-up-a-foil-balloon-using-a-straw: «Insert the straw into the seal between the two layers of plastic»; «pinch the sides of the straw»; «Do not over-inflate the balloon because it will cause the balloon to burst»; el aliento es caliente y al enfriarse el globo se ve desinflado; «Some manufacturers include a straw» | Ninguno. «Para cuando desaparezcan casi todas las arrugas» va como detalle del oficio, igual que en `globos-metalicos` (verificado) |
| 12 | Las letras traen pestañas arriba y abajo para amarrarlas con hilo de pescar o cinta | Confirmado | Guía de medidas 27000068652: «These balloons have tabs along the tops and bottoms» | Ninguno |
| 13 | Las de 40″ con helio llevan su pesa | Confirmado | Burton + Burton: «Every helium-filled balloon should have a balloon weight attached.» | Ninguno |
| 14 | Reutilizar letras: se desinflan con pitillo y se vuelven a inflar | Corregido (cautela) | https://support.bargainballoons.ca/support/solutions/articles/27000068543-are-foil-balloons-reusable-or-refillable- (citado en `globos-metalicos`): los fabricantes solo garantizan un uso | FAQ (cuerpo y JSON): «aunque el fabricante solo garantiza un uso» |
| 15 | PDF «en tamaño A4 y en tamaño carta» y «elige la versión A4 o carta» | Corregido | PDF real: un solo archivo de 20 páginas A4; portada: «Sirve en A4 y en carta» | «Es un solo archivo que sirve para hojas A4 y carta»; paso 1 y FAQ ya no hablan de versiones |
| 16 | 15 banderines triangulares de unos 15 × 20 cm y 4 corazones | Confirmado y completado | PDF: portada «19 hojas: 15 letras y 4 corazones (uno para cada punta, uno entre las dos palabras y uno de repuesto)»; medido en el render: triángulo de 15 cm de ancho, 20 cm de alto y pestaña de 2 cm | Se añade la pestaña de 2 cm, la portada y para qué es cada corazón |
| 17 | Orden: corazón, FELIZ, dos corazones, CUMPLEAÑOS, corazón (usa los 4) | Corregido | Portada del PDF: «corazón, F-E-L-I-Z, corazón, C-U-M-P-L-E-A-Ñ-O-S, corazón» y un corazón de repuesto | Orden de la portada; el cuarto se usa solo en dos filas |
| 18 | Separación de 3 cm; una fila con 4 corazones 3,39 m; sin corazones 2,79 m; dos filas 1,23 y 2,13 m | Corregido | Portada: «Deja 3 a 5 cm entre banderines»; «Colgado mide unos 3,5 m (sin las puntas del cordón para amarrar)» | Todo a 3-5 cm: una fila con 3 corazones 3,21-3,55 m (18 × 15 + 17 × 3 a 5); sin corazones 2,79-3,05 m; arriba 1,23-1,35 m; abajo 2,13-2,35 m. Cambiado en entrada (2,1 a 2,4 m), resumen (3,2 a 3,5 m), tabla de tipos, tabla del banderín, sección de dos filas y pie de la foto 2 |
| 19 | Cordón de unos 4,5 m | Confirmado y completado | Portada: «cordón, cinta o lana de unos 4,5 m»; cuenta: 3,55 + 1 = 4,55 m | Se añade: en dos filas, dos tramos de unos 2,4 y 3,4 m (1,35 + 1 y 2,35 + 1) |
| 20 | Papel grueso o cartulina delgada | Corregido | Portada: «Cartulina o papel de 180 a 220 g» | «cartulina o papel de 180 a 220 g, el que pide la portada» |
| 21 | Caída de 15-20 cm acorta unos 3 cm | Confirmado (cuenta) | Parábola: L + 8s²/(3L); con 3,5 m y s = 0,15-0,20 m, 1,7-3 cm | «unos 2 a 3 cm» en la fila de 3,5 m |
| 22 | Lo que enseña el curso (atado y encintado de látex y microfoil, termoselladora, calibración, guirnaldas y arcos con fórmulas, lección de precios, formulario de costos, contrato) | Confirmado | `ANEXO-plan-y-enlaces.md`, módulos de `curso-de-decoracion-con-globos` | Ninguno |

## Reglas del sitio y Discover

- Sin personajes ni marcas con derechos, sin promesas de ingresos, sin certificado, sin precios (no hay 3 publicaciones de letras; queda anotado en `fuentes/`). Sin guiones largos.
- `discoverTitle`: «"Feliz cumpleaños" en letras de globo de 16 pulgadas mide unos 5 m: cómo ponerlo en dos filas o en banderín». Dato concreto, sin exagerar. El primer párrafo abre con 15 letras y unos 5 m.
- Escena `hero` rehecha: la pared vista casi de lado, con las letras doradas de canto y desenfocadas para que no se lea ninguna letra ni palabra; pastel nítido en primer plano y guirnalda dorada. Escena 2 corregida: en el piso (una fila de 3,5 m no cabe en una mesa) y el reverso blanco, que es lo que deja una hoja impresa. La escena 1 ya pedía la letra de canto y por detrás.
- `checkMeta` del script de carga: sin errores (`seoTitle` 54, `description` 158). FAQ del cuerpo idénticas a `faqs`.

## Enlaces revisados

Externos en el cuerpo (4), todos 200 y dicen lo citado:
- https://support.bargainballoons.ca/support/solutions/articles/27000068652-number-and-letter-balloons-measurements
- https://www.balloonmessages.com/
- https://support.bargainballoons.ca/support/solutions/articles/27000068642-letter-and-number-balloons
- https://support.bargainballoons.ca/support/solutions/articles/27000056132-how-to-blow-up-a-foil-balloon-using-a-straw

Pasados a solo fuentes (200): Bargain Balloons 27000068537, Wikipedia «Lifting gas», Burton + Burton.

Internos:
- `/blog/decoracion-con-globos/`, `/blog/como-inflar-globos/`, `/blog/como-decorar-con-globos-en-la-pared/`, `/blog/tanque-de-helio-para-globos/`, `/blog/cuanto-cobrar-por-decoracion-con-globos/`: ✔ publicados.
- `/blog/globos-metalicos/` (6-dic), `/blog/decoracion-de-cumpleanos/` (7-dic, guía madre, en el primer tercio), `/blog/decoracion-de-cumpleanos-en-la-oficina/` (29-dic): salen antes del 3-ene y tienen dictamen PUBLICAR.
- `/descargas/banderin-feliz-cumpleanos.pdf`: existe en `public/descargas/` (20 págs., 17 KB); tiene que estar desplegado antes del 3-ene.
- `/co/curso-de-decoracion-con-globos/`: página de venta del anexo.
- `related`: `como-decorar-con-globos-en-la-pared`, `como-inflar-globos`, `guirnalda-de-globos`, los tres ✔. `pillar`: `decoracion-con-globos` ✔.

Dictamen: PUBLICAR. Las cuentas con letras de 16″ cuadran con el planificador (espacio corregido a 18 cm, los 33 cm presentados como promedio de pared por letra y el alto como máximo); las medidas, el orden y el cordón del banderín se alinearon con el PDF real (un solo archivo A4/carta, 3 a 5 cm entre banderines, 3,2 a 3,5 m en una fila).
