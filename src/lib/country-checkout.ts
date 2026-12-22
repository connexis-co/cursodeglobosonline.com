/**
 * Lo que de verdad ve quien paga desde cada país en Hotmart. Medido el 22-12-2026 en la página de
 * pago de los cinco cursos (`scripts/medir-precios-hotmart.mjs` lo repite y avisa si cambia).
 * Solo se nombran los medios que salieron en los cinco; los que aparecen en alguno no se prometen.
 */
interface CountryCheckout {
  /** Medios de pago comunes a los cinco cursos, en una frase. */
  methods: string;
  /** Impuesto que ya va dentro del total que mostramos. */
  taxIncluded?: string;
  /** Aviso de cargos que NO están en ese total. */
  taxWarning?: string;
  /** El mismo aviso en una línea, para la caja de compra. */
  taxShort?: string;
}

const CHECKOUT: Record<string, CountryCheckout> = {
  co: { methods: 'tarjeta, Efecty, débito bancario y PayPal' },
  mx: { methods: 'tarjeta, OXXO, Kueski, débito bancario y PayPal', taxIncluded: 'IVA incluido' },
  pe: { methods: 'tarjeta, Yape, PagoEfectivo y PayPal' },
  ec: { methods: 'tarjeta y PayPal' },
  cl: { methods: 'tarjeta, Sencillito y PayPal', taxIncluded: 'IVA incluido' },
  ar: {
    methods: 'tarjeta, PayPal y Google Pay',
    taxWarning:
      'En Argentina, la tarjeta o el procesador pueden sumar impuestos a las compras en el exterior (IVA, percepción de Ganancias e Ingresos Brutos). No van en el precio de Hotmart: consultalos con tu banco antes de pagar.',
    taxShort: 'Tu tarjeta puede sumar impuestos por compra en el exterior.',
  },
  es: { methods: 'tarjeta, PayPal, Google Pay, a plazos o a 30 días', taxIncluded: 'IVA incluido' },
  us: { methods: 'tarjeta, PayPal, Google Pay, Venmo y pago a plazos', taxShort: 'Algunos estados suman el impuesto sobre las ventas.', taxWarning: 'Según el estado, Hotmart puede añadir el impuesto sobre las ventas antes de confirmar.' },
};

export function countryCheckout(code: string): CountryCheckout {
  return CHECKOUT[code] ?? { methods: 'tarjeta y los medios que muestre Hotmart' };
}

/** «Hotmart confirma el total en MXN», con el impuesto cuando ya va incluido. */
export function totalNote(code: string, currency: string): string {
  const tax = CHECKOUT[code]?.taxIncluded;
  return tax ? `${tax} · Hotmart confirma el total en ${currency}` : `Hotmart confirma el total en ${currency}`;
}

interface CountryStart {
  heading: string;
  intro: string;
  materials: { text: string; source: string; url: string }[];
  dates: [string, string][];
  tip: string;
}

/**
 * «Empezar en {país}»: datos que solo sirven allí. Piloto en México y Argentina desde el 22-12-2026;
 * se compara con Chile y España a las ocho semanas antes de ampliarlo. Cada precio lleva fecha.
 */
export const COUNTRY_START: Record<string, CountryStart> = {
  mx: {
    heading: 'Para empezar a practicar en México',
    intro: 'Antes del primer pedido hace falta material y saber qué fechas mueven los arreglos con globos.',
    materials: [
      { text: 'Bolsa de 50 globos de látex Blogos, surtido macarrón: $50 MXN. Alcanza para ensayar dos metros de arco.', source: 'Chedraui', url: 'https://www.chedraui.com.mx/bolsa-de-globos-blogos-surtido-macarron-con-50-globos-3664438/p' },
      { text: 'Bolsa de 50 globos Blogos metálicos: $64 MXN.', source: 'Chedraui', url: 'https://www.chedraui.com.mx/bolsa-de-globos-blogos-metalico-surtido-con-50-globos-3664430/p' },
    ],
    dates: [
      ['14 de febrero', 'Arreglos con globos y globos burbuja para regalar'],
      ['30 de abril', 'Día de la Niña y el Niño: figuras y decoración de escuelas'],
      ['10 de mayo', 'Día de las Madres: bouquets y flores con globos'],
    ],
    tip: 'La bolsa no indica el diámetro. Infla un par y mídelos antes de calcular cuántos necesitas para un arco.',
  },
  ar: {
    heading: 'Para empezar a practicar globología en Argentina',
    intro: 'Con una bolsa de globos del cotillón o del súper ya podés ensayar un tramo. Estas son las fechas que conviene tener preparadas.',
    materials: [
      { text: 'Globos perlados Tuky de 12 pulgadas, 10 unidades: $1.399,30.', source: 'Carrefour', url: 'https://www.carrefour.com.ar/globos-perlados-blanco-12--x-10-uni-697955/p' },
    ],
    dates: [
      ['14 de febrero', 'Arreglos y globos burbuja para regalar'],
      ['Tercer domingo de octubre', 'Día de la Madre: bouquets y flores con globos'],
      ['Diciembre', 'Egresados y fin de año: arcos y guirnaldas'],
    ],
    tip: 'Guardá el ticket del material desde la primera práctica: es el dato que te falta para presupuestar.',
  },
};
/** Fecha en que se miraron los precios de material de arriba. */
export const COUNTRY_START_CHECKED = '22 de diciembre de 2026';
