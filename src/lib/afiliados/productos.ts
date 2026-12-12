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
  'globos-led': {
    nombre: 'Globos con luz LED',
    uso: 'Látex o burbuja con luz a pilas adentro, para fiestas de noche y salones oscuros.',
    q: 'globos con luz led',
    qEn: 'led light up balloons',
  },
  'topper-torta': {
    nombre: 'Toppers para torta',
    uso: 'Letreros y figuras de cartulina o acrílico para rematar la torta con la temática.',
    q: 'topper para torta cumpleaños',
    qEn: 'cake topper happy birthday',
  },
  'letras-metalizadas': {
    nombre: 'Letras metalizadas de 16 pulgadas',
    uso: 'Para escribir el nombre o una palabra corta sobre el fondo.',
    q: 'globos letras metalizadas',
    qEn: 'letter foil balloons 16 inch',
  },
  'pesas-globos': {
    nombre: 'Pesas para globos con helio',
    uso: 'Sostienen bouquets y racimos con helio para que no se vuelen.',
    q: 'pesas para globos',
    qEn: 'balloon weights',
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
  // Lote del 3-dic-2026 (docs/editorial/2026-12-03): publicados y programados.
  'decoracion-navidena-para-puertas-con-globos': ['kit-guirnalda', 'globos-cromados', 'cinta-arco', 'inflador-electrico'],
  'tanque-de-helio-para-globos': ['helio', 'pesas-globos', 'globos-cromados'],
  'decoracion-de-san-valentin-con-globos': ['globos-cromados', 'letras-metalizadas', 'helio', 'kit-guirnalda'],
  'globos-metalicos': ['globos-cromados', 'numeros-metalizados', 'letras-metalizadas', 'helio'],
  'decoracion-de-cumpleanos': ['kit-guirnalda', 'numeros-metalizados', 'letrero-cumple', 'topper-torta', 'inflador-electrico'],
  'inflador-de-globos': ['inflador-electrico', 'inflador-manual', 'medidor'],
  'decoracion-de-reyes-magos-con-globos': ['globos-cromados', 'kit-guirnalda', 'luces-led'],
  'centros-de-mesa-para-bautizo': ['soporte-mesa', 'globos-pastel', 'globo-burbuja'],
  'centros-de-mesa-para-boda': ['soporte-mesa', 'globo-burbuja', 'luces-led', 'globos-cromados'],
  'mesa-de-dulces-con-globos': ['kit-guirnalda', 'cortina-metalizada', 'letrero-cumple', 'topper-torta'],
  'decoracion-de-xv-anos-con-globos': ['numeros-metalizados', 'globos-cromados', 'kit-guirnalda', 'luces-led'],
  'tematicas-para-fiestas-con-globos': ['kit-guirnalda', 'numeros-metalizados', 'inflador-electrico'],
  'decoracion-de-bodas-de-oro-con-globos': ['globos-cromados', 'numeros-metalizados', 'soporte-mesa'],
  'decoracion-con-globos-para-baby-shower': ['globos-pastel', 'kit-guirnalda', 'globo-burbuja', 'letras-metalizadas'],
  'globos-personalizados': ['globo-burbuja', 'letras-metalizadas', 'helio'],
  'estructura-para-arco-de-globos': ['estructura-arco', 'cinta-arco', 'kit-guirnalda', 'medidor'],
  'decoracion-de-unicornio-con-globos': ['globos-pastel', 'kit-guirnalda', 'numeros-metalizados'],
  'decoracion-despedida-de-soltera-con-globos': ['letras-metalizadas', 'globos-cromados', 'cortina-metalizada'],
  'decoracion-de-aniversario-con-globos': ['globos-cromados', 'numeros-metalizados', 'helio', 'luces-led'],
  'decoracion-para-pedida-de-mano-con-globos': ['letras-metalizadas', 'globos-cromados', 'luces-led', 'helio'],
  'caja-sorpresa-con-globos': ['helio', 'globos-cromados', 'pesas-globos'],
  'decoracion-de-cumpleanos-en-la-oficina': ['kit-guirnalda', 'letrero-cumple', 'inflador-electrico'],
  'espada-de-globo': ['globos-260', 'inflador-manual'],
  'decoracion-de-san-valentin-para-negocios': ['kit-guirnalda', 'globos-cromados', 'estructura-arco', 'inflador-electrico'],
  'decoracion-de-carnaval-con-globos': ['kit-guirnalda', 'canon-confeti', 'inflador-electrico'],
  'fiesta-de-los-80-con-globos': ['globos-cromados', 'numeros-metalizados', 'globos-led'],
  'decoracion-dia-de-la-mujer-con-globos': ['globos-pastel', 'kit-guirnalda', 'letras-metalizadas'],
  'decoracion-de-bienvenida-con-globos': ['letras-metalizadas', 'kit-guirnalda', 'helio'],
  'decoracion-de-safari-con-globos': ['kit-guirnalda', 'numeros-metalizados', 'inflador-electrico'],
  'decoracion-de-confirmacion-con-globos': ['globos-pastel', 'kit-guirnalda', 'soporte-mesa'],
  'decoracion-de-pascua-con-globos': ['globos-pastel', 'kit-guirnalda', 'globo-burbuja'],
  'decoracion-de-inauguracion-con-globos': ['estructura-arco', 'kit-guirnalda', 'inflador-electrico'],
  'decoracion-dia-de-la-madre-con-globos': ['globos-pastel', 'letras-metalizadas', 'globo-burbuja', 'helio'],
  'decoracion-dia-del-padre-con-globos': ['globos-cromados', 'numeros-metalizados', 'letras-metalizadas'],
  // Fase 2 (programados ene-feb 2027). Si un artículo no llega a publicarse, la entrada no muestra nada.
  'canon-de-confeti': ['canon-confeti', 'globos-ano-nuevo', 'globo-revelacion'],
  'globos-burbuja': ['globo-burbuja', 'inflador-electrico', 'luces-led', 'letras-metalizadas'],
  'letrero-de-feliz-cumpleanos': ['letrero-cumple', 'letras-metalizadas', 'cinta-arco'],
  'toppers-para-torta': ['topper-torta', 'numeros-metalizados', 'letrero-cumple'],
  'globos-led': ['globos-led', 'luces-led', 'globo-burbuja', 'helio'],
  'fiesta-neon': ['globos-led', 'luces-led', 'kit-guirnalda'],
  'decoracion-vaquera-con-globos': ['kit-guirnalda', 'numeros-metalizados', 'inflador-electrico'],
  'arreglos-de-graduacion-con-globos': ['globos-graduacion', 'globo-burbuja', 'helio', 'pesas-globos'],
  'decoracion-de-primavera-con-globos': ['globos-pastel', 'kit-guirnalda', 'globos-260'],
  'decoracion-de-graduacion-preescolar': ['globos-graduacion', 'kit-guirnalda', 'numeros-metalizados'],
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
