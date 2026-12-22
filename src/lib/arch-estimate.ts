import { coloresValidos, conReserva, porColor, RECORRIDO_M } from './herramientas/arco';
import { arriba } from './herramientas/numero';

/**
 * Arco clásico en racimos de cuatro. El recorrido incluye la curva. Se redondean racimos completos
 * antes de añadir repuestos. Con varios colores la reserva se redondea en cada uno, que es como se
 * compra: por eso 3 m a dos colores son 35 + 35 y no 69.
 */
export function archEstimate(metres: number, density: number, reserve: number, colours = 1) {
  if (!Number.isFinite(metres) || metres < RECORRIDO_M.min || metres > RECORRIDO_M.max || !coloresValidos(colours) ||
      ![5, 6].includes(density) || ![0, 10, 15, 20].includes(reserve)) return null;
  const clusters = arriba(metres * density);
  const base = clusters * 4;
  const perColour = porColor(base, colours, reserve);
  const total = colours === 1 ? conReserva(base, reserve) : perColour * colours;
  return { clusters, base, spare: total - base, total, perColour };
}
