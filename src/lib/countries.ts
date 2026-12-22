export interface City {
  slug: string;
  name: string;
}

export interface Country {
  /** Código de país usado en la URL: /co/, /mx/... */
  code: string;
  name: string;
  flag: string;
  /** hreflang, ej. es-CO */
  hreflang: string;
  currency: string;
  currencySymbol: string;
  /** Total que cobra Hotmart en moneda local por cada USD del precio (ver `localPrice`). */
  usdRate: number;
  /** Redondeo "bonito" del precio local (ej. 1000 → $139.000 COP). */
  priceRound: number;
  /** Línea WhatsApp central compartida del ecosistema Sably. */
  whatsapp: string;
  phoneDisplay: string;
  cities: City[];
}

export const COUNTRIES: Country[] = [
  {
    code: 'co',
    name: 'Colombia',
    flag: '🇨🇴',
    hreflang: 'es-CO',
    currency: 'COP',
    currencySymbol: '$',
    usdRate: 3633.66,
    priceRound: 1,
    whatsapp: '573114574788',
    phoneDisplay: '+57 311 457 4788',
    cities: [
      { slug: 'bogota', name: 'Bogotá' },
      { slug: 'medellin', name: 'Medellín' },
      { slug: 'cali', name: 'Cali' },
      { slug: 'barranquilla', name: 'Barranquilla' },
      { slug: 'cartagena', name: 'Cartagena' },
      { slug: 'bucaramanga', name: 'Bucaramanga' },
    ],
  },
  {
    code: 'mx',
    name: 'México',
    flag: '🇲🇽',
    hreflang: 'es-MX',
    currency: 'MXN',
    currencySymbol: '$',
    usdRate: 24.408,
    priceRound: 1,
    whatsapp: '573114574788',
    phoneDisplay: '+57 311 457 4788',
    cities: [
      { slug: 'cdmx', name: 'Ciudad de México' },
      { slug: 'guadalajara', name: 'Guadalajara' },
      { slug: 'monterrey', name: 'Monterrey' },
      { slug: 'puebla', name: 'Puebla' },
      { slug: 'cancun', name: 'Cancún' },
    ],
  },
  {
    code: 'pe',
    name: 'Perú',
    flag: '🇵🇪',
    hreflang: 'es-PE',
    currency: 'PEN',
    currencySymbol: 'S/',
    usdRate: 3.676,
    priceRound: 1,
    whatsapp: '573114574788',
    phoneDisplay: '+57 311 457 4788',
    cities: [
      { slug: 'lima', name: 'Lima' },
      { slug: 'arequipa', name: 'Arequipa' },
      { slug: 'trujillo', name: 'Trujillo' },
      { slug: 'cusco', name: 'Cusco' },
    ],
  },
  {
    code: 'ec',
    name: 'Ecuador',
    flag: '🇪🇨',
    hreflang: 'es-EC',
    currency: 'USD',
    currencySymbol: '$',
    usdRate: 1,
    priceRound: 1,
    whatsapp: '573114574788',
    phoneDisplay: '+57 311 457 4788',
    cities: [
      { slug: 'quito', name: 'Quito' },
      { slug: 'guayaquil', name: 'Guayaquil' },
      { slug: 'cuenca', name: 'Cuenca' },
    ],
  },
  {
    code: 'cl',
    name: 'Chile',
    flag: '🇨🇱',
    hreflang: 'es-CL',
    currency: 'CLP',
    currencySymbol: '$',
    usdRate: 1260.7,
    priceRound: 1,
    whatsapp: '573114574788',
    phoneDisplay: '+57 311 457 4788',
    cities: [
      { slug: 'santiago', name: 'Santiago' },
      { slug: 'valparaiso', name: 'Valparaíso' },
      { slug: 'concepcion', name: 'Concepción' },
    ],
  },
  {
    code: 'ar',
    name: 'Argentina',
    flag: '🇦🇷',
    hreflang: 'es-AR',
    currency: 'ARS',
    currencySymbol: '$',
    usdRate: 1926.99,
    priceRound: 1,
    whatsapp: '573114574788',
    phoneDisplay: '+57 311 457 4788',
    cities: [
      { slug: 'buenosaires', name: 'Buenos Aires' },
      { slug: 'cordoba', name: 'Córdoba' },
      { slug: 'rosario', name: 'Rosario' },
      { slug: 'mendoza', name: 'Mendoza' },
    ],
  },
  {
    code: 'es',
    name: 'España',
    flag: '🇪🇸',
    hreflang: 'es-ES',
    currency: 'EUR',
    currencySymbol: '€',
    usdRate: 1.206,
    priceRound: 1,
    whatsapp: '573114574788',
    phoneDisplay: '+57 311 457 4788',
    cities: [
      { slug: 'madrid', name: 'Madrid' },
      { slug: 'barcelona', name: 'Barcelona' },
      { slug: 'valencia', name: 'Valencia' },
      { slug: 'sevilla', name: 'Sevilla' },
      { slug: 'malaga', name: 'Málaga' },
      { slug: 'bilbao', name: 'Bilbao' },
    ],
  },
  {
    code: 'us',
    name: 'Estados Unidos',
    flag: '🇺🇸',
    hreflang: 'es-US',
    currency: 'USD',
    currencySymbol: '$',
    usdRate: 1,
    priceRound: 1,
    whatsapp: '573114574788',
    phoneDisplay: '+57 311 457 4788',
    cities: [
      { slug: 'miami', name: 'Miami' },
      { slug: 'houston', name: 'Houston' },
      { slug: 'losangeles', name: 'Los Ángeles' },
      { slug: 'newyork', name: 'Nueva York' },
      { slug: 'chicago', name: 'Chicago' },
    ],
  },
];

