/**
 * Productos recomendados en el blog y qué artículo muestra cuáles.
 *
 * - `q` es la búsqueda en español (Amazon México y España); `qEn`, la de Amazon.com.
 * - `ENLACES_ML` guarda los enlaces con atribución generados en el panel de Mercado Libre
 *   «Afiliados y Creadores» (uno por producto y país). Vacío = ese producto no sale en ese país.
 * - Un artículo que no está en `ARTICULOS` no muestra el bloque.
 */
import { busquedaAmazon, programaActivo, type Programa } from './config';

export interface ProductoAfiliado {
  nombre: string;
  /** Para qué sirve en el montaje, en una línea. */
  uso: string;
  q: string;
  qEn: string;
}

export const PRODUCTOS = {
  'inflador-electrico': {
    nombre: 'Inflador eléctrico de globos',
    uso: 'Dos boquillas: infla los globos de un arco en minutos y todos del mismo tamaño.',
    q: 'inflador electrico de globos',
    qEn: 'electric balloon pump',
  },
  'inflador-manual': {
    nombre: 'Inflador manual de doble acción',
    uso: 'Para globos largos de globoflexia y retoques sin enchufe.',
    q: 'inflador de globos manual',
    qEn: 'balloon hand pump',
  },
  'kit-guirnalda': {
    nombre: 'Kit de guirnalda o arco de globos',
    uso: 'Globos en varios tamaños, cinta y puntos adhesivos para un arco completo.',
    q: 'kit arco de globos',
    qEn: 'balloon garland arch kit',
  },
  'cinta-arco': {
    nombre: 'Cinta para arco y puntos adhesivos',
    uso: 'La tira perforada sostiene la guirnalda; los puntos la fijan a la pared.',
    q: 'cinta para arco de globos',
    qEn: 'balloon arch strip glue dots',
  },
  'estructura-arco': {
    nombre: 'Estructura desmontable para arco',
    uso: 'Marco con base para arcos que se paran solos, sin pared.',
    q: 'estructura arco de globos',
    qEn: 'balloon arch stand frame',
  },
  'base-columna': {
    nombre: 'Base para columna de globos',
    uso: 'Base con varilla para columnas y torres estables.',
    q: 'base para columna de globos',
    qEn: 'balloon column stand',
  },
  'soporte-mesa': {
    nombre: 'Soporte de mesa para globos',
    uso: 'Varillas y copas para centros de mesa sin helio.',
    q: 'soporte para globos de mesa',
    qEn: 'balloon table stand',
  },
  medidor: {
    nombre: 'Medidor de globos',
    uso: 'Plantilla de 5 a 12 pulgadas para inflar parejo.',
    q: 'medidor de globos',
    qEn: 'balloon sizer box',
  },
  'globos-pastel': {
    nombre: 'Globos pastel por paquete',
    uso: 'Látex de colores suaves para bautizos, baby shower y primeras comuniones.',
    q: 'globos pastel',
    qEn: 'pastel balloons',
  },
  'globos-cromados': {
    nombre: 'Globos cromados dorados y plateados',
    uso: 'El acabado metálico de las decoraciones elegantes y de grados.',
    q: 'globos cromados',
    qEn: 'chrome metallic balloons',
  },
  'numeros-metalizados': {
    nombre: 'Números metalizados gigantes',
    uso: 'Los números de la edad o del año, de 40 pulgadas.',
    q: 'globos numeros metalizados',
    qEn: 'number foil balloons 40 inch',
  },
  'cortina-metalizada': {
    nombre: 'Cortina metalizada',
    uso: 'Fondo para fotos detrás del arco o de la mesa.',
    q: 'cortina metalizada',
    qEn: 'foil fringe curtain',
  },
  'letrero-cumple': {
    nombre: 'Letrero «Feliz cumpleaños»',
    uso: 'Letras metalizadas para la pared principal.',
    q: 'letrero feliz cumpleaños globos',
    qEn: 'feliz cumpleanos banner',
  },
  'globo-burbuja': {
    nombre: 'Globos burbuja de 24 pulgadas',
    uso: 'Transparentes, para meter globos pequeños, confeti o un regalo.',
    q: 'globos burbuja',
    qEn: 'bobo balloons 24 inch',
  },
  'luces-led': {
    nombre: 'Luces LED para globos',
    uso: 'Guirnalda de luces a pilas para globos burbuja y arcos de noche.',
    q: 'luces led para globos',
    qEn: 'led string lights for balloons',
  },
  'globos-260': {
    nombre: 'Globos 260 para globoflexia',
    uso: 'Los globos largos con los que se hacen perritos, flores y espadas.',
    q: 'globos 260 globoflexia',
    qEn: '260 modeling balloons',
  },
  helio: {
    nombre: 'Tanque de helio desechable',
    uso: 'Para que floten los bouquets y los números sin ir a la tienda.',
    q: 'tanque de helio para globos',
    qEn: 'helium tank for balloons',
  },
  'canon-confeti': {
    nombre: 'Cañón de confeti',
    uso: 'De aire comprimido, sin pólvora, para el momento de la revelación o la medianoche.',
    q: 'cañon de confeti',
    qEn: 'confetti cannon',
  },
  'globo-revelacion': {
    nombre: 'Globo gigante de revelación',
    uso: 'Globo negro de 36 pulgadas con confeti rosa o azul.',
    q: 'globo revelacion de genero',
    qEn: 'gender reveal balloon',
  },
  'globos-dinosaurio': {
    nombre: 'Set de globos de dinosaurio',
    uso: 'Metalizados con forma de dinosaurio y látex verde.',
    q: 'globos de dinosaurio',
    qEn: 'dinosaur balloons',
  },
  'globos-graduacion': {
    nombre: 'Globos de graduación',
    uso: 'Birretes, diplomas y «Felicitaciones» metalizados.',
    q: 'globos de graduacion',
    qEn: 'graduation balloons',
  },
  'globos-ano-nuevo': {
    nombre: 'Globos para Año Nuevo',
    uso: 'Números del año nuevo, dorados o plateados.',
    q: 'globos año nuevo 2027',
    qEn: 'happy new year 2027 balloons',
  },
} satisfies Record<string, ProductoAfiliado>;

