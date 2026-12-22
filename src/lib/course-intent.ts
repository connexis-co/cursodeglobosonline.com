type Question = { q: string; a: string };
type Copy = { title?: string; description?: string; question?: Question };
const decoration = 'curso-de-decoracion-con-globos';

// Una sola ficha por técnica y país. Las variantes editoriales no cambian el H1 ni el checkout.
const markets: Record<string, Copy> = {
  ['ar/' + decoration]: {
    title: 'Curso de Globología y Decoración con Globos en Argentina',
    description: 'Estudiá globología online desde Argentina. Aprendé a montar arcos y guirnaldas, calcular materiales y presupuestar tu primera decoración con globos.',
    question: { q: '¿Cómo paso de practicar globología a presupuestar un arco?', a: 'Armá un tramo de un metro, anotá cuántos globos usaste y medí cuánto tardaste. En la clase de cálculo podés trabajar con las medidas del evento. Para tu presupuesto, separá los materiales del tiempo de armado y traslado.' },
  },
  ['co/' + decoration]: {
    question: { q: '¿Estas clases de globos me sirven para decorar con bombas una fiesta infantil?', a: 'Sí. Si quieres enmarcar la mesa de la torta, empieza por la guirnalda. Para la entrada, practica el arco perlado. En los dos proyectos usarás el calibrador para que las bombas del mismo tamaño queden parejas.' },
  },
  ['cl/' + decoration]: {
    question: { q: '¿Puedo practicar globología en casa antes de montar un arco completo?', a: 'Sí. Ensaya primero un tramo corto con globos del mismo diámetro. Fotografía el resultado de frente y revisa si quedan huecos. Así podrás ajustar la separación antes de comprar material para todo el arco.' },
  },
  ['pe/' + decoration]: {
    question: { q: '¿Estas clases de globos incluyen la decoración completa de una fiesta?', a: 'El curso se concentra en los globos. Aprenderás a calcular cantidades, montar un arco y una guirnalda y cotizar ese trabajo. Si buscas aprender a organizar el evento, contratar proveedores o preparar la mesa de dulces, esos temas quedan fuera del programa.' },
  },
  ['us/' + decoration]: {
    description: 'Clases de decoración con globos en español desde Estados Unidos. Practica arcos y guirnaldas a tu ritmo, calcula materiales y consulta el precio en dólares.',
    question: { q: '¿Puedo seguir las clases de decoración con globos en español si trabajo por turnos?', a: 'Sí. Los videos en español son grabados. Puedes ver la explicación del calibrado en una pausa y volver a ella cuando tengas los globos y el inflador a mano, sin depender de un horario de clase.' },
  },
  'mx/curso-de-bouquets-de-globos': {
    title: 'Curso de Arreglos con Globos y Bouquets en México',
    description: 'Aprende a hacer arreglos con globos para regalo en México. Arma tu primer bouquet, calcula el presupuesto y prueba una versión con desayuno sorpresa.',
    question: { q: '¿Cómo cotizo dos versiones del mismo arreglo con globos?', a: 'Prepara una cotización base con los globos, el soporte y tu tiempo de armado. Para la versión con desayuno sorpresa, añade por separado la comida, el empaque y la entrega. Así tu cliente podrá comparar las dos opciones.' },
  },
  // Prueba desde el 22-12-2026: esta ficha pasó del puesto 10 al 32 tras los títulos con «50% OFF».
  // Solo aquí se vuelve al enfoque anterior; se compara a las cuatro semanas con las demás fichas.
  'mx/curso-de-globoflexia': {
    title: 'Curso de Globoflexia Online en México con Certificado',
  },
  'mx/curso-de-globos-burbuja': {
    description: 'Curso de globos burbuja en México. Aprende a preparar una burbuja con confeti, colocar el contrapeso y crear efectos de mármol y degradado en 18 videos.',
  },
  'es/curso-de-globoflexia': {
    question: { q: '¿Es un taller de globoflexia en directo o puedo repetir cada figura?', a: 'Las clases están grabadas. Puedes pausar el vídeo después de cada torsión y volver al mismo punto mientras practicas. Si buscas contratar una actividad presencial para una fiesta, aquí se enseña a hacer las figuras por tu cuenta.' },
  },
};
const projects: Record<string, Question> = {
  [decoration]: { q: '¿Qué medidas necesito para calcular los globos de un arco?', a: 'Mide el recorrido de la estructura siguiendo la curva. Dos arcos con la misma distancia entre las bases pueden tener alturas distintas. Usa el recorrido y el tamaño de inflado para estimar cuántos racimos necesitarás.' },
  'curso-de-bouquets-de-globos': { q: '¿Qué puedo preparar para mi primer pedido de regalo?', a: 'Empieza con el bouquet que se arma en seis etapas. Practica el inflado y el calibrado, termina el montaje y anota el costo de cada pieza. Después podrás comparar ese presupuesto con la versión que lleva desayuno sorpresa.' },
  'curso-de-globos-burbuja': { q: '¿Qué materiales conviene revisar antes de decorar una burbuja?', a: 'Para una burbuja con confeti, empieza por elegir el relleno, los flecos y el contrapeso. El efecto mármol y el degradado son acabados distintos. Revisa los materiales de cada lección antes de comprar productos para esos efectos.' },
  'curso-de-flores-con-globos': { q: '¿Qué flor conviene practicar si tengo que repetir varios centros de mesa?', a: 'Empieza por la flor de cinco pétalos. Haz dos del mismo tamaño y cronometra el armado de la segunda. Prueba luego la orquídea y compara cuánto tardas antes de ofrecer uno de los dos diseños para todas las mesas.' },
  'curso-de-globoflexia': { q: '¿Qué figuras conviene practicar primero para animar fiestas?', a: 'Empieza con el perrito para controlar los nudos y las torsiones. Ensaya varias veces sin mirar el video y mide tu tiempo. Reserva una figura más elaborada, como la palmera con mono, para cuando puedas dedicarle más tiempo a cada persona.' },
};
export function courseIntent(country: string, slug: string) {
  const local = markets[country + '/' + slug];
  return { title: local?.title, description: local?.description, question: local?.question ?? projects[slug] };
}

