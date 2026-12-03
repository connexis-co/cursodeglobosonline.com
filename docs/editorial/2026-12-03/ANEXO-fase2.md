# Anexo de la fase 2 — 12 artículos nuevos (dic-2026 a feb-2027)

Complementa a [`BRIEF-redaccion.md`](BRIEF-redaccion.md) y a [`ANEXO-plan-y-enlaces.md`](ANEXO-plan-y-enlaces.md) (temario real de los cursos: sección «Cursos»). Las reglas de estilo, fuentes, idioma, seguridad, certificado honesto e imágenes del brief siguen igual. Aquí cambia o se agrega lo siguiente.

## Lo nuevo respecto al brief

1. **Discover manda en el arranque.** La meta es que Google recomiende el artículo en Discover (imagen grande + título). El primer párrafo responde la búsqueda con un dato propio del oficio (medida, cantidad, tiempo, error típico). En los de temporada abre con el gancho de la fecha y algo concreto, nunca con una introducción genérica. `discoverTitle`: dice de qué trata y qué se lleva el lector, sin exagerar, sin «no vas a creer», sin mayúsculas sostenidas, sin ocultar el dato clave.
2. **Foto principal = la mejor del artículo.** La escena `hero` tiene que ser la más vistosa y clara del tema (la pieza terminada, bien iluminada, en 16:9), sin texto ni logos. Las internas explican (materiales con cantidades, un detalle del montaje).
3. **Materiales con cantidades y costo.** En los de «cómo hacer» va una tabla de materiales con cantidades y, si hay fuente pública fechada, un rango de precio por país (por ejemplo «consultado el 3-dic-2026 en Mercado Libre México: entre MXN X y MXN Y por paquete de 50»). Los rangos salen de **varias** publicaciones reales (3 o más), anotadas con URL en `fuentes/`. Si no hay datos fiables, sin precio. Nunca «compra aquí», nunca enlaces a tiendas ni a productos concretos: el bloque de afiliados lo pone la plantilla.
4. **Guías de compra** (`globos-burbuja`, `canon-de-confeti`, `globos-led`, `toppers-para-torta`, `globos-sempertex`): qué mirar antes de comprar (tamaños, materiales, compatibilidades, seguridad), tabla comparativa por tipo y rangos de precio fechados por país con su fuente. Sin recomendar tiendas ni marcas concretas como «la mejor»; las marcas solo como referencia técnica con fuente.
5. **Curso primero.** El llamado al curso va en el cierre como en el brief, antes de cualquier otra recomendación.
6. **Hubs de tema.** Además del pilar del clúster, cada artículo enlaza en su primer tercio a la **guía madre de su tema** cuando ya está publicada para su fecha:
   - Cumpleaños → `/blog/decoracion-de-cumpleanos/` (sale el 7-dic).
   - Grados y graduaciones → `/blog/decoracion-con-globos-para-graduacion/` (publicado).
   - Bebé (baby shower, revelación, bautizo) → `/blog/decoracion-con-globos-para-baby-shower/` (sale el 17-dic).
   - Técnicas, materiales y herramientas → `/blog/tipos-y-tamanos-de-globos/` (publicado).
   En `meta/<slug>.json`, `pillar` es el **pilar del clúster ya publicado** (columna «pillar» de la tabla de abajo), no la guía madre. La guía madre lista sola a sus satélites cuando salen; tú solo la enlazas en el texto.
7. **`related`** del JSON: 3 slugs **ya publicados hoy** (marcados ✔ en la tabla). El CMS rechaza programar si uno no está publicado.
8. **Enlaces del cuerpo:** solo a URL con fecha **anterior** a la tuya en la tabla de abajo (o ✔). Nunca a una posterior.
9. **Datos por país.** Escribe para todos los mercados hispanos (México es el mayor en casi todos; Colombia en «grados», «toppers» y «bombas»; España en «hinchar», «bombona»). Fechas y costumbres con su país.

## Plan

