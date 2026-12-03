# Verificación: decoracion-navidena-para-puertas-con-globos

Verificación adversaria del 3 de diciembre de 2026. Fuentes abiertas hoy (HTML con WebFetch; PDFs de Burton + Burton y CPSC descargados y leídos con pdftotext). Archivos revisados: `decoracion-navidena-para-puertas-con-globos.md`, `meta/decoracion-navidena-para-puertas-con-globos.json`, `fuentes/decoracion-navidena-para-puertas-con-globos.md`.

| # | Afirmación | Veredicto | Evidencia: URL + fragmento literal | Cambio aplicado |
| --- | --- | --- | --- | --- |
| 1 | Homecenter Colombia: puertas de 60 a 90 cm de ancho, de 5 en 5 cm, y alto de 2 m y 2,35 m; 90 × 200 cm es medida de catálogo | Confirmado | homecenter.com.co/…/como-tomar-medidas-del-vano/: «Nuestras medidas son estandarizadas desde 60 hasta 90 cm de ancho contando de 5 en 5 cm»; «la medida de alto es de 2 metros y 2.35 metros» | Ninguno |
| 2 | Fórmula del arco más alto que ancho: 2 × alto + ancho; marco = 2 × 2 + 0,9 = 4,9 m | Confirmado | burtonandburton.com/education/PDF/Howto_Ball_Arch.pdf: «Arch is taller than it is wide: 2 (Height) + Width = Approximate Total Length» | Ninguno |
| 3 | HICO: 6 a 10 globos por pie en guirnalda orgánica estándar (20 a 33 por metro); 8 a 12 tupida | Confirmado | hicomemphis.com/academy/balloon-garland-balloons-per-foot/: «For a standard organic balloon garland using 11-inch balloons, plan on 6 to 10 balloons per foot»; tabla «Full / Lush 8–12». 6/0,3048 = 19,7; 10/0,3048 = 32,8 | Ninguno |
| 4 | Rango 96-161 globos del marco presentado sin matiz, aunque el artículo recomienda la mezcla 60/30/10 | Corregido | Misma página, tabla: «Mixed sizes (5"/11"/16") 8–14». 16,08 pies × 8 = 129; × 14 = 225 | Cabecera de la tabla «(6 a 10 por pie)»; resumen «en guirnalda de 6 a 10 por pie»; frase nueva: con tamaños mezclados la tabla sube a 8-14 por pie, 129 a 225 en el marco |
| 5 | B+B: 6 por pie con 11", 12 por pie con 5", racimos de cuatro | Confirmado | PDF B+B: «Approximate # of balloons per foot in an arch (based on a spiral arch): 5 inch = 12 per foot … 11 inch = 6 per foot»; «Twist the two sets of balloons together, creating a cluster of four» | Ninguno |
| 6 | Marco en arco clásico: 96 de 11" (24 racimos) | Confirmado | 16,08 × 6 = 96,5 → 24 racimos = 96 | Ninguno |
| 7 | Medio arco = 3 m y 59-98 / 60-100 globos, «unos 60» en arco clásico, mientras el mismo texto lo define como lado + dintel + caída de 40-50 cm | Corregido (error de cuenta) | 2 + 0,9 + 0,5 = 3,4 m = 11,15 pies → 6-10/pie = 67-112; arco clásico 67 → 17 racimos = 68 | Tabla, intro, resumen, FAQ del cuerpo y `faqs` del JSON pasan a 3,4 m y 67 a 112; arco clásico «Unos 68 (17 racimos)»; pie de la imagen 1 a «3,4 m» |
| 8 | Medio arco «gasta un 40 % menos» que el marco | Corregido | 1 − 3,4/4,9 = 31 % | «un 30 % menos» |
| 9 | Dintel con dos caídas de 40 cm: 1,7 m, 33-56 globos; 32-36 de 11" | Confirmado | 5,58 pies × 6 = 33,5; × 10 = 55,8; 8-9 racimos = 32-36 | Ninguno |
| 10 | Bastón 1,5 m: unos 60 de 5" (15 racimos) | Confirmado (cuenta propia) | 4,92 pies × 12 = 59 → 15 racimos = 60 | Ninguno |
| 11 | Corona en aro de 35 cm: 1,1 m y 44 de 5" (11 racimos) | Corregido (cautela) | π × 0,35 = 1,10 m = 3,61 pies × 12 = 43,3. Es la densidad de un arco aplicada a un aro, no dato de fabricante | «unos 44» en intro, resumen y FAQ |
| 12 | Giro de un cuarto de vuelta para la espiral del bastón | Confirmado | PDF B+B: «The swirl is accomplished by moving the contrasting color one quarter turn clockwise» | Ninguno |
| 13 | Reserva del 15 % | Confirmado | HICO: «A 10-foot standard garland needs 70 balloons plus 10 to 11 extras» (14-16 %) | Se cita el ejemplo de HICO junto a la reserva |
| 14 | Mezcla 60 % de 11", 30 % de 5", 10 % de 16" | Confirmado | HICO: «A typical mixed-size garland uses 60% 11-inch, 30% 5-inch, and 10% 16-inch or specialty shapes» | Ninguno |
| 15 | Paso a paso: 90 globos → 54/27/9; con 15 % = 62/31/10; 25 + 25 + 12 = 62 | Confirmado | 90 × 0,6/0,3/0,1; × 1,15 = 62,1 / 31,05 / 10,35. Sobre 3,4 m son 8,07 por pie, dentro de 6-10 y en el mínimo de la fila mezclada (8-14) | Se dice el recorrido de 3,4 m y que son 8 por pie |
| 16 | Command (3M vía Digi-Key): madera pintada, teñida o barnizada, vidrio, azulejo y metal; no en superficies que se descascaran | Confirmado | forum.digikey.com/…/11098: «painted, stained or varnished wood, glass, tile, painted cinder block, plaster, metal, and painted wallboard»; «break, peal, crumble, or flake» | Ninguno |
| 17 | Instalar entre 10 y 38 °C; pintura curada 7 días | Confirmado | Digi-Key: «50-100°F (10-38°C)»; «3M recommends 7 days» | Ninguno |
| 18 | Retiro «tirando despacio de la lengüeta hacia abajo» | Corregido | Digi-Key: «Remove the product simply by pulling down on the white tab» (no dice «despacio») | «tirando hacia abajo de la lengüeta» |
| 19 | «Si el empaque pide esperar antes de colgar peso…» (dato que el redactor no encontró) | Corregido | Digi-Key: «Before using it stand without a load for approximately 1 hour» | Paso 2: la ficha pide dejarlos sin carga cerca de 1 hora |
| 20 | Al sol directo, guirnalda de látex 6-12 h; adentro con aire 3-5 días; no armar con más de 3 días | Confirmado | HICO: «Outdoor garlands last 6 to 12 hours in direct sunlight and heat»; «Air-filled latex balloon garlands last 3 to 5 days indoors in climate-controlled spaces»; «Do not build more than 3 days ahead» | Resumen y FAQ: «al sol directo y con calor» |
| 21 | CV Linens: el látex se oxida con sol y aire y queda opaco, como de tiza; montar en sombra | Confirmado | cvlinens.com/…/balloon-decor-basics…: «occurs when the natural rubber starts to break down from sunlight and air exposure»; «chalky or matte finish»; «consider setting up in shaded areas» | Ninguno |
| 22 | Bargain Balloons: pesas más pesadas de lo normal con viento | Confirmado | support.bargainballoons.ca/…/27000057897: «Use weights heavier than normally required to account for the ability of the wind to lift a weighted balloon» (página sobre metalizados) | «piezas con helio» → «globos metalizados con helio» |
| 23 | Frío: «No los infles de más para compensar: al mediodía el gas se expande» | Refutado / Corregido | Bargain Balloons: «If it is cold outside, inflate balloons outdoors or add more helium once outside»; «If it is hot outdoors, consider under-inflating» | Reemplazado por el consejo literal: inflar afuera si hace frío y dejarlos un poco bajos si hace calor |
| 24 | B+B: el aire frío arruga los metalizados y se recuperan con calor | Confirmado | burtonandburton.com/balloons/foil.aspx: «Cool air may cause your foil party decorations to shrivel»; «will return to a normal state when they're exposed to warmer air» | Ninguno |
| 25 | Metalizado con helio: 3-5 días firme y puede flotar 2 semanas más | Confirmado | B+B foil: «foil balloons will remain full and taut for 3 to 5 days»; «may continue to float for another 2 weeks, or longer» | Ninguno |
| 26 | Arco con aire dura varios días | Confirmado | PDF B+B: «Air-filled arches will remain for several days; helium-filled arches are more short-term» | Ninguno |
| 27 | B+B fija cada extremo con «un ladrillo, una pesa de arena o un gancho anclado» | Corregido (precisión) | PDF B+B: «Use a brick, sand-filled weight, or drapery hook (anchored to carpet)» | «o, sobre alfombra, un gancho anclado a ella» |
| 28 | Roseville: un metálico que toca un cable puede provocar «una descarga» y un apagón; no bajarlo y llamar a la empresa | Corregido (traducción) | roseville.ca.gov/…/mylar_balloons.php: «cause a surge of electricity that short circuits equipment and can lead to power outages»; «Keep balloons tethered at all times and attached to a weight»; «Call your electric utility for assistance» | «descarga» → «sobrecarga eléctrica» |
| 29 | Advertencia que la CPSC «exige» en empaques de látex: menores de 8 años pueden ahogarse o asfixiarse con globos desinflados o reventados | Confirmado | cpsc.gov/s3fs-public/5087.pdf: «CHOKING HAZARD-Children under eight yrs. can choke or suffocate on uninflated or broken balloons»; obligatoriedad en law.cornell.edu/cfr/text/16/1500.19: «Any latex balloon … shall bear the following cautionary statement» | Fuente 10 añadida en `fuentes/` |
| 30 | FAQ: la CPSC pide que menores de 8 no jueguen sin supervisión con globos desinflados y que se recojan los pedazos | Confirmado | PDF CPSC: «do not allow children under the age of eight to play with uninflated balloons without supervision»; «immediately collect the pieces of the broken balloon» | Ninguno |
| 31 | Globos metalizados como alternativa para alérgicos al látex | Confirmado (fuente añadida) | askjan.org/vendors/Balloon-Place.cfm: «Mylar and plastic balloons are made without latex» | Fuente 11 añadida en `fuentes/` (no estaba respaldado) |
| 32 | El curso cubre infladores y calibración, atado y encintado, arcos perlados con nudos y aseguramiento, fórmulas de arco y guirnalda, precios con costos y gastos directos, formulario de costos y modelo de contrato | Confirmado | ANEXO, temario de `curso-de-decoracion-con-globos` | Ninguno |
| 33 | Reglas del sitio: sin personajes ni marcas con derechos, sin promesas de ingresos, sin precios, sin certificado | Confirmado | Lectura completa del cuerpo y del JSON | Ninguno |
| 34 | Imágenes pedidas (hero, 1, 2): físicamente posibles, sin texto ni personajes; medio arco con caída de unos 45 cm coherente con el texto | Confirmado | `meta/…json`, campo `images` | Pie de la imagen 1: «3 m» → «3,4 m» |
| 35 | Afirmaciones de oficio sin cifra (gancho sobre la puerta, barra de presión, cinta doble faz sobre cinta de pintor, amarrar cada 40-50 cm, calibrador 25/20/15 cm) | Confirmado como criterio de oficio | No son datos de fabricante ni se presentan como tales | «arriesga mucho menos» → «arriesga menos» |

## Enlaces revisados

Externos (estado HTTP con curl el 3-dic-2026 y contenido leído):

| URL | Estado | ¿Dice lo atribuido? |
| --- | --- | --- |
| https://www.burtonandburton.com/education/PDF/Howto_Ball_Arch.pdf | 200 | Sí (fórmula, densidades, espiral, anclajes, duración) |
| https://www.homecenter.com.co/homecenter-co/guias-de-compra/como-tomar-medidas-del-vano/ | 200 | Sí |
| https://hicomemphis.com/academy/balloon-garland-balloons-per-foot/ | 200 | Sí; faltaba la fila de tamaños mezclados (8-14), ya añadida |
| https://forum.digikey.com/t/faq-command-strips-hooks-and-mounts-by-3m/11098 (citada, sin enlace en el texto) | 200 | Sí; no dice «despacio» (corregido) |
| https://cvlinens.com/blogs/product-101/balloon-decor-basics-everything-you-need-to-know-about-latex-balloons (citada) | 200 | Sí |
| https://support.bargainballoons.ca/support/solutions/articles/27000057897-can-i-use-foil-balloons-outdoors- (citada) | 200 | Sí para el viento; el consejo de frío del texto lo contradecía (corregido) |
| https://www.burtonandburton.com/balloons/foil.aspx (citada) | 200 | Sí |
| https://www.roseville.ca.gov/electric_utility/safety/mylar_balloons.php (citada) | 200 | Sí |
| https://www.cpsc.gov/s3fs-public/5087.pdf (citada) | 200 | Sí |
| https://www.law.cornell.edu/cfr/text/16/1500.19 (añadida en fuentes) | 200 | Sí |
| https://askjan.org/vendors/Balloon-Place.cfm (añadida en fuentes) | 200 | Sí |

Internos (todos en la tabla de publicados del anexo):

| URL | Estado |
| --- | --- |
| /blog/decoracion-con-globos/ (pilar, primer tercio) | Publicado |
| /blog/decoracion-navidena-con-globos/ | Publicado |
| /blog/guirnalda-de-globos/ | Publicado |
| /blog/cuanto-cobrar-por-decoracion-con-globos/ | Publicado |
| /blog/como-decorar-con-globos-en-la-pared/ | Publicado |
| /co/curso-de-decoracion-con-globos/ (CTA) | Curso del plan |
| `related` del JSON: decoracion-navidena-con-globos, guirnalda-de-globos, como-decorar-con-globos-en-la-pared | Publicados |

JSON válido tras los cambios (`json.load`). Largo del cuerpo sin FAQ: unas 2.300 palabras.

Dictamen: PUBLICAR. Con las correcciones aplicadas (recorrido y cantidades del medio arco, ahorro del 30 %, fila de tamaños mezclados de HICO, consejo de frío que contradecía la fuente, espera de 1 hora del gancho adhesivo, traducción de Roseville) todo lo que queda está respaldado por fuente leída hoy o es cuenta propia comprobada.
