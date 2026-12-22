export type Practice = {
  title: string;
  paragraphs: string[];
  guide: string;
  link: string;
  photo?: { src: string; alt: string; width: number; height: number };
};

const notes = new Map<string, Practice>([
  ["calibrador-de-globos", {
    title: "Prueba tu plantilla en una columna",
    paragraphs: [
      "Infla ocho globos del mismo color y pásalos por el mismo orificio sin apretarlos. Arma dos grupos de cuatro y apílalos. Si un lado sobresale, revisa ese globo antes de seguir con la espiral.",
    ],
    guide: "columnas-de-globos",
    link: "Cómo alinear los pisos de una columna",
    photo: { src: "/_emdash/api/media/file/3HQMBMZPRVMWVVWDY5KPHKRPEC.jpg", alt: "Dos columnas de globos en espiral blanco y azul marino junto a la puerta de un salón, con una persona en una escalera ajustando el remate", width: 2400, height: 1350 },
  }],
  ["decoracion-con-globos-para-hombre", {
    title: "Cómo elegir el acabado del dorado",
    paragraphs: [
      "Pon una muestra mate y una metálica junto al azul oscuro. Haz una foto con el flash que usarán en la fiesta. Si el reflejo tapa el número del cumpleaños, cambia el ángulo del metalizado.",
    ],
    guide: "globos-metalicos",
    link: "Compara las formas y acabados de los globos metálicos",
  }],
  ["mesa-de-dulces-con-globos", {
    title: "Deja sitio para servir",
    paragraphs: [
      "Coloca primero la bandeja más grande y ensaya sacar un dulce del fondo. Si la manga roza los globos, mueve el adorno a un costado o reduce su base.",
    ],
    guide: "centros-de-mesa-con-globos",
    link: "Ideas de centros de mesa con base pequeña",
  }],
  ["centros-de-mesa-para-boda", {
    title: "Una flor por puesto o por mesa",
    paragraphs: [
      "Ensaya el camino de mesa con una sola flor entre dos platos. Antes de repetir el diseño, comprueba desde la silla de enfrente que se ven las caras y que hay espacio para las copas.",
    ],
    guide: "flores-con-globos",
    link: "Cómo formar pétalos y fijar el centro",
  }],
  ["decoracion-para-ano-nuevo-con-globos", {
    title: "Presupuesto para la noche del 31",
    paragraphs: [
      "Pide por escrito la hora a la que se puede retirar el fondo. Si hay que volver el 1 de enero, calcula ese segundo trayecto y las horas de trabajo antes de ofrecer un precio.",
    ],
    guide: "cuanto-cobrar-por-decoracion-con-globos",
    link: "Cómo separar montaje, traslados y desmontaje",
  }],
  ["centros-de-mesa-para-bautizo", {
    title: "Una paleta para todo el salón",
    paragraphs: [
      "Lleva una muestra del color de los centros hasta el fondo para fotos. La luz de una ventana y la de la mesa pueden hacer que el mismo blanco se vea distinto.",
    ],
    guide: "decoracion-con-globos-para-bautizo",
    link: "Cómo coordinar la mesa y el fondo del bautizo",
  }],
  ["decoracion-de-reyes-magos-con-globos", {
    title: "Haz una prueba con la rosca",
    paragraphs: [
      "Marca sobre el mantel el espacio que ocupará la bandeja. Deja un extremo libre para cortar y repartir sin mover la decoración ni pasar el cuchillo cerca de los globos.",
    ],
    guide: "mesa-de-dulces-con-globos",
    link: "Distribución de una mesa de dulces",
  }],
  ["arco-de-globos", {
    title: "Antes de repetir el primer racimo",
    paragraphs: [
      "Mide cuatro globos por el centro. Si quieres un arco clásico parejo, corrige el que sobresale antes de atarlos. Para uno orgánico, separa las medidas en bolsas distintas y anota cuántos usas de cada una.",
    ],
    guide: "calibrador-de-globos",
    link: "Haz un calibrador con las medidas del arco",
    photo: { src: "/_emdash/api/media/file/01M9N7W0Q3JWG97YFZVMBJ95QY.webp", alt: "Plantilla con tres diámetros de 5, 8 y 10 pulgadas y sus equivalencias en centímetros", width: 1600, height: 900 },
  }],
  ["inflador-de-globos", {
    title: "¿Las dos boquillas dan el mismo resultado?",
    paragraphs: [
      "Infla un globo por boquilla durante un intervalo breve y compara sus diámetros. Usa el calibrador para igualarlos antes de montar parejas. El tiempo de inflado por sí solo puede engañar.",
    ],
    guide: "tipos-y-tamanos-de-globos",
    link: "Consulta las medidas en pulgadas y centímetros",
    photo: { src: "/_emdash/api/media/file/7Z79T3DKH8XASXAVER7SV4M986.jpg", alt: "Globos de látex de cinco tamaños alineados de menor a mayor junto a un calibrador de cartón y una cinta métrica sobre una mesa de madera", width: 2400, height: 1350 },
  }],
  ["decoracion-de-cumpleanos", {
    title: "Reserva el encuadre para la foto",
    paragraphs: [
      "Coloca el pastel en su base y haz una foto desde la altura de quien cumple años. Reubica los racimos que escondan la cara o el número al mirar de frente.",
    ],
    guide: "mesa-de-dulces-con-globos",
    link: "Cómo distribuir el pastel y los dulces",
  }],
  ["globos-metalicos", {
    title: "Que la estrella se vea de frente",
    paragraphs: [
      "Pon el arreglo en el lugar de entrega y mira la estrella desde la puerta. Ajusta el largo de cada cinta antes del moño final para que las puntas no queden tapadas.",
    ],
    guide: "bouquet-de-globos",
    link: "Cómo escalonar un bouquet de globos",
    photo: { src: "/_emdash/api/media/file/10QHBN23V1D5JRS8G5SFATD6KM.jpg", alt: "Manos atando un moño lila en la pesa de un bouquet de globos lila, blanco y plateado, junto a una caja de regalo y una tarjeta en blanco", width: 2400, height: 1350 },
  }],
  ["decoracion-con-globos-para-graduacion", {
    title: "Prueba la foto con birrete",
    paragraphs: [
      "Pide a alguien que se ponga el birrete frente al fondo. Deja libre el espacio sobre su cabeza y desplaza el año de graduación hacia un lado si queda oculto.",
    ],
    guide: "como-decorar-con-globos-en-la-pared",
    link: "Cómo distribuir los racimos en la pared",
  }],
  ["decoracion-de-san-valentin-con-globos", {
    title: "Ensaya la entrega del regalo",
    paragraphs: [
      "Abre la caja con el arreglo en su posición final. Si las cintas se enredan en la tapa, lleva la pesa a una esquina y vuelve a comprobar que se lee la tarjeta.",
    ],
    guide: "bouquet-de-globos",
    link: "Cómo combinar un bouquet y una caja de regalo",
  }],
  ["tanque-de-helio-para-globos", {
    title: "Calcula cuándo empezar a inflar",
    paragraphs: [
      "Anota la hora de entrega y la hora de la foto principal. Prueba un globo del mismo lote con la cinta elegida para saber si seguirá flotando durante ese intervalo.",
    ],
    guide: "cuanto-dura-un-globo-con-helio",
    link: "Qué cambia la duración de un globo con helio",
  }],
  ["decoracion-navidena-para-puertas-con-globos", {
    title: "Cuando la puerta abre hacia el adorno",
    paragraphs: [
      "Marca en el suelo hasta dónde llega la hoja al abrir. Si invade el espacio del arco, considera dos columnas por fuera del recorrido, dejando el paso completamente libre.",
    ],
    guide: "columnas-de-globos",
    link: "Cómo preparar dos columnas del mismo alto",
  }],
  ["decoracion-de-dinosaurios-con-globos", {
    title: "El dinosaurio no cabe en el hueco",
    paragraphs: [
      "Traza la silueta del globo ya inflado sobre papel antes de cerrar la guirnalda. La cola y la cabeza pueden ocupar más espacio que el cuerpo.",
    ],
    guide: "globos-metalicos",
    link: "Cómo medir figuras metalizadas",
  }],
  ["decoracion-revelacion-de-genero-con-globos", {
    title: "Comprueba el efecto del confeti",
    paragraphs: [
      "Ensaya con una muestra aparte del mismo material y toma una foto a contraluz. Si el color se distingue desde fuera, cambia la envoltura antes del evento.",
    ],
    guide: "globos-con-confeti",
    link: "Cómo repartir confeti dentro de un globo",
  }],
  ["decoracion-con-globos-para-bautizo", {
    title: "Cómo repetir la decoración en cada mesa",
    paragraphs: [
      "Elige uno de los tonos del fondo y úsalo en un detalle pequeño de cada mesa. Monta primero un centro completo para contar piezas y calcular el material de todos.",
    ],
    guide: "centros-de-mesa-para-bautizo",
    link: "Centros de mesa para bautizo paso a paso",
  }],
  ["como-inflar-globos", {
    title: "Qué inflador te ahorra trabajo",
    paragraphs: [
      "Cronometra diez globos con la bomba manual, incluyendo el tiempo de medir y anudar. Si el cuello de botella es el nudo, un motor más rápido apenas cambiará el tiempo total.",
    ],
    guide: "inflador-de-globos",
    link: "Compara infladores manuales y eléctricos",
    photo: { src: "/_emdash/api/media/file/01M8XRQWTRKPADPEHVAW9PVEG2.webp", alt: "Inflador eléctrico de dos boquillas con su pedal sobre una mesa de taller, junto a una caja de globos de látex terracota, crema y verde oliva inflados y un calibrador de cartón", width: 1920, height: 1080 },
  }],
  ["como-inflar-un-globo-burbuja", {
    title: "¿El relleno sigue centrado al levantarlo?",
    paragraphs: [
      "Antes de entregar la burbuja, colócala en su posición de transporte. Levántala por la base, vuelve a apoyarla y mira hacia dónde cae la cinta. Ajusta el amarre si el diseño gira y oculta el mensaje.",
    ],
    guide: "bouquet-de-globos",
    link: "Cómo fijar las cintas a la pesa de un bouquet",
    photo: { src: "/_emdash/api/media/file/10QHBN23V1D5JRS8G5SFATD6KM.jpg", alt: "Manos atando un moño lila en la pesa de un bouquet de globos lila, blanco y plateado, junto a una caja de regalo y una tarjeta en blanco", width: 2400, height: 1350 },
  }],
  ["globoflexia", {
    title: "La cola que necesita cada figura",
    paragraphs: [
      "Haz dos figuras iguales con globos del mismo lote y deja una punta libre distinta en cada uno. Compara qué tan fácil fue hacer el último giro y anota la medida que funcionó.",
    ],
    guide: "como-inflar-globos-largos",
    link: "Cómo inflar un globo largo para doblarlo",
    photo: { src: "/_emdash/api/media/file/515N6F7KRZ0KXW1K2R2KEZW5FQ.jpg", alt: "Manos que inflan un globo largo naranja con un inflador manual y dejan la punta sin inflar, sobre una mesa con globos 260 de colores", width: 2400, height: 1350 },
  }],
  ["figuras-con-globos", {
    title: "Practica simetría con dos orejas",
    paragraphs: [
      "Antes de cerrar un giro, dobla las dos burbujas una junto a otra. Iguala su longitud y comprueba si quedan a la misma altura después de soltar las manos.",
    ],
    guide: "perrito-con-globo",
    link: "Practica las orejas del perrito",
  }],
  ["globos-con-confeti", {
    title: "¿Confeti suelto o globitos dentro?",
    paragraphs: [
      "Si quieres que el relleno se vea en el centro de una pieza transparente sin depender de que se adhiera a las paredes, prueba una burbuja con globos pequeños. Comprueba primero que entren por la boca del modelo elegido.",
    ],
    guide: "como-inflar-un-globo-burbuja",
    link: "Cómo colocar el relleno en una burbuja",
    photo: { src: "/_emdash/api/media/file/0C6DKXRD7A1WGEVJEPHKRZ3AT1.jpg", alt: "Manos metiendo globos pequeños rosados dentro de un globo burbuja transparente junto a un inflador eléctrico, con confeti sobre la mesa", width: 2400, height: 1350 },
  }],
  ["perrito-con-globo", {
    title: "Del perrito a otra figura",
    paragraphs: [
      "Anota cuántos dedos mide cada tramo antes de girarlo. Prueba a alargar solo el cuello y compara el resultado con el original. Así sabrás qué proporción cambia la silueta.",
    ],
    guide: "figuras-con-globos",
    link: "Otras figuras para practicar las torsiones",
  }],
  ["flores-con-globos", {
    title: "De la flor al centro de mesa",
    paragraphs: [
      "Presenta una flor sobre el recipiente vacío. Si la corola se inclina, acorta el tallo y revisa el equilibrio de la base antes de preparar el resto del pedido.",
    ],
    guide: "centros-de-mesa-con-globos",
    link: "Cómo repartir el peso en un centro de mesa",
  }],
  ["columnas-de-globos", {
    title: "Corrige la espiral que se desvía",
    paragraphs: [
      "Alinea el primer piso con una marca de cinta en la base. Si el dibujo empieza a torcerse, compara el diámetro de los cuatro globos del último piso antes de girar todo el conjunto.",
    ],
    guide: "calibrador-de-globos",
    link: "Cómo comprobar el diámetro con una plantilla",
    photo: { src: "/_emdash/api/media/file/01M9N7W0Q3JWG97YFZVMBJ95QY.webp", alt: "Plantilla con tres diámetros de 5, 8 y 10 pulgadas y sus equivalencias en centímetros", width: 1600, height: 900 },
  }],
  ["cuanto-dura-un-globo-con-helio", {
    title: "Una prueba con el adorno puesto",
    paragraphs: [
      "Compara dos globos del mismo modelo, uno con cinta sencilla y otro con el adorno final. Registra cuándo deja de elevarse cada uno para decidir si conviene aligerar la decoración.",
    ],
    guide: "globos-metalicos",
    link: "Qué formas de foil elegir para el arreglo",
  }],
  ["bouquet-de-globos", {
    title: "Cuándo añadir una burbuja al bouquet",
    paragraphs: [
      "Coloca la pieza transparente delante del grupo y luego a un lado. Fotografía ambas posiciones con el fondo de entrega. Elige aquella en que se lea la dedicatoria completa y se vea el relleno.",
    ],
    guide: "globos-burbuja-decorados",
    link: "Ideas de burbujas decoradas con flecos",
    photo: { src: "/_emdash/api/media/file/72R638FREXNXHW4W9F29PNY9QX.jpg", alt: "Manos arman la cola de tassels pastel junto a un globo burbuja con confeti dorado; al fondo, una burbuja con efecto mármol", width: 2400, height: 1350 },
  }],
  ["decoracion-con-globos-para-boda", {
    title: "Del arco de boda a la mesa",
    paragraphs: [
      "Usa una muestra de la guirnalda para elegir el color del camino de mesa. Comprueba el resultado bajo la iluminación de la cena antes de encargar todas las piezas.",
    ],
    guide: "centros-de-mesa-para-boda",
    link: "Centros bajos para mesas de boda",
  }],
  ["decoracion-navidena-con-globos", {
    title: "Adapta la guirnalda a la entrada",
    paragraphs: [
      "Mide el marco con la puerta abierta y marca la posición de las bisagras. Reserva los racimos más voluminosos para el lado fijo que queda fuera del recorrido de la hoja.",
    ],
    guide: "decoracion-navidena-para-puertas-con-globos",
    link: "Cómo decorar el marco de una puerta",
  }],
  ["decoracion-con-globos-virgen-de-guadalupe", {
    title: "Enmarca sin cubrir la imagen",
    paragraphs: [
      "Presenta primero dos flores a distinta altura en los extremos del fondo. Da varios pasos hacia atrás para comprobar que el centro se ve despejado desde la entrada.",
    ],
    guide: "flores-con-globos",
    link: "Cómo armar una flor con globos",
  }],
  ["decoracion-con-globos-para-primera-comunion", {
    title: "Deja un lugar para los recuerdos",
    paragraphs: [
      "Reproduce el tamaño de la caja más grande con una hoja doblada. Comprueba que se pueda retirar sin rozar la guirnalda y cuenta cuántas caben en una fila.",
    ],
    guide: "mesa-de-dulces-con-globos",
    link: "Cómo organizar la mesa de dulces",
  }],
  ["como-decorar-con-globos-en-la-pared", {
    title: "Si el salón no permite adhesivos",
    paragraphs: [
      "Pregunta si el lugar ofrece un soporte independiente para el fondo. Mide el ancho entre postes antes de comprar la cortina y deja espacio para las bases fuera del paso.",
    ],
    guide: "decoracion-con-cortinas-y-globos",
    link: "Cómo combinar cortinas y globos",
  }],
  ["decoracion-con-globos", {
    title: "Convierte una foto de referencia en un pedido",
    paragraphs: [
      "Separa en tu lista lo que se consume, lo que recuperas al finalizar y el tiempo de instalación. Confirma con el cliente si quiere también el fondo y los pedestales que se ven en la foto.",
    ],
    guide: "cuanto-cobrar-por-decoracion-con-globos",
    link: "Cómo calcular el precio de la decoración",
  }],
  ["tipos-y-tamanos-de-globos", {
    title: "Cómo elegir las medidas de globos según el espacio",
    paragraphs: [
      "Para una guirnalda sobre una mesa de 60 cm de fondo, un globo redondo de 12 pulgadas ocupa unos 30,5 cm de diámetro. Uno de 9 pulgadas ocupa unos 22,9 cm. Prueba el volumen de un racimo completo con la bandeja en su sitio antes de comprar la bolsa grande.",
      "El número del paquete indica una medida nominal. Para que varios globos queden del mismo tamaño, mide la parte más ancha de cada uno sin comprimirlo. En guirnaldas de globos, reserva los tamaños grandes para los extremos donde haya espacio libre. En globos de foil con forma, comprueba el ancho y el alto una vez inflados.",
    ],
    guide: "calibrador-de-globos",
    link: "Cómo hacer una plantilla de calibración",
    photo: { src: "/_emdash/api/media/file/01M9N7W0Q3JWG97YFZVMBJ95QY.webp", alt: "Plantilla con tres diámetros de 5, 8 y 10 pulgadas y sus equivalencias en centímetros", width: 1600, height: 900 },
  }],
  ["decoracion-con-globos-halloween", {
    title: "Comprueba la silueta en la oscuridad",
    paragraphs: [
      "Enciende solo las luces que habrá en la fiesta y mira el fondo desde la entrada. Si las figuras negras se pierden, pon un racimo claro detrás antes de fijarlas.",
    ],
    guide: "como-decorar-con-globos-en-la-pared",
    link: "Cómo distribuir las figuras en la pared",
  }],
  ["decoracion-con-globos-para-mujer", {
    title: "Una sorpresa que se pueda mover",
    paragraphs: [
      "Mide la puerta más estrecha del recorrido y presenta el conjunto con la tarjeta puesta. Si no pasa de frente, lleva la pieza superior por separado y termina el montaje en destino.",
    ],
    guide: "bouquet-de-globos",
    link: "Cómo montar un bouquet de regalo",
  }],
  ["decoracion-con-globos-rosa-y-dorado", {
    title: "Un dorado que no tape el rosa",
    paragraphs: [
      "Prueba primero una pieza dorada pequeña junto al rosa más claro. Toma la foto desde el puesto de los invitados para ver si el brillo domina el conjunto.",
    ],
    guide: "globos-metalicos",
    link: "Cómo combinar globos metalizados",
  }],
  ["centros-de-mesa-con-globos", {
    title: "Un centro que se vea desde todos los puestos",
    paragraphs: [
      "Gira el recipiente un cuarto de vuelta y toma una foto desde cada lado. Rellena solo los huecos visibles y prueba una flor pequeña como remate antes de repetir el modelo.",
    ],
    guide: "flores-con-globos",
    link: "Cómo montar la flor pétalo por pétalo",
    photo: { src: "/_emdash/api/media/file/4MBBFDAVNP7JDM1VXTZ2PDWMD9.jpg", alt: "Una decoradora pone el centro amarillo a una flor de cuatro pétalos con globos rosa pálido; al fondo, flores de globos en la pared", width: 2400, height: 1350 },
  }],
  ["decoracion-con-cortinas-y-globos", {
    title: "Dónde termina el fondo",
    paragraphs: [
      "Marca con dos sillas los extremos que recoge la cámara. Si quedan visibles los soportes de la cortina, ensaya una columna lateral sin reducir el espacio para las fotos.",
    ],
    guide: "columnas-de-globos",
    link: "Cómo hacer columnas para enmarcar el fondo",
  }],
  ["guirnalda-de-globos", {
    title: "Un metro de prueba antes de comprar",
    paragraphs: [
      "Monta un tramo corto siguiendo la curva prevista. Cuenta las piezas por diámetro y color, mide el tramo terminado y calcula por separado los racimos que formarán las esquinas.",
    ],
    guide: "tipos-y-tamanos-de-globos",
    link: "Tabla de medidas para elegir los globos",
    photo: { src: "/_emdash/api/media/file/7Z79T3DKH8XASXAVER7SV4M986.jpg", alt: "Globos de látex de cinco tamaños alineados de menor a mayor junto a un calibrador de cartón y una cinta métrica sobre una mesa de madera", width: 2400, height: 1350 },
  }],
  ["cuanto-cobrar-por-decoracion-con-globos", {
    title: "Cómo cobrar una decoración con margen sobre la venta",
    paragraphs: [
      "Supón que te piden dos columnas para una fiesta en CDMX. Entre material, horas de trabajo, transporte y retiro sumas 800 MXN. Si buscas un margen del 20 % sobre la venta, divide 800 entre 0,80. El precio sería de 1.000 MXN antes de impuestos y quedarían 200 MXN sobre esos costos.",
      "Sumar un 20 % al costo daría 960 MXN. Quedarían 160 MXN, un 16,7 % del precio de venta. Es un ejemplo de cálculo, no una tarifa local. En la cotización de decoración con globos, especifica dirección, horario, condiciones de acceso, retiro de bases y qué cambios requieren un nuevo presupuesto.",
    ],
    guide: "columnas-de-globos",
    link: "Cómo calcular el material de las dos columnas",
    photo: { src: "/_emdash/api/media/file/3HQMBMZPRVMWVVWDY5KPHKRPEC.jpg", alt: "Dos columnas de globos en espiral blanco y azul marino junto a la puerta de un salón, con una persona en una escalera ajustando el remate", width: 2400, height: 1350 },
  }],
  ["globos-burbuja-decorados", {
    title: "¿Dónde colocar el nombre?",
    paragraphs: [
      "Sostén el texto en su papel de respaldo frente a la burbuja. Gírala hasta que el relleno deje libre el centro y revisa la composición a la distancia de la foto.",
    ],
    guide: "globos-con-confeti",
    link: "Cómo repartir el confeti sin ocultar el mensaje",
  }],
  ["como-inflar-globos-largos", {
    title: "Si se acaba el espacio en la última pata",
    paragraphs: [
      "Repite el perrito con una punta sin inflar algo más larga y mantén las demás medidas. Si aún falta espacio, acorta por igual los segmentos de las cuatro patas.",
    ],
    guide: "perrito-con-globo",
    link: "Orden de los giros del perrito",
  }],
  ["curso-de-decoracion-con-globos", {
    title: "Del primer arco a un presupuesto",
    paragraphs: [
      "Dibuja la entrada del evento y anota el ancho libre. Ensaya un tramo del arco perlado, cuenta los globos por color y registra cuánto tardaste en montarlo. Esos datos te ayudarán a cotizar tu primera decoración con medidas propias.",
    ],
    guide: "arco-de-globos",
    link: "Prueba la calculadora de arcos",
  }],
  ["curso-de-flores-con-globos", {
    title: "¿Quieres diseñar flores para fiestas o venderlas por encargo?",
    paragraphs: [
      "Empieza por la flor de cinco pétalos. Haz dos versiones con los mismos colores, una para el centro de una mesa y otra para una estructura. Comprueba desde qué distancia se distingue cada figura y registra cuánto material gastaste.",
      "Si estás probando una idea de negocio, fotografía ambos diseños junto a un objeto de tamaño conocido. Tu cliente podrá comparar proporciones y elegir la flor adecuada para su evento.",
    ],
    guide: "flores-con-globos",
    link: "Practica una flor sencilla paso a paso",
  }],
  ["curso-de-globoflexia", {
    title: "Cómo practicar las primeras figuras con globos largos",
    paragraphs: [
      "Empieza por las orejas del perrito. Compara las dos burbujas antes de cerrar la torsión y repite la figura sin mirar el video. Cuando las dos orejas queden parejas, cambia la longitud de un solo tramo para entender qué modifica la silueta.",
    ],
    guide: "perrito-con-globo",
    link: "Sigue los giros del perrito paso a paso",
  }],
  ["curso-de-bouquets-de-globos", {
    title: "¿Curso de arreglos con globos o de decoración de eventos?",
    paragraphs: [
      "Elige bouquets si quieres entregar un arreglo que una persona pueda llevarse de la fiesta. Si te piden cubrir una entrada o vestir una pared, te conviene empezar por arcos y guirnaldas. Para centros de mesa de boda, comprueba primero la altura del arreglo desde la silla de un invitado.",
      "Como ejercicio, dibuja el arreglo visto de frente y desde arriba. Reserva espacio para el desayuno sorpresa, mide la caja y calcula cuánto te costaría transportarlo armado. Así puedes comparar un pedido de regalo con un montaje de varias mesas.",
    ],
    guide: "bouquet-de-globos",
    link: "Arma un bouquet básico con esta guía",
  }],
  ["curso-de-globos-burbuja", {
    title: "Primera práctica con un globo burbuja",
    paragraphs: [
      "Prepara las herramientas de inflado, el relleno y la base antes de empezar. Sigue el montaje paso a paso y haz una primera prueba con confeti. Añade los flecos al final para comprobar cómo cambia el equilibrio del arreglo.",
      "Si quieres ofrecer estos arreglos en tu negocio, prepara una muestra antes de aceptar un pedido para una fiesta. Anota el tiempo de cada intento y qué materiales necesitaste repetir. Es una forma sencilla de estimar el costo de la siguiente entrega.",
    ],
    guide: "como-inflar-un-globo-burbuja",
    link: "Guía para inflar y rellenar la burbuja",
  }],
]);

// No enlazar una guía si se retira del catálogo publicado.
export function practiceFor(slug: string, published: ReadonlySet<string>) {
  const note = notes.get(slug);
  return note && published.has(note.guide) ? note : undefined;
}
