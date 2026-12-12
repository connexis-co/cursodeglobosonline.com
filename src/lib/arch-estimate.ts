// El recorrido incluye la curva. Se redondean racimos completos antes de añadir repuestos.
export function archEstimate(metres: number, density: number, reserve: number) {
  if (!Number.isFinite(metres) || metres < 0.5 || metres > 30 ||
      ![5, 6].includes(density) || ![0, 10, 15, 20].includes(reserve)) return null;
  const clusters = Math.ceil(metres * density);
  const base = clusters * 4;
  const spare = Math.ceil(base * reserve / 100);
  return { clusters, base, spare, total: base + spare };
}