| Fecha | slug | Búsqueda principal | Clúster · `pillar` (JSON) · guía madre | Curso del cierre | Enfoque |
|---|---|---|---|---|---|
| 13-dic | `globos-burbuja` | globos burbuja (26.500/mes; MX 18.100, CO 1.900, AR 1.300, PE 1.300, CL 1.000) | tecnicas-y-materiales · `tipos-y-tamanos-de-globos` · técnicas | `curso-de-globos-burbuja` | Guía madre del globo burbuja: qué es (material, boca ancha o estrecha), tamaños (18, 20, 24, 36 pulgadas) y para qué sirve cada uno, cuánto dura con aire y con helio, qué cabe dentro, cómo se infla (enlaza la guía), cómo se decora (enlaza decorados), errores, rangos de precio fechados. No repite el paso a paso de `como-inflar-un-globo-burbuja` ni las técnicas de `globos-burbuja-decorados`: los resume y enlaza. |
| 20-dic | `toppers-para-torta` | toppers para torta (19.500/mes; CO 1.600; «torta» en CO, AR, CL, PE, VE; «pastel» en MX; «tarta» en ES) | ideas-por-ocasion · `decoracion-con-globos` · cumpleaños | `curso-de-decoracion-con-globos` | Tipos (cartulina, acrílico, mini globos de 5 pulgadas en palitos, metalizados mini), medidas según diámetro de la torta, cómo hacer un topper de mini globos paso a paso, inocuidad (nada de látex ni cinta en contacto con la crema; base con film o palito alimentario), cómo transportarlo. Sin personajes. |
| 27-dic | `canon-de-confeti` | cañón de confeti (2.300/mes) y confeti (34.500) | tecnicas-y-materiales · `tipos-y-tamanos-de-globos` · técnicas | `curso-de-globos-burbuja` (técnica confeti) | Gancho de Año Nuevo y revelación: tipos (aire comprimido, resorte, CO2), tamaños y alcance, confeti de papel frente a metalizado (biodegradable, limpieza), seguridad según las advertencias de los fabricantes y de organismos (nunca a la cara, a 45° hacia arriba, lejos de velas), cómo combinarlo con globos con confeti y globos burbuja. Rangos de precio fechados. |
| 3-ene | `letrero-de-feliz-cumpleanos` | letrero de feliz cumpleaños (15.300/mes) + «para imprimir» (3.000) | ideas-por-ocasion · `decoracion-con-globos` · cumpleaños | `curso-de-decoracion-con-globos` | Tipos (letras metalizadas de 16 y 40 pulgadas, banderín de papel, guirnalda, letrero de madera o neón), **cuánto mide** «FELIZ CUMPLEAÑOS» con cada tipo y cómo repartirlo en una o dos filas, cómo inflar letras metalizadas con pitillo y por qué no flotan las de 16", cómo colgarlas sin dañar la pared, el problema de la Ñ en kits importados, y un **banderín para imprimir en PDF gratis** que publica el sitio en `/descargas/banderin-feliz-cumpleanos.pdf` (A4 y carta, 15 banderines con una letra cada uno, más corazones de relleno; enlázalo así, con su tamaño y cómo armarlo: recortar, doblar la pestaña, pasar el cordón). |
| 6-ene | `globos-sempertex` | globos sempertex (7.700/mes; MX 3.600, CO 1.600, ES 590) | tecnicas-y-materiales · `tipos-y-tamanos-de-globos` · técnicas | `curso-de-decoracion-con-globos` | Qué es Sempertex (Barranquilla, desde 1938, con fuente), cómo leer sus referencias (R5, R9, R12, R18, 260, 160, 350, corazones), sus líneas de color (Fashion, Deluxe, Reflex, Pastel Matte, Neón, Cristal y la que confirme su sitio oficial) y para qué sirve cada una, cómo se compara con otras marcas sin ranking. Todo desde el sitio y catálogos oficiales. Aclarar que el sitio no tiene relación con la marca. |
| 20-ene | `globos-led` | globos led / globos con luz led (2.000/mes; PE, AR, MX, ES) | tecnicas-y-materiales · `tipos-y-tamanos-de-globos` · técnicas | `curso-de-globos-burbuja` | Tipos (látex con LED de pila de botón, burbuja con guirnalda de luces, luces por fuera), cuánto dura la luz y de qué depende, cómo meter la guirnalda en un burbuja, ideas para fiestas de noche, **seguridad de pilas de botón** (riesgo grave si un niño la traga, con fuente oficial), no dejarlos con niños pequeños sin supervisión. Rangos de precio fechados. |
| 24-ene | `fiesta-neon` | fiesta neón (4.400/mes) + decoración neón (1.200) | ideas-por-ocasion · `decoracion-con-globos` · cumpleaños | `curso-de-decoracion-con-globos` | Cómo brillan de verdad los globos bajo luz negra (UV-A): qué globos son fluorescentes y cuáles no (con fuente del fabricante), cuántas lámparas por metro cuadrado o qué potencia, montaje de arco o guirnalda neón con cantidades, cómo se ve en fotos, seguridad de la luz UV. Para adolescentes y adultos. |
| 30-ene | `decoracion-vaquera-con-globos` | decoración vaquera (5.200/mes, MX 4.400) | ideas-por-ocasion · `decoracion-con-globos` · cumpleaños | `curso-de-decoracion-con-globos` | Paleta (café, arena, rojo, mezclilla, cobre), guirnalda con cromados, fondo con pacas o madera, mesa, versión para hombre y para niño, versión sencilla con cantidades y costo. Nada de personajes de películas. |
| 15-ene | `arreglos-de-graduacion-con-globos` | arreglos de graduación con globos (2.300/mes, MX 1.900) | ideas-por-ocasion · `decoracion-con-globos` · grados | `curso-de-bouquets-de-globos` | Arreglos para regalar o para la mesa: bouquet con número del año, burbuja con birrete y confeti, arreglo de mesa con base, arreglo con flores de globo; cantidades, helio y cuánto dura, cómo transportarlo al salón, cómo cotizarlo. «Grados» en Colombia, «graduación» en el resto. |
| 28-ene | `decoracion-de-carros-con-globos` | carros decorados con globos (600/mes) | ideas-por-ocasion · `decoracion-con-globos` · — | `curso-de-decoracion-con-globos` | Bodas, graduaciones, desfiles, caravanas y sorpresas: cómo fijar globos sin dañar la pintura (ventosas, imanes, cinta de pintor, amarres al portaequipajes), qué no tapar (parabrisas, ventanas, luces, placas), velocidad baja y globos que revientan, cantidades para capó y espejos. Normas de tránsito solo con fuente oficial y dichas por país; si no hay, con cautela. Cola larga: corto y útil (1.300-1.700 palabras). |
| 31-ene | `decoracion-de-primavera-con-globos` | decoración de primavera (3.900/mes, MX 2.400) | ideas-por-ocasion · `decoracion-con-globos` · — | `curso-de-flores-con-globos` | Festival de primavera escolar (21 de marzo en México, con fuente) y fiestas de primavera: flores con globos, mariposas con globos largos, paleta pastel, salón de clases, puerta, cantidades por salón. |
| 2-feb | `decoracion-de-graduacion-preescolar` | decoración graduación preescolar (1.400/mes, MX 1.000) | ideas-por-ocasion · `decoracion-con-globos` · grados | `curso-de-decoracion-con-globos` | Escenario o fondo del kínder, arco con el año, birretes, mesa de diplomas, cantidades por tamaño de escenario y presupuesto por grupo; seguridad con niños pequeños (globos rotos y desinflados, menores de 8 años, CPSC); fechas de fin de ciclo por país con fuente. |

Además: `decoracion-dia-del-padre-con-globos` pasa del 29-ene al **4-feb** (ya escrito; no lo toques).

## Búsquedas secundarias con volumen (Google Ads Keyword Planner, promedio mensual, 12 países)

