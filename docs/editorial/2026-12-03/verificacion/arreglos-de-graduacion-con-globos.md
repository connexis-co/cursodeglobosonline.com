# Verificación: arreglos-de-graduacion-con-globos

Verificación adversaria del 3 de diciembre de 2026 (sale el 15-ene-2027). Fuentes abiertas hoy: HTML con WebFetch y curl; PDFs de Qualatex, CPSC y Burton + Burton leídos con pdftotext. Archivos revisados: `arreglos-de-graduacion-con-globos.md`, `meta/arreglos-de-graduacion-con-globos.json`, `fuentes/arreglos-de-graduacion-con-globos.md`.

| # | Afirmación | Veredicto | Evidencia: URL + fragmento literal | Cambio aplicado |
| --- | --- | --- | --- | --- |
| 1 | México: preescolar, primaria y secundaria terminan el viernes 9 de julio de 2027 | Confirmado | dof.gob.mx/nota_detalle.php?codigo=5793645&fecha=15/07/2026 (Acuerdo 07/07/26): «concluyendo para la educación preescolar, primaria y secundaria el viernes 9 de julio de 2027» | URL cambiada a `dof.gob.mx` (con `www` el certificado TLS no coincide y el navegador da error) |
| 2 | Colombia: calendario A de febrero a noviembre; calendario B de septiembre a junio | Confirmado | mineducacion.gov.co/…/364691: «el calendario "A" que empieza en el mes de febrero y culmina en el mes de noviembre»; «el calendario "B" que empieza en el mes de septiembre para finalizar actividades en el mes de junio» | Ninguno |
| 3 | Colegios oficiales de Bogotá: el año 2027 termina el 28 de noviembre de 2027 | Confirmado | bogota.gov.co/…/calendario-academico-para-colegios-publicos-de-bogota-para-el-2027: «Resolución 1230 del 27 de octubre de 2026»; «finalizarán el año el 28 de noviembre de 2027» | Ninguno |
| 4 | «Grados en diciembre» en Colombia | No aparece | El texto solo dice que el calendario A termina en noviembre; la nota de Bogotá no habla de ceremonias | Ninguno (bien así) |
| 5 | Letras y números metalizados flotan con helio solo desde 18"; los de 16" no; cualquier metalizado admite aire | Confirmado (distribuidor) | support.bargainballoons.com/…/27000068642: «only letter and number balloons 18-inch or larger will float with helium»; «7-inch, 14-inch and 16-inch foil balloons will not float with helium»; «Foil balloons, regardless of size, can be filled with air». Anagram vende sus números de 16" como «Air Fill» (ficha de Zoro vista en búsqueda; la página da 403 a bots) | Se anota Anagram en `fuentes/` |
| 6 | Látex de 11": levanta 10 g, gasta 0,5 pies³, flota 18 a 24 h; perlado o metálico 16 a 18 h | Confirmado | balloons.com/docs/Qualatex-Helium-Chart.pdf: «11" (28cm) Standard & Special Colors 11" (28cm) 0.35 oz. (10g) 0.5 cu ft (.015m3) 484 18-24 hours»; «11" (28cm) Metallic & Pearl Colors* … 16-18 hours» | Ninguno |
| 7 | Redondo de 18" metalizado: levanta 2 g y gasta 0,5 pies³; flota 3 a 5 días | Corregido (matiz) | Mismo PDF: «18" (46cm) Round 13.5"x 13.5" … 0.1 oz. (2g) 0.5 cu ft (.014m3)»; «will float for at least 3-5 days» | «al menos 3 a 5 días» en resumen y tabla |
| 8 | Bouquet: 6 × 0,5 + 0,5 = 3,5 pies³ ≈ 99 L; sustentación 6 × 10 + 2 = 62 g | Confirmado (cuenta) | 3,5 × 28,32 = 99,1 L | Ninguno |
| 9 | Burbuja de 24" flota 3 a 5 semanas «según el fabricante» | Corregido (cautela) | support.bargainballoons.ca/…/27000057402: «24" Bubble Balloons: 3-5 Weeks», tiempos «provided by the manufacturer» sin nombrarlo. La tabla de Qualatex no da tiempo para Bubbles (solo «Over inflating or under inflating Bubbles can decrease float times»); qualatex.com no respondió hoy; ninguna fuente de fabricante hallada con la cifra | Resumen, tabla y cuerpo: dato de tienda que lo atribuye al fabricante, sin presentarlo como de Qualatex |
| 10 | Burbuja de 24": «como máximo» 1,21 pies³ de helio | Corregido (fuente de fabricante) | Qualatex Helium Chart: «200 for 24" Double Bubbles» por cilindro de «242 cu. ft.» (242 ÷ 200 = 1,21); Bargain Balloons: «24 Inch Double Bubble Balloons: 1.21 Cubic Feet» | Se cita Qualatex y se dice «unos 1,21 pies³» (promedio, no máximo) |
| 11 | Lo que se mete en el burbuja cambia su flotación | Confirmado | Qualatex Helium Chart: «Deco Bubble float times will vary if other types of balloons are placed inside» | Ninguno |
| 12 | Birrete de cartulina colgado de la cinta del burbuja con helio | Quitado (física sin respaldo) | No hay dato de sustentación del burbuja en fabricante (lo admite `fuentes/`); un birrete de cartulina más el confeti puede dejarlo sin flotar | El birrete va en la base, sobre la pesa; arriba solo la borla de papel de seda (cuerpo y lista de errores) |
| 13 | Tanque de 14,9 pies³ (80/20) infla unos 27 de 11"; con la mezcla flotan menos; 210 ÷ 27 = 7,8 → 8 tanques | Confirmado | support.bargainballoons.ca/…/27000056712: «A 14.9 cu. ft. tank of 80/20 helium/air mixture»; «Twenty-seven– 11-inch latex balloons»; el 80/20 puede reducir mucho la flotación | Ninguno |
| 14 | Bolsa de 66 × 30 in: 15 globos de 11" inflados; «cabe un bouquet completo sin aplastarse» | Corregido | support.bargainballoons.ca/…/27000070184: «66-inch by 30-inch by 12-inch»; «Each bag holds 15 fully inflated 11-inch balloons» | «Los 7 globos del bouquet van holgados» (la caja con varillas no entra en la bolsa); enlace externo quitado para quedar en 4 |
| 15 | Cinta bajo la válvula; nada de cinta metálica con helio (fallas eléctricas); el calor del carro revienta el globo | Confirmado | burtonandburton.com/…/helium-filled-balloons-and-weights.aspx: «Be sure to tie the ribbon below the self-sealing valve»; «Never use metallic ribbon on helium-filled foil or latex balloons»; «the ribbon could cause electrical failure if caught in power lines»; «the helium inside of the balloon can expand and burst the balloon» | Ninguno |
| 16 | Metalizados conducen la electricidad; una pesa por globo; no soltarlos | Confirmado | hawaiianelectric.com/…/metallic-balloon-safety: «metallized nylon that can conduct electricity»; «Each metallic balloon should be individually attached to a weight.»; «Never intentionally release metallic balloons into the sky» | Ninguno |
| 17 | CPSC: menores de 8 años, asfixia con globos desinflados o reventados | Confirmado | cpsc.gov/s3fs-public/5087.pdf: «CHOKING HAZARD-Children under eight yrs. can choke or suffocate on uninflated or broken balloons.» | Se enlaza el PDF de la CPSC en la lista de errores |
| 18 | Alergia: metalizados y burbuja no llevan látex | Confirmado (fuente nueva) | ummhealth.org/health-library/avoiding-latex: sustitutos «Mylar, vinyl, or plastic balloons»; Qualatex Helium Chart: «Qualatex Bubbles™ Stretchy Plastic Balloons» | `fuentes/` cambia Balloon HQ (comentario de un lector) por UMass Memorial y Qualatex |
| 19 | Flor de globo largo: 2 globos 260, uno de color para 6 pétalos y uno verde | Confirmado | cursodeglobosonline.com/blog/flores-con-globos/: «Flor con globo largo: 2 globos 260, uno de color para 6 pétalos y uno verde para el centro, el tallo y las hojas» | Ninguno |
| 20 | Fórmula de precio (materiales + mano de obra + gastos) ÷ (1 − %) | Confirmado | Guía publicada /blog/cuanto-cobrar-por-decoracion-con-globos/ | Ninguno |
| 21 | Arreglo de mesa ×10: 50 de 11", 80 de 5", 10 metalizados; FAQ: 14 globos | Confirmado (cuenta) | 5 + 8 + 1 = 14 | Ninguno |
| 22 | Inflado a las 21 h → 26 h a las 23 h del día siguiente | Confirmado (cuenta) | 3 + 23 = 26 h | Ninguno |
| 23 | Curso de bouquets: inflado y calibrado, 6 de elaboración, 2 de presupuesto, bono desayuno sorpresa | Confirmado | `ANEXO-plan-y-enlaces.md`, `curso-de-bouquets-de-globos` | Se recortó una coletilla del párrafo |
| 24 | Imágenes: hero sin personas ni texto, números de canto y desenfocados; foto 2 | Corregido (foto 2) | La foto 2 mezclaba el arreglo de mesa y el de flores (5 globos, estrella, 2 flores) | Foto 2, `alt` y pie rehechos con el arreglo con flores del texto (3 negros de 11", 2 flores 260 blancas, 6 verdes de 5") |
| 25 | `discoverTitle` y primer párrafo | Confirmado | Título concreto, sin clickbait (104 caracteres); el primer párrafo da cantidades, helio y duración | Se quitó la frase del texto que se anuncia a sí mismo |
| 26 | Largo del cuerpo publicable | Corregido | 2.233 palabras reales (2.388 con `wc`) | Recortes de repetición: 2.145 palabras reales (2.298 con `wc`) |

