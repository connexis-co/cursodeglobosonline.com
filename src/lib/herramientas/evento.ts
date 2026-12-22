import { trackEvent } from '@/lib/analytics';

export type Herramienta = 'calibrador' | 'helio' | 'arco';

/**
 * Evento de «calcular»: espera a que la persona deje de escribir y sale una sola vez por visita y
 * acción, para no mandar uno por tecla. Las impresiones se envían aparte, cada vez que ocurren.
 */
export function avisoDeCalculo(tool: Herramienta): (action?: string) => void {
  const enviados = new Set<string>();
  let espera: ReturnType<typeof setTimeout> | undefined;
  return (action = 'calcular') => {
    clearTimeout(espera);
    if (enviados.has(action)) return;
    espera = setTimeout(() => {
      enviados.add(action);
      trackEvent('use_tool', { tool, action });
    }, 1000);
  };
}

/** Lector de pantalla: un solo aviso medio segundo después del último cambio. */
export function anunciador(region: HTMLElement): (text: string) => void {
  let espera: ReturnType<typeof setTimeout> | undefined;
  return (text) => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      region.textContent = text;
    }, 500);
  };
}