## globos-burbuja
  globo burbuja — 25360 (MX 18100, CO 1900, ES 320, AR 1300, CL 1000, PE 1300, US 720)
  globos burbuja decorados — 4360 (MX 3600, CO 480, ES 10, AR 70, CL 40, PE 70, US 50)
  globo burbuja graduacion — 3860 (MX 3600, CO 30, ES 10, AR 10, CL 110, PE 50, US 20)
  globo burbuja personalizado — 2230 (MX 1300, CO 90, ES 50, AR 170, CL 140, PE 260, US 110)
  centro de mesa con globo burbuja — 1770 (MX 1300, CO 50, ES 30, AR 320, CL 10, PE 10, US 40)
  arreglo con globo burbuja — 1220 (MX 880, CO 90, ES 10, AR 50, CL 40, PE 70, US 30)
  globo burbuja transparente — 980 (MX 210, CO 40, ES 170, AR 40, CL 210, PE 30, US 260)
  como inflar un globo burbuja — 960 (MX 480, CO 110, ES 10, AR 260, CL 40, PE 30, US 10)
  globo burbuja 24 pulgadas — 820 (MX 720, CO 20, ES 10, AR 20, CL 20, PE 10, US 10)
  globo burbuja precio — 770 (MX 480, CO 140, ES 10, AR 30, CL 10, PE 70, US 10)
  globo burbuja feliz cumpleaños — 680 (MX 480, CO 70, ES 10, AR 10, CL 10, PE 70, US 10)
  pintura para globo burbuja — 670 (MX 590, CO 10, ES 10, AR 10, CL 10, PE 10, US 20)
  letra para globo burbuja — 580 (MX 390, CO 50, ES 10, AR 20, CL 20, PE 50, US 20)
  globo burbuja 18 pulgadas — 510 (MX 390, CO 30, ES 10, AR 40, CL 10, PE 10, US 10)
  globo burbuja doble boquilla — 510 (MX 320, CO 70, ES 10, AR 20, CL 40, PE 20, US 20)
  globo burbuja rosa — 470 (MX 390, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  globo burbuja san valentin — 470 (MX 390, CO 10, ES 10, AR 10, CL 10, PE 20, US 10)
  globo burbuja con confeti — 460 (MX 320, CO 20, ES 10, AR 50, CL 10, PE 30, US 10)
  decoración con globos burbuja — 420 (MX 210, CO 110, ES 10, AR 20, CL 10, PE 40, US 10)
  globo burbuja cumpleaños — 400 (MX 320, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  globo burbuja 14 de febrero — 390 (MX 320, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globo burbuja con globos dentro — 370 (MX 260, CO 20, ES 10, AR 30, CL 10, PE 20, US 10)
## toppers-para-torta
## canon-de-confeti
  globos con confeti — 1050 (MX 480, CO 30, ES 50, AR 320, CL 40, PE 70, US 30)
  globo transparente con confeti — 870 (MX 480, CO 30, ES 20, AR 210, CL 50, PE 50, US 10)
  globo burbuja con confeti — 460 (MX 320, CO 20, ES 10, AR 50, CL 10, PE 30, US 10)
  confeti navidad — 280 (MX 170, CO 10, ES 40, AR 10, CL 10, PE 20, US 10)
  confeti para revelacion de genero — 250 (MX 50, CO 20, ES 20, AR 10, CL 20, PE 10, US 110)
  confeti año nuevo — 240 (MX 10, CO 10, ES 10, AR 10, CL 170, PE 10, US 10)
  globo con confeti dentro — 180 (MX 90, CO 10, ES 20, AR 20, CL 10, PE 10, US 10)
  como inflar un globo burbuja con confeti — 140 (MX 70, CO 10, ES 0, AR 20, CL 10, PE 10, US 10)
  globo con confeti dorado — 120 (MX 40, CO 10, ES 10, AR 20, CL 10, PE 10, US 10)
  globo burbuja con confeti dorado — 110 (MX 40, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globo cristal con confeti — 100 (MX 10, CO 10, ES 10, AR 30, CL 10, PE 10, US 10)
  globo transparente con confeti dorado — 100 (MX 30, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globos transparentes con confeti azul — 100 (MX 30, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globos con confeti como inflar — 90 (MX 10, CO 10, ES 10, AR 20, CL 10, PE 10, US 10)
  globo de latex con confeti — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  como inflar globos con confeti dentro — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  como llenar globos con confeti — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  como se inflan los globos con confeti — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  confeti metalico para globos — 80 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globo confeti plateado — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globo confeti rosa — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globos rellenos de confeti — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
## letrero-de-feliz-cumpleanos
  letras de cumpleaños globos — 120 (MX 50, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  como inflar letras de cumpleaños — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion con banderines para cumpleaños — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  letras inflables de feliz cumpleaños — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  feliz cumpleaños letras plateadas — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globos de feliz cumpleaños letras precio — 90 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 20, US 10)
  letras inflables para cumpleaños — 90 (MX 10, CO 10, ES 10, AR 20, CL 10, PE 10, US 10)
  como inflar las letras de feliz cumpleaños — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  como se infla las letras de cumpleaños — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  como decorar letras para cumpleaños — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  letras de feliz cumpleaños en dorado — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  precio de letras de feliz cumpleaños — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  como se inflan las letras de feliz cumpleaños — 70 (MX 10, CO 10, ES 0, AR 10, CL 10, PE 10, US 10)
  decoraciones para carteleras de cumpleaños — 70 (MX 10, CO 10, ES 10, AR 10, CL 0, PE 10, US 10)
  ideas para letreros de cumpleaños — 70 (MX 10, CO 10, ES 10, AR 0, CL 10, PE 10, US 10)
  letras metalicas feliz cumpleaños — 70 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 0)
  letras de feliz cumpleaños cursiva — 50 (MX 10, CO 10, ES 0, AR 10, CL 10, PE 0, US 0)
## globos-sempertex
  globos sempertex donde comprar — 230 (MX 90, CO 20, ES 30, AR 10, CL 10, PE 10, US 50)
  paquetes de globos sempertex — 170 (MX 20, CO 110, ES 0, AR 0, CL 10, PE 10, US 10)
  globos azules sempertex — 170 (MX 20, CO 90, ES 10, AR 10, CL 10, PE 10, US 10)
  sempertex globos precio — 170 (MX 90, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  inflador manual sempertex — 150 (MX 70, CO 40, ES 0, AR 0, CL 10, PE 10, US 10)
  globos neon sempertex — 130 (MX 30, CO 40, ES 10, AR 10, CL 10, PE 10, US 10)
  inflador sempertex — 120 (MX 10, CO 70, ES 0, AR 0, CL 10, PE 10, US 10)
  globos vino tinto sempertex — 120 (MX 10, CO 50, ES 10, AR 10, CL 10, PE 10, US 10)
  globos cromados sempertex — 110 (MX 10, CO 40, ES 10, AR 10, CL 10, PE 10, US 10)
  globo arena sempertex — 110 (MX 20, CO 30, ES 10, AR 10, CL 10, PE 10, US 10)
  globo verde sempertex — 110 (MX 20, CO 30, ES 10, AR 10, CL 10, PE 10, US 10)
  globos fashion sempertex — 100 (MX 10, CO 40, ES 10, AR 0, CL 10, PE 10, US 10)
  inflador de globos sempertex — 90 (MX 10, CO 40, ES 0, AR 0, CL 10, PE 10, US 10)
  globo azul naval sempertex — 90 (MX 10, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  globo color arena sempertex — 90 (MX 10, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  globo palo de rosa sempertex — 90 (MX 10, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  globo rojo sempertex — 90 (MX 10, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  globos biodegradables sempertex — 90 (MX 10, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  globos cristal sempertex — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globos reflex sempertex precio — 90 (MX 10, CO 30, ES 10, AR 10, CL 0, PE 10, US 10)
  paleta de colores de globos sempertex — 90 (MX 10, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  inflador de globos electrico sempertex — 80 (MX 10, CO 30, ES 0, AR 0, CL 10, PE 10, US 10)
## globos-led
  globo led — 1380 (MX 260, CO 40, ES 170, AR 320, CL 70, PE 480, US 30)
  luces led globo — 1180 (MX 170, CO 50, ES 140, AR 480, CL 70, PE 210, US 50)
  globos de luz — 560 (MX 210, CO 30, ES 140, AR 90, CL 20, PE 20, US 40)
  globo luz led — 540 (MX 320, CO 20, ES 50, AR 90, CL 20, PE 20, US 10)
  globo burbuja con luces led — 290 (MX 110, CO 20, ES 10, AR 50, CL 10, PE 70, US 10)
  globos transparentes con luz — 290 (MX 40, CO 10, ES 90, AR 110, CL 10, PE 10, US 10)
  globo burbuja con luz led — 280 (MX 170, CO 10, ES 10, AR 50, CL 10, PE 10, US 10)
  centro de mesa con globo led — 260 (MX 30, CO 10, ES 10, AR 170, CL 10, PE 10, US 10)
  globos led luminosos — 240 (MX 10, CO 20, ES 30, AR 140, CL 10, PE 10, US 10)
  numeros led para cumpleaños — 180 (MX 40, CO 20, ES 10, AR 50, CL 20, PE 20, US 10)
  globo burbuja con luz — 170 (MX 90, CO 10, ES 10, AR 20, CL 10, PE 10, US 10)
  globos con luz dentro — 130 (MX 30, CO 10, ES 30, AR 20, CL 10, PE 10, US 10)
  globo burbuja led — 120 (MX 20, CO 10, ES 10, AR 40, CL 10, PE 10, US 10)
  globos con luz led para fiestas — 120 (MX 50, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  mini luces led para globos — 120 (MX 50, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globos con luces led como se inflan — 110 (MX 10, CO 10, ES 20, AR 30, CL 10, PE 10, US 10)
  globo con rosa y luz led — 110 (MX 40, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globo transparente con luces led — 100 (MX 20, CO 10, ES 10, AR 20, CL 10, PE 10, US 10)
  globos con luces led por mayor — 90 (MX 10, CO 10, ES 10, AR 20, CL 10, PE 10, US 10)
  globo con rosa dentro y luz — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globo transparente con luz led — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globos blancos led — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
## fiesta-neon
  fiesta neon ideas — 400 (MX 320, CO 10, ES 20, AR 10, CL 10, PE 10, US 10)
  fiesta temática neon — 350 (MX 210, CO 30, ES 10, AR 30, CL 10, PE 40, US 10)
  decoracion globos neon — 160 (MX 70, CO 20, ES 10, AR 10, CL 10, PE 20, US 10)
  arco de globos neon — 130 (MX 50, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  como decorar una fiesta neon en casa — 130 (MX 30, CO 30, ES 10, AR 10, CL 10, PE 20, US 10)
  globos neon sempertex — 130 (MX 30, CO 40, ES 10, AR 10, CL 10, PE 10, US 10)
  globos neon precio — 100 (MX 30, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion neon para hombre — 100 (MX 10, CO 30, ES 10, AR 10, CL 10, PE 10, US 10)
  mujer fiesta neon decoracion — 100 (MX 20, CO 20, ES 10, AR 10, CL 10, PE 10, US 10)
  arco de globos color neon — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  bouquet de globos neon — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoraciones para fiestas neon — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  fiesta neon para hombre — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  arreglo de globos neon — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion con globos color neon — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  guirnalda de globos neon — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  como decorar una fiesta neon — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion fiesta neon para hombre — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion de cumpleaños neon para hombre — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion de cumpleaños neon para mujer — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion tematica neon — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  fiesta tematica color neon — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
## decoracion-vaquera-con-globos
  fiesta tematica vaquera — 2170 (MX 1900, CO 70, ES 40, AR 30, CL 10, PE 10, US 90)
  fiesta tematica vaquero — 2120 (MX 1900, CO 70, ES 10, AR 10, CL 10, PE 10, US 90)
  decoracion de fiesta vaquera para mujer — 1310 (MX 1000, CO 50, ES 10, AR 70, CL 20, PE 0, US 140)
  ideas para fiesta vaquera adultos — 1300 (MX 1000, CO 110, ES 0, AR 0, CL 0, PE 0, US 170)
  ideas para fiesta vaquera de mujer — 1180 (MX 880, CO 70, ES 20, AR 70, CL 10, PE 0, US 110)
  fiestas vaqueras para niñas — 1080 (MX 880, CO 70, ES 0, AR 0, CL 0, PE 0, US 110)
  decoracion fiesta vaquera hombre — 940 (MX 720, CO 70, ES 10, AR 0, CL 10, PE 0, US 110)
  decoracion vaquera sencilla — 800 (MX 720, CO 30, ES 0, AR 0, CL 0, PE 0, US 40)
  fiesta vaquera para hombre — 690 (MX 480, CO 40, ES 10, AR 0, CL 10, PE 0, US 140)
  decoracion tematica vaquera — 690 (MX 590, CO 20, ES 10, AR 10, CL 10, PE 10, US 30)
  fiesta temática de vaqueros para adultos — 580 (MX 390, CO 50, ES 10, AR 20, CL 10, PE 10, US 70)
  mesa de dulces tematica vaquera — 470 (MX 390, CO 10, ES 10, AR 10, CL 10, PE 10, US 20)
  decoracion vaquera con globos — 400 (MX 320, CO 10, ES 10, AR 10, CL 10, PE 10, US 20)
  decoracion de fiesta vaquera — 380 (MX 320, CO 10, ES 0, AR 0, CL 0, PE 0, US 40)
  decoracion vaquera para hombre con globos — 360 (MX 260, CO 10, ES 10, AR 10, CL 10, PE 10, US 40)
  decoracion de vaquera para niñas — 320 (MX 210, CO 30, ES 0, AR 0, CL 0, PE 0, US 70)
  ideas para fiestas infantiles vaqueras — 290 (MX 260, CO 10, ES 0, AR 0, CL 0, PE 0, US 10)
  arco de globos vaquero — 280 (MX 210, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  fiesta temática vaquera para adultos — 260 (MX 170, CO 20, ES 10, AR 10, CL 10, PE 10, US 20)
  decoracion bautizo vaquero — 230 (MX 170, CO 10, ES 10, AR 10, CL 0, PE 10, US 10)
  fiesta tematica vaquera para hombre — 220 (MX 140, CO 10, ES 10, AR 10, CL 10, PE 10, US 20)
  decoracion jessie la vaquerita — 210 (MX 140, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
## arreglos-de-graduacion-con-globos
  arreglos para graduacion — 12180 (MX 9900, CO 70, ES 20, AR 10, CL 260, PE 480, US 720)
  globos de graduación — 10600 (MX 9900, CO 210, ES 30, AR 10, CL 140, PE 90, US 170)
  globos de graduación personalizados — 2900 (MX 2400, CO 70, ES 10, AR 40, CL 170, PE 110, US 50)
  arreglos para graduacion con dulces — 2570 (MX 2400, CO 0, ES 10, AR 10, CL 30, PE 0, US 70)
  arreglos de graduación de globos — 2240 (MX 1900, CO 40, ES 10, AR 10, CL 30, PE 40, US 70)
  arreglo de graduacion para mujer — 2120 (MX 1600, CO 40, ES 10, AR 10, CL 40, PE 70, US 210)
  arreglos para graduación sencillos — 2020 (MX 1600, CO 50, ES 10, AR 10, CL 40, PE 30, US 140)
  decoracion de grados sencillas — 1850 (MX 110, CO 1600, ES 10, AR 20, CL 10, PE 20, US 10)
  decoración para grados — 1740 (MX 10, CO 1600, ES 10, AR 10, CL 10, PE 10, US 20)
  arreglo para graduación de primaria — 1690 (MX 1600, CO 10, ES 10, AR 10, CL 10, PE 20, US 20)
  arreglos para graduacion de secundaria — 1090 (MX 1000, CO 10, ES 10, AR 10, CL 10, PE 10, US 30)
  arreglos para graduación en casa — 860 (MX 590, CO 30, ES 10, AR 10, CL 10, PE 20, US 50)
  decoracion de globos de graduacion — 740 (MX 480, CO 50, ES 30, AR 10, CL 20, PE 50, US 50)
  decoracion para grados de preescolar — 700 (MX 480, CO 170, ES 10, AR 0, CL 10, PE 10, US 10)
  arreglos de graduación para mesa — 650 (MX 480, CO 10, ES 10, AR 10, CL 10, PE 10, US 90)
  arreglos de globos para graduación sencillos — 570 (MX 390, CO 50, ES 10, AR 10, CL 10, PE 30, US 30)
  arco de globos para graduación — 540 (MX 390, CO 10, ES 20, AR 10, CL 40, PE 20, US 30)
  decoración de grados para hombre — 470 (MX 10, CO 390, ES 10, AR 10, CL 10, PE 10, US 10)
  adorno de graduación con globos — 460 (MX 390, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  arreglos para graduación de hombre — 460 (MX 170, CO 10, ES 10, AR 0, CL 20, PE 50, US 110)
  arreglos para graduación de universidad — 430 (MX 320, CO 10, ES 10, AR 10, CL 10, PE 30, US 30)
  globos de helio de graduación — 390 (MX 320, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
## decoracion-de-carros-con-globos
  carros decorados de halloween — 540 (MX 390, CO 30, ES 0, AR 10, CL 40, PE 10, US 50)
  carros decorados con globos — 250 (MX 140, CO 20, ES 10, AR 10, CL 10, PE 40, US 10)
  decoracion de carros con globos — 230 (MX 110, CO 20, ES 10, AR 10, CL 10, PE 50, US 10)
  globo macarron — 160 (MX 90, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  carros adornados con globos — 100 (MX 30, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  inflador automatico de globos — 100 (MX 30, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  globo macarron payaso — 100 (MX 40, CO 10, ES 10, AR 10, CL 0, PE 10, US 10)
  globos de coches — 70 (MX 20, CO 10, ES 20, AR 10, CL 0, PE 0, US 10)
  arreglo de carro con globos — 70 (MX 20, CO 10, ES 10, AR 0, CL 0, PE 10, US 10)
  como decorar carros con globos — 70 (MX 10, CO 10, ES 10, AR 10, CL 0, PE 10, US 10)
  arco de globos para carro — 60 (MX 10, CO 10, ES 10, AR 0, CL 0, PE 10, US 10)
  globos metalicos de carros — 50 (MX 10, CO 0, ES 10, AR 10, CL 0, PE 10, US 10)
  decoracion de carros con globos para graduacion — 50 (MX 10, CO 0, ES 0, AR 10, CL 10, PE 10, US 10)
## decoracion-de-primavera-con-globos
  decoración de primavera con globos — 240 (MX 140, CO 10, ES 10, AR 20, CL 10, PE 30, US 10)
  fiesta tematica primaveral — 220 (MX 110, CO 10, ES 20, AR 30, CL 10, PE 20, US 10)
  arco de globos primavera — 200 (MX 110, CO 10, ES 10, AR 10, CL 10, PE 30, US 10)
  decoracion tematica primavera — 130 (MX 40, CO 10, ES 10, AR 20, CL 10, PE 20, US 10)
  decoracion primaveral con globos — 110 (MX 50, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoración de primavera para cumpleaños — 100 (MX 30, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoración fiesta primavera infantil — 70 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
## decoracion-de-graduacion-preescolar
  decoracion graduacion preescolar — 1320 (MX 1000, CO 170, ES 10, AR 0, CL 50, PE 40, US 10)
  decoracion para grados de preescolar — 700 (MX 480, CO 170, ES 10, AR 0, CL 10, PE 10, US 10)
  adorno de graduacion preescolar — 320 (MX 260, CO 10, ES 10, AR 0, CL 10, PE 10, US 10)
  arreglo para graduacion de preescolar — 320 (MX 260, CO 10, ES 10, AR 0, CL 10, PE 10, US 10)
  decoracion 14 de febrero preescolar — 270 (MX 210, CO 10, ES 10, AR 10, CL 0, PE 10, US 10)
  decoracion clausura preescolar — 240 (MX 170, CO 20, ES 10, AR 0, CL 10, PE 10, US 10)
  decoracion para graduacion de preescolar con telas — 160 (MX 110, CO 10, ES 0, AR 0, CL 10, PE 10, US 10)
  decoracion con globos para graduacion de preescolar — 110 (MX 40, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion con globos para grados de preescolar — 100 (MX 40, CO 10, ES 10, AR 0, CL 10, PE 10, US 10)
  tematicas de graduacion preescolar — 100 (MX 30, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion halloween preescolar — 90 (MX 20, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion de carnaval para preescolar — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  decoracion para san valentín preescolar — 80 (MX 20, CO 10, ES 10, AR 0, CL 10, PE 10, US 10)
  preescolar decoracion de puertas escolares bienvenidos — 80 (MX 10, CO 10, ES 10, AR 10, CL 10, PE 10, US 10)
  arreglos de globos para graduacion preescolar — 70 (MX 20, CO 0, ES 0, AR 10, CL 10, PE 10, US 10)
  decoracion para fiesta de graduacion de preescolar — 70 (MX 10, CO 10, ES 10, AR 0, CL 10, PE 10, US 10)
  decoracion para graduacion de preescolar en casa — 70 (MX 10, CO 10, ES 10, AR 0, CL 10, PE 10, US 10)
  decoracion de salon para graduacion de preescolar — 70 (MX 20, CO 10, ES 0, AR 0, CL 10, PE 10, US 10)
  escenario decoracion de graduacion de preescolar — 70 (MX 10, CO 10, ES 10, AR 0, CL 10, PE 10, US 10)


## Fechas y URL enlazables

Puedes enlazar en el cuerpo a todo lo que tenga fecha **anterior** a la de tu artículo. En `related` (JSON) solo lo marcado ✔ publicado.

| Sale (11:00 UTC) | URL | Título | Clúster |
|---|---|---|---|
| 2026-10-03 ✔ publicado | `/blog/arco-de-globos/` | Arco de globos: cómo hacerlo paso a paso, tipos y cuántos globos lleva | arcos-y-guirnaldas |
| 2026-10-03 ✔ publicado | `/blog/bouquet-de-globos/` | Bouquet de globos: qué es, tipos y cómo hacer uno sencillo en casa | arreglos-y-flores |
| 2026-10-03 ✔ publicado | `/blog/centros-de-mesa-con-globos/` | Centros de mesa con globos: ideas fáciles y cómo hacerlos paso a paso | arreglos-y-flores |
| 2026-10-03 ✔ publicado | `/blog/columnas-de-globos/` | Columnas de globos: tipos y cómo hacerlas con base o sin base | arcos-y-guirnaldas |
| 2026-10-03 ✔ publicado | `/blog/como-decorar-con-globos-en-la-pared/` | Cómo decorar con globos en la pared y el techo sin dañar la pintura | arcos-y-guirnaldas |
| 2026-10-03 ✔ publicado | `/blog/como-inflar-globos/` | Cómo inflar globos: con la boca, con inflador, con helio y los metálicos | tecnicas-y-materiales |
| 2026-10-03 ✔ publicado | `/blog/como-inflar-globos-largos/` | Cómo inflar un globo largo con inflador o con la boca, y hacer el nudo | globoflexia |
| 2026-10-03 ✔ publicado | `/blog/como-inflar-un-globo-burbuja/` | Cómo inflar un globo burbuja, meterle globos dentro y sellarlo para que no se desinfle | tecnicas-y-materiales |
| 2026-10-03 ✔ publicado | `/blog/cuanto-cobrar-por-decoracion-con-globos/` | Cuánto cobrar por una decoración con globos y cómo empezar tu negocio | negocio |
| 2026-10-03 ✔ publicado | `/blog/cuanto-dura-un-globo-con-helio/` | ¿Cuánto dura un globo con helio? Látex, metalizado y cómo hacer que dure más | tecnicas-y-materiales |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-cortinas-y-globos/` | Decoración con cortinas metalizadas y globos: fondos sencillos para fiestas | arcos-y-guirnaldas |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos/` | Decoración con globos: ideas, materiales y paso a paso para decorar en casa | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos-halloween/` | Decoración con globos de Halloween: calabazas, arañas y fantasmas paso a paso | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos-para-boda/` | Decoración con globos para boda: ideas sencillas para una boda civil en casa | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos-para-graduacion/` | Decoración con globos para graduación: arco, arreglos y globo burbuja personalizado | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos-para-hombre/` | Decoración con globos para hombre: ideas de cumpleaños sobrias y sencillas | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos-para-mujer/` | Decoración con globos para mujer: ideas de cumpleaños sencillas para la casa | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos-para-primera-comunion/` | Decoración con globos para primera comunión: pared, arco y centros de mesa sencillos | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos-rosa-y-dorado/` | Decoración con globos rosa y dorado y otras combinaciones de color que funcionan | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-con-globos-virgen-de-guadalupe/` | Decoración con globos para la Virgen de Guadalupe: arco, rosas y colores | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-navidena-con-globos/` | Decoración navideña con globos: ideas para la mesa, el árbol y la posada | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/decoracion-para-ano-nuevo-con-globos/` | Decoración para Año Nuevo con globos: dorado, negro y números para el 31 | ideas-por-ocasion |
| 2026-10-03 ✔ publicado | `/blog/figuras-con-globos/` | Figuras con globos largos fáciles: espada, mariposa, corazón y más, paso a paso | globoflexia |
| 2026-10-03 ✔ publicado | `/blog/flores-con-globos/` | Cómo hacer flores con globos: de 4 y 5 pétalos, con globo largo y en distorsión | arreglos-y-flores |
| 2026-10-03 ✔ publicado | `/blog/globoflexia/` | Globoflexia: qué es, qué globos se usan y cómo empezar desde cero | globoflexia |
| 2026-10-03 ✔ publicado | `/blog/globos-burbuja-decorados/` | Globos burbuja decorados: técnicas, materiales e ideas para personalizarlos | tecnicas-y-materiales |
| 2026-10-03 ✔ publicado | `/blog/globos-con-confeti/` | Globos con confeti: cómo inflarlos y hacer que se pegue | tecnicas-y-materiales |
| 2026-10-03 ✔ publicado | `/blog/guirnalda-de-globos/` | Guirnalda de globos: qué es, cómo hacerla orgánica y qué globos usar | arcos-y-guirnaldas |
| 2026-10-03 ✔ publicado | `/blog/perrito-con-globo/` | Cómo hacer un perrito con un globo largo, paso a paso | globoflexia |
| 2026-10-03 ✔ publicado | `/blog/tipos-y-tamanos-de-globos/` | Tipos y tamaños de globos: nombres, medidas y cuál usar en cada decoración | tecnicas-y-materiales |
| 2026-11-11 ✔ publicado | `/blog/decoracion-con-globos-para-bautizo/` | Decoración con globos para bautizo: guirnalda, arco perlado y mesas | ideas-por-ocasion |
| 2026-11-11 ✔ publicado | `/blog/decoracion-revelacion-de-genero-con-globos/` | Decoración de revelación de género con globos: ideas y paso a paso | ideas-por-ocasion |
| 2026-11-19 ✔ publicado | `/blog/decoracion-de-dinosaurios-con-globos/` | Decoración de dinosaurios con globos: guirnalda, huevos y figuras | ideas-por-ocasion |
| 2026-12-03 | `/blog/decoracion-de-san-valentin-con-globos/` | Decoración de San Valentín con globos: bouquets, corazones y sorpresas | ideas-por-ocasion |
| 2026-12-03 ✔ publicado | `/blog/decoracion-navidena-para-puertas-con-globos/` | Decoración navideña para puertas con globos: marco, corona y cantidades | ideas-por-ocasion |
| 2026-12-03 ✔ publicado | `/blog/tanque-de-helio-para-globos/` | Tanque de helio para globos: cuántos infla cada tamaño y cómo usarlo | tecnicas-y-materiales |
| 2026-12-06 | `/blog/globos-metalicos/` | Globos metálicos: tipos, medidas, cómo se sellan y cómo reutilizarlos | tecnicas-y-materiales |
| 2026-12-07 | `/blog/decoracion-de-cumpleanos/` | Decoración de cumpleaños con globos: ideas por edad, espacio y presupuesto | ideas-por-ocasion |
| 2026-12-08 | `/blog/inflador-de-globos/` | Inflador de globos: manual, eléctrico o de doble boquilla, cuál conviene | tecnicas-y-materiales |
| 2026-12-09 | `/blog/decoracion-de-reyes-magos-con-globos/` | Decoración de Reyes Magos con globos: mesa del roscón, estrella y coronas | ideas-por-ocasion |
| 2026-12-10 | `/blog/centros-de-mesa-para-bautizo/` | Centros de mesa para bautizo: 3 modelos con globos, flores y velas LED | arreglos-y-flores |
| 2026-12-11 | `/blog/centros-de-mesa-para-boda/` | Centros de mesa para boda: altos y bajos con globos, flores y velas | arreglos-y-flores |
| 2026-12-12 | `/blog/mesa-de-dulces-con-globos/` | Mesa de dulces sencilla con globos: medidas, cantidades y montaje | ideas-por-ocasion |
| 2026-12-13 | `/blog/globos-burbuja/` | (fase 2, nuevo) |  |
| 2026-12-14 | `/blog/decoracion-de-xv-anos-con-globos/` | Decoración de XV años con globos: fondo, arco, silla y cantidades por salón | ideas-por-ocasion |
| 2026-12-15 | `/blog/tematicas-para-fiestas-con-globos/` | Temáticas para fiestas con globos: 17 ideas sin personajes con cantidades | ideas-por-ocasion |
| 2026-12-16 | `/blog/decoracion-de-bodas-de-oro-con-globos/` | Decoración de bodas de oro con globos: número 50, mesa y fotos de la pareja | ideas-por-ocasion |
| 2026-12-17 | `/blog/decoracion-con-globos-para-baby-shower/` | Decoración con globos para baby shower: fondo, cubos y centros de mesa | ideas-por-ocasion |
| 2026-12-18 | `/blog/globos-personalizados/` | Globos personalizados: cómo ponerles nombre y frases en vinil o rotulador | tecnicas-y-materiales |
| 2026-12-19 | `/blog/estructura-para-arco-de-globos/` | Estructura para arco de globos: tipos, medidas y cómo armar una de PVC | arcos-y-guirnaldas |
| 2026-12-20 | `/blog/toppers-para-torta/` | (fase 2, nuevo) |  |
| 2026-12-21 | `/blog/decoracion-de-unicornio-con-globos/` | Decoración de unicornio con globos: guirnalda pastel, cuerno y burbuja | ideas-por-ocasion |
| 2026-12-22 | `/blog/decoracion-despedida-de-soltera-con-globos/` | Decoración de despedida de soltera con globos: fondo, letras y mesa | ideas-por-ocasion |
| 2026-12-23 | `/blog/decoracion-de-aniversario-con-globos/` | Decoración de aniversario con globos: sorpresa en casa con unos 80 globos | ideas-por-ocasion |
| 2026-12-26 | `/blog/decoracion-para-pedida-de-mano-con-globos/` | Decoración para pedida de mano con globos: corazón, camino y helio | ideas-por-ocasion |
| 2026-12-27 | `/blog/canon-de-confeti/` | (fase 2, nuevo) |  |
| 2026-12-28 | `/blog/caja-sorpresa-con-globos/` | Caja sorpresa con globos: medidas, cuántos globos caben y cómo atarlos | arreglos-y-flores |
| 2026-12-29 | `/blog/decoracion-de-cumpleanos-en-la-oficina/` | Decoración de cumpleaños en la oficina con globos: 20, 40 u 80 globos | ideas-por-ocasion |
| 2026-12-30 | `/blog/espada-de-globo/` | Espada de globo paso a paso: empuñadura, guarda y hoja con un globo 260 | globoflexia |
| 2027-01-02 | `/blog/decoracion-de-san-valentin-para-negocios/` | Decoración de San Valentín para negocios: entrada, vitrina y salones | ideas-por-ocasion |
| 2027-01-03 | `/blog/letrero-de-feliz-cumpleanos/` | (fase 2, nuevo) |  |
| 2027-01-05 | `/blog/decoracion-de-carnaval-con-globos/` | Decoración de carnaval con globos: guirnalda, antifaz y colores para 2027 | ideas-por-ocasion |
| 2027-01-06 | `/blog/globos-sempertex/` | (fase 2, nuevo) |  |
| 2027-01-07 | `/blog/fiesta-de-los-80-con-globos/` | Fiesta temática de los 80 con globos: neón, luz negra y cromados | ideas-por-ocasion |
| 2027-01-08 | `/blog/globos-led/` | (fase 2, nuevo) |  |
| 2027-01-09 | `/blog/decoracion-dia-de-la-mujer-con-globos/` | Decoración para el Día de la Mujer con globos: oficina, colegio y flores | ideas-por-ocasion |
| 2027-01-10 | `/blog/fiesta-neon/` | (fase 2, nuevo) |  |
| 2027-01-12 | `/blog/decoracion-de-bienvenida-con-globos/` | Decoración de bienvenida con globos: casa, bebé, aeropuerto y oficina | ideas-por-ocasion |
| 2027-01-13 | `/blog/decoracion-vaquera-con-globos/` | (fase 2, nuevo) |  |
| 2027-01-14 | `/blog/decoracion-de-safari-con-globos/` | Decoración de safari con globos: guirnalda con hojas, palmeras y animales | ideas-por-ocasion |
| 2027-01-15 | `/blog/arreglos-de-graduacion-con-globos/` | (fase 2, nuevo) |  |
| 2027-01-16 | `/blog/decoracion-de-confirmacion-con-globos/` | Decoración de confirmación con globos: paloma, llamas, fondo y centros | ideas-por-ocasion |
| 2027-01-19 | `/blog/decoracion-de-pascua-con-globos/` | Decoración de Pascua con globos: conejo, huevos y mesa pastel para 2027 | ideas-por-ocasion |
| 2027-01-22 | `/blog/decoracion-de-inauguracion-con-globos/` | Decoración de inauguración con globos: entrada, vitrina y colores de marca | negocio |
| 2027-01-26 | `/blog/decoracion-dia-de-la-madre-con-globos/` | Decoración para el Día de la Madre con globos: escenario, arco y flores | ideas-por-ocasion |
| 2027-01-28 | `/blog/decoracion-de-carros-con-globos/` | (fase 2, nuevo) |  |
| 2027-01-31 | `/blog/decoracion-de-primavera-con-globos/` | (fase 2, nuevo) |  |
| 2027-02-02 | `/blog/decoracion-de-graduacion-preescolar/` | (fase 2, nuevo) |  |
| 2027-02-04 | `/blog/decoracion-dia-del-padre-con-globos/` | Decoración para el Día del Padre con globos: corbata, columnas y mesa | ideas-por-ocasion |
