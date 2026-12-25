export const plazos = {
  metropolitano: '24–48 horas',
  centro: '2–3 días hábiles',
  nacional: '3–5 días hábiles',
};

const centro = new Set(['queretaro', 'guanajuato', 'puebla', 'hidalgo', 'morelos']);

export function plazoEnvio(slug: string) {
  if (slug === 'estado-de-mexico') return `Zona metropolitana: ${plazos.metropolitano}. Resto del estado: ${plazos.centro}.`;
  if (slug === 'ciudad-de-mexico') return plazos.metropolitano;
  return centro.has(slug) ? plazos.centro : plazos.nacional;
}