## Enlaces revisados

Externos (abiertos hoy):
- https://dof.gob.mx/nota_detalle.php?codigo=5793645&fecha=15/07/2026 (200). La versión con `www` falla por certificado: cambiada.
- https://support.bargainballoons.com/support/solutions/articles/27000068642-letter-and-number-balloons (200).
- https://www.balloons.com/docs/Qualatex-Helium-Chart.pdf (200, PDF).
- https://www.cpsc.gov/s3fs-public/5087.pdf (200, PDF).
- Quitado del cuerpo (queda en `fuentes/`): support.bargainballoons.ca/…/27000070184 (200).

Internos (todos 200 hoy o con fecha anterior al 15-ene-2027):
- Pilar `/blog/decoracion-con-globos/`, guía madre `/blog/decoracion-con-globos-para-graduacion/`, `/blog/bouquet-de-globos/`, `/blog/flores-con-globos/`, `/blog/tanque-de-helio-para-globos/`, `/blog/cuanto-cobrar-por-decoracion-con-globos/` y el curso `/co/curso-de-bouquets-de-globos/` (200).
- Quitados por exceso (más de 4 de apoyo): `/blog/globos-con-confeti/` y `/blog/cuanto-dura-un-globo-con-helio/` (este sigue en `related`).
- `related`: `decoracion-con-globos-para-graduacion`, `bouquet-de-globos`, `cuanto-dura-un-globo-con-helio`, los tres ✔ publicados.

Aviso fuera de este artículo: la guía publicada `/blog/decoracion-con-globos-para-graduacion/` dice «3 a 5 semanas según Qualatex» para el burbuja; no encontré esa cifra en ninguna fuente de Qualatex (solo en Bargain Balloons, sin nombre de fabricante).

Dictamen: PUBLICAR. Fechas oficiales y cifras de helio confirmadas en SEP, MinEducación, Bogotá y Qualatex; se corrigió el birrete colgado del burbuja con helio, se rebajó a dato de tienda la flotación de 3 a 5 semanas, se arregló el enlace del DOF y la foto 2, y el largo quedó en rango.