export type ProductoId = keyof typeof PRODUCTOS;

/**
 * Enlaces de Mercado Libre con atribución, generados en el panel de afiliados.
 * Ejemplo: `'inflador-electrico': { 'ml-co': 'https://mercadolibre.com/sec/…' }`.
 */
export const ENLACES_ML: Partial<Record<ProductoId, Partial<Record<Programa, string>>>> = {};

/** Slug del artículo → productos (3–5, en orden de importancia para el montaje). */
export const ARTICULOS: Record<string, ProductoId[]> = {
  'arco-de-globos': ['inflador-electrico', 'kit-guirnalda', 'cinta-arco', 'estructura-arco', 'medidor'],
  'decoracion-con-globos': ['kit-guirnalda', 'inflador-electrico', 'globos-pastel', 'cinta-arco'],
  'decoracion-con-globos-para-hombre': ['globos-cromados', 'numeros-metalizados', 'cortina-metalizada', 'inflador-electrico'],
  'decoracion-con-globos-para-mujer': ['globos-cromados', 'letrero-cumple', 'cortina-metalizada', 'inflador-electrico'],
  'decoracion-con-globos-rosa-y-dorado': ['globos-cromados', 'globos-pastel', 'kit-guirnalda', 'inflador-electrico'],
  'bouquet-de-globos': ['globo-burbuja', 'helio', 'luces-led'],
  'decoracion-con-globos-para-graduacion': ['globos-graduacion', 'globos-cromados', 'numeros-metalizados', 'estructura-arco'],
  'decoracion-con-globos-para-boda': ['kit-guirnalda', 'estructura-arco', 'luces-led', 'inflador-electrico'],
  'decoracion-revelacion-de-genero-con-globos': ['globo-revelacion', 'canon-confeti', 'globos-pastel'],
  'decoracion-con-globos-para-bautizo': ['globos-pastel', 'kit-guirnalda', 'soporte-mesa'],
  'decoracion-con-globos-para-primera-comunion': ['globos-pastel', 'kit-guirnalda', 'soporte-mesa'],
  'decoracion-con-globos-virgen-de-guadalupe': ['globos-pastel', 'kit-guirnalda', 'soporte-mesa'],
  globoflexia: ['globos-260', 'inflador-manual'],
  'figuras-con-globos': ['globos-260', 'inflador-manual'],
  'perrito-con-globo': ['globos-260', 'inflador-manual'],
  'flores-con-globos': ['globos-260', 'inflador-manual'],
  'como-inflar-globos': ['inflador-electrico', 'inflador-manual', 'medidor', 'helio'],
  'como-inflar-globos-largos': ['inflador-manual', 'globos-260'],
  'como-inflar-un-globo-burbuja': ['globo-burbuja', 'inflador-electrico', 'luces-led'],
  'globos-burbuja-decorados': ['globo-burbuja', 'luces-led', 'inflador-electrico'],
  'columnas-de-globos': ['base-columna', 'inflador-electrico', 'medidor'],
  'centros-de-mesa-con-globos': ['soporte-mesa', 'globos-pastel', 'helio'],
  'decoracion-con-cortinas-y-globos': ['cortina-metalizada', 'kit-guirnalda', 'cinta-arco'],
  'como-decorar-con-globos-en-la-pared': ['cinta-arco', 'kit-guirnalda', 'numeros-metalizados'],
  'guirnalda-de-globos': ['kit-guirnalda', 'cinta-arco', 'inflador-electrico', 'medidor'],
  'tipos-y-tamanos-de-globos': ['medidor', 'globos-pastel', 'globos-cromados', 'numeros-metalizados'],
  'decoracion-de-dinosaurios-con-globos': ['globos-dinosaurio', 'kit-guirnalda', 'inflador-electrico'],
  'decoracion-navidena-con-globos': ['globos-cromados', 'luces-led', 'kit-guirnalda'],
  'decoracion-para-ano-nuevo-con-globos': ['globos-ano-nuevo', 'canon-confeti', 'globos-cromados'],
  'decoracion-con-globos-halloween': ['kit-guirnalda', 'inflador-electrico', 'luces-led'],
  'globos-con-confeti': ['canon-confeti', 'globo-revelacion', 'helio'],
  'cuanto-dura-un-globo-con-helio': ['helio', 'globo-burbuja'],
  'cuanto-cobrar-por-decoracion-con-globos': ['inflador-electrico', 'estructura-arco', 'medidor'],
};

export interface ItemAfiliado {
  id: ProductoId;
  nombre: string;
  uso: string;
  /** Enlace por programa; solo los programas encendidos. */
  enlaces: Partial<Record<Programa, string>>;
}

/** Productos del artículo con sus enlaces disponibles (vacío si no hay nada que mostrar). */
export function itemsDelArticulo(slug: string): ItemAfiliado[] {
  const ids = ARTICULOS[slug] ?? [];
  return ids
    .map((id): ItemAfiliado => {
      const p: ProductoAfiliado = PRODUCTOS[id];
      const enlaces: Partial<Record<Programa, string>> = {};
      for (const [programa, url] of Object.entries(ENLACES_ML[id] ?? {}) as [Programa, string][]) {
        if (url && programaActivo(programa)) enlaces[programa] = url;
      }
      for (const [programa, consulta] of [
        ['amazon-us', p.qEn],
        ['amazon-mx', p.q],
        ['amazon-es', p.q],
      ] as const) {
        const url = busquedaAmazon(programa, consulta);
        if (url) enlaces[programa] = url;
      }
      return { id, nombre: p.nombre, uso: p.uso, enlaces };
    })
    .filter((it) => Object.keys(it.enlaces).length > 0);
}