export const DEFAULT_COUNTRY = 'co';

/**
 * Capa hiperlocal activa (§6.2 del plan maestro): hubs /{cc}/{ciudad}/ y
 * cursos por ciudad /{cc}/{ciudad}/{curso}/ con contenido único (lib/cities.ts).
 */
export const CITIES_ENABLED = true;

export function getCountry(code: string): Country {
  const country = COUNTRIES.find((c) => c.code === code);
  if (!country) throw new Error(`País desconocido: ${code}`);
  return country;
}

export function getCity(country: Country, citySlug: string): City {
  const city = country.cities.find((c) => c.slug === citySlug);
  if (!city) throw new Error(`Ciudad desconocida: ${citySlug} (${country.code})`);
  return city;
}

/**
 * Convierte un precio base USD a moneda local con redondeo comercial.
 * `usdRate` = lo que cobra el checkout de Hotmart por cada dólar, con el impuesto que ya incluye
 * (IVA en México, Chile y España). Medido en los cinco cursos y ocho países el 22-12-2026: dentro
 * de cada país la tasa es la misma para todos. La vigente está en el CMS (países); esta es el
 * respaldo. `node scripts/medir-precios-hotmart.mjs` la vuelve a medir y avisa si se desvía un 3 %.
 */
export function localPrice(priceUSD: number, country: Country): number {
  if (country.currency === 'USD') return priceUSD;
  const measured = MEASURED_TOTALS[country.code];
  // Lo medido manda mientras la tasa del CMS no se haya movido más de un 1,5 % desde entonces.
  const rate = measured && measured[25]! / 25;
  if (rate && Math.abs(country.usdRate / rate - 1) <= 0.015) return measured[priceUSD] ?? Math.round(priceUSD * rate * 100) / 100;
  const raw = priceUSD * country.usdRate;
  return Math.round(raw / country.priceRound) * country.priceRound;
}

/**
 * Total que enseñó la página de pago de Hotmart por cada precio en dólares, con el cupón aplicado,
 * el 22-12-2026. Hotmart redondea a su manera: con la tasa sola faltan o sobran unos pesos.
 */
const MEASURED_TOTALS: Record<string, Record<number, number>> = {
  co: { 25: 90839, 30: 109011, 40: 145353 },
  mx: { 25: 610.16, 30: 731.96, 40: 976.72 },
  pe: { 25: 92, 30: 110, 40: 147 },
  cl: { 25: 31517, 30: 37821, 40: 50429 },
  ar: { 25: 48173.5, 30: 57810, 40: 77083.5 },
  es: { 25: 30.25, 30: 36.3, 40: 47.8 },
};

export interface LocalMoney {
  /** «$90.839», «S/92», «30,25 €», «US$25». */
  amount: string;
  /** «COP». Vacío cuando el símbolo ya lo dice (euros y dólares). */
  currency: string;
}

/** Importe con el formato de cada país; los céntimos solo salen donde la gente paga con ellos. */
export function formatLocal(value: number, country: Country): LocalMoney {
  const cents = value < 10_000 && !Number.isInteger(value);
  const digits = { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 };
  const number = new Intl.NumberFormat(country.currency === 'USD' ? 'es-CO' : country.hreflang, digits).format(value);
  if (country.currency === 'USD') return { amount: `US$${number}`, currency: '' };
  if (country.currency === 'EUR') return { amount: `${number}\u00a0€`, currency: '' };
  return { amount: `${country.currencySymbol}${number}`, currency: country.currency };
}

export function formatPrice(priceUSD: number, country: Country): string {
  const { amount, currency } = formatLocal(localPrice(priceUSD, country), country);
  return currency ? `${amount} ${currency}` : amount;
}
