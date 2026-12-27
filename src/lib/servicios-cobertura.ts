export const servicios = [
  { name: 'Venta de equipo', description: 'Extintores, protección personal y componentes de sistemas fijos.', href: '/productos/' },
  { name: 'Envío de equipo', description: 'Entrega de producto en existencia según el destino del pedido.', href: '#logistica' },
  { name: 'Instalación de sistemas fijos', description: 'Proyecto de protección conforme al estudio de riesgo del inmueble.', href: '/servicios/instalacion-sistemas-ci/' },
  { name: 'Ingeniería contra incendio', description: 'Levantamiento, memoria de cálculo, planos y catálogo de conceptos por separado de la obra.', href: '/servicios/ingenieria-contra-incendio/' },
  { name: 'Calibración de detectores de gas', description: 'Prueba con gas patrón, ajuste y registro por equipo.', href: '/servicios/calibracion-detectores-de-gas/' },
  { name: 'Capacitación de brigadas', description: 'Cursos y simulacros según las actividades del personal.', href: '/servicios/capacitacion/' },
  { name: 'Mantenimiento y recarga', description: 'Servicio para sistemas instalados y extintores.', href: '/servicios/mantenimiento/' },
  { name: 'Recarga de extintores', description: 'Mantenimiento, recarga y prueba hidrostática según la NOM-154-SCFI-2005.', href: '/servicios/recarga-de-extintores/' },
  { name: 'Mantenimiento de sistemas contra incendio', description: 'Inspección y pruebas de rociadores, bombas, hidrantes, detección y alarma.', href: '/servicios/mantenimiento-sistemas-contra-incendio/' },
  { name: 'Lavado e inspección de trajes de bombero', description: 'Lavado técnico, inspección avanzada y reparación según la NFPA 1850.', href: '/servicios/lavado-inspeccion-trajes-bombero/' },
  { name: 'Mantenimiento de SCBA', description: 'Prueba de flujo, reguladores y cilindros de equipos de respiración autónoma.', href: '/servicios/mantenimiento-scba/' },
];

export function servicioSchema(url: string, titulo: string, estado?: string) {
  return {
    '@type': 'Service', '@id': url + '#service', name: titulo,
    provider: { '@id': new URL('/#business', url).href },
    areaServed: estado ? { '@type': 'State', name: estado, containedInPlace: { '@type': 'Country', name: 'México' } } : { '@type': 'Country', name: 'México' },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servicios contra incendio', itemListElement: servicios.map(({name, description}) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })) },
  };
}

export function faqSchema(pares: { q: string; a: string }[]) {
  return { '@type': 'FAQPage', mainEntity: pares.map(({q,a}) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}