export const cityQuestions: Record<string, Question> = {
  'mx/cdmx': { q: '¿Qué curso de globos elijo en CDMX si quiero entregar regalos a domicilio?', a: 'Para un arreglo con base o desayuno sorpresa, mira Bouquets. Si quieres una pieza transparente con confeti y flecos, elige Globos Burbuja. Mide el espacio disponible para transportar el arreglo antes de ofrecer un tamaño.' },
  'mx/puebla': { q: '¿Qué necesito para empezar las clases de globoflexia desde Puebla?', a: 'Puedes practicar en casa con un inflador manual y globos largos 260. Elige Globoflexia para hacer figuras durante una fiesta. Para decorar la entrada del salón con un arco, elige Decoración con Globos.' },
  'mx/guadalajara': { q: '¿Qué curso me ayuda a cotizar una decoración para una posada en Guadalajara?', a: 'Decoración con Globos incluye el cálculo de materiales y el presupuesto. Pide al salón las medidas de la entrada y de la mesa principal para cotizar por separado el arco y la guirnalda.' },
  'ec/guayaquil': { q: '¿Cuánto debo presupuestar para empezar un curso de globos en Guayaquil?', a: 'Consulta en la ficha el precio del curso en dólares y calcula aparte los materiales de práctica. Para figuras empieza con globos largos y un inflador. Para arcos añade globos redondos y un calibrador. Puedes ensayar un tramo antes de comprar para todo el montaje.' },
  'co/cali': { q: '¿Qué clases me sirven si quiero decorar una mesa de cumpleaños en Cali?', a: 'Para un fondo que enmarque la mesa, elige Decoración con Globos y practica la guirnalda. Si prefieres entregar una pieza que el cliente pueda llevarse, compara las lecciones de Bouquets y Flores con Globos.' },
  'cl/santiago': { q: '¿Qué curso elijo si quiero hacer figuras para cumpleaños en Santiago?', a: 'En Globoflexia practicas figuras con globos largos que puedes hacer durante la fiesta. Si te encargaron dejar listos los centros de mesa antes de que lleguen los invitados, revisa los diseños de Flores con Globos.' },
};
