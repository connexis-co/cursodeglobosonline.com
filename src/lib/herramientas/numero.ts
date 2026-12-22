const formatos = new Map<number, Intl.NumberFormat>();

/** Número con coma decimal y sin ceros sobrantes, igual en el servidor y en el navegador. */
export function num(value: number, decimals = 1): string {
  let formato = formatos.get(decimals);
  if (!formato) {
    formato = new Intl.NumberFormat('es', { maximumFractionDigits: decimals });
    formatos.set(decimals, formato);
  }
  return formato.format(value);
}

/** Acepta coma o punto decimal. Devuelve NaN si el texto no es un número positivo simple. */
export function leerNumero(text: string): number {
  const limpio = text.trim().replace(',', '.');
  return /^(\d+(\.\d*)?|\.\d+)$/.test(limpio) ? Number(limpio) : NaN;
}

/** Redondeo hacia arriba que ignora el residuo binario (110,00000000000001 es 110). */
export const arriba = (value: number): number => Math.ceil(value - 1e-9);
