/** Qué herramienta ayuda en cada artículo. Una sola por guía, tras el índice y lejos de los anuncios. */
const CALIBRADOR = {
  href: '/herramientas/calibrador-de-globos/',
  lead: '¿A qué tamaño los inflas?',
  label: 'Imprime tu calibrador a tamaño real',
};
const HELIO = {
  href: '/herramientas/calculadora-de-helio/',
  lead: '¿Cuánto helio necesitas?',
  label: 'Calcúlalo según tus globos',
};
export type ToolLink = typeof CALIBRADOR;

const BY_POST: Record<string, ToolLink> = {
  'tipos-y-tamanos-de-globos': CALIBRADOR,
  'calibrador-de-globos': CALIBRADOR,
  'columnas-de-globos': CALIBRADOR,
  'guirnalda-de-globos': CALIBRADOR,
  'estructura-para-arco-de-globos': CALIBRADOR,
  'inflador-de-globos': CALIBRADOR,
  'tanque-de-helio-para-globos': HELIO,
  'cuanto-dura-un-globo-con-helio': HELIO,
  'como-inflar-un-globo-burbuja': HELIO,
  'globos-burbuja': HELIO,
  'globos-metalicos': HELIO,
  'bouquet-de-globos': HELIO,
  'centros-de-mesa-con-globos': HELIO,
};
export const toolForPost = (slug: string): ToolLink | undefined => BY_POST[slug];
