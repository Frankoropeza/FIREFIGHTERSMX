export interface EnlaceRel { href: string; label: string; desc?: string }
export interface NodoRel { hermanas?: EnlaceRel[]; servicios?: EnlaceRel[]; industrias?: EnlaceRel[]; guias?: EnlaceRel[]; marcas?: EnlaceRel[] }

const producto = (slug: string, label: string): EnlaceRel => ({ href: `/productos/${slug}/`, label });
const servicio = (slug: string, label: string): EnlaceRel => ({ href: `/servicios/${slug}/`, label });
const industria = (slug: string, label: string): EnlaceRel => ({ href: `/industrias/${slug}/`, label });
const guia = (slug: string, label: string): EnlaceRel => ({ href: `/blog/${slug}/`, label });

const sistemas = producto('sistemas-ci', 'Sistemas contra incendio');
const alarma = { href: '/productos/sistemas-ci/alarma-contra-incendio/', label: 'Alarma contra incendio NFPA 72' };
const rociadores = { href: '/productos/sistemas-ci/rociadores-contra-incendio/', label: 'Rociadores contra incendio NFPA 13' };
const bombas = { href: '/productos/sistemas-ci/bombas-contra-incendio/', label: 'Bombas contra incendio NFPA 20' };
const hidrantes = { href: '/productos/sistemas-ci/hidrantes-contra-incendio/', label: 'Hidrantes contra incendio NFPA 14' };
const tyco = { href: '/productos/sistemas-ci/tyco-viking/', label: 'Rociadores Tyco Viking NFPA 13' };
const notifier = { href: '/productos/sistemas-ci/honeywell-notifier/', label: 'Honeywell Notifier NFPA 72' };
const agentes = { href: '/productos/sistemas-ci/fm200-novec/', label: 'FM-200 y Novec NFPA 2001' };
const red = { href: '/productos/sistemas-ci/red-hidraulica/', label: 'Red hidráulica contra incendio' };
const instalacion = servicio('instalacion-sistemas-ci', 'Instalación de sistemas contra incendio');
const mantenimiento = servicio('mantenimiento', 'Mantenimiento contra incendio');
const recarga = servicio('recarga-de-extintores', 'Recarga de extintores');
const servicioScba = servicio('mantenimiento-scba', 'Mantenimiento de equipos SCBA');
const mantSistemas = servicio('mantenimiento-sistemas-contra-incendio', 'Mantenimiento de sistemas contra incendio');
const lavadoTrajes = servicio('lavado-inspeccion-trajes-bombero', 'Lavado e inspección de trajes de bombero');
const auditoria = servicio('auditoria-seguridad', 'Auditoría de seguridad NOM-002');
const deteccionGuia = guia('deteccion-alarma-supresion-nfpa-72-2001', 'Guía de detección, alarma y supresión');
const marca = (slug: string, label: string): EnlaceRel => ({ href: `/marcas/${slug}/`, label });
const co2 = (slug: string, label: string): EnlaceRel => ({ href: `/productos/extintores/${slug}/`, label });
const tipoK = { href: '/productos/extintores/extintor-tipo-k/', label: 'Extintor tipo K para cocinas' };
const nomGuia = guia('nom-002-stps-guia-completa', 'Guía NOM-002-STPS-2010');
const dotacionGuia = guia('nom-002-stps-dotacion-extintores', 'Dotación de extintores NOM-002-STPS');
const senalizacion = producto('senalizacion-emergencia', 'Señalización y Emergencia');
const senalamientos = { href: '/productos/senalizacion-emergencia/senalamientos-de-seguridad/', label: 'Señalamientos de seguridad' };
const lamparas = { href: '/productos/senalizacion-emergencia/lamparas-de-emergencia/', label: 'Lámparas de emergencia' };
const botiquines = { href: '/productos/senalizacion-emergencia/botiquines-primeros-auxilios/', label: 'Botiquines de primeros auxilios' };
const detectoresGas = { href: '/productos/hazmat/detectores-de-gas/', label: 'Detectores de gas' };
const ingenieria = servicio('ingenieria-contra-incendio', 'Ingeniería contra incendio');
const calibracion = servicio('calibracion-detectores-de-gas', 'Calibración de detectores de gas');
const mangueras = producto('mangueras-boquillas-conexiones', 'Mangueras, boquillas y conexiones');
const capacitacion = servicio('capacitacion', 'Capacitación contra incendio');
const brigadas = servicio('brigadas-empresariales', 'Brigadas empresariales');

export const interlinking: Record<string, NodoRel> = {
  '/productos/cascos-nfpa/': { hermanas: [producto('trajes-bombero', 'Trajes para bomberos NFPA'), producto('equipos-scba', 'Equipos SCBA'), senalizacion], servicios: [mantenimiento, servicio('capacitacion', 'Capacitación contra incendio')], industrias: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], marcas: [marca('msa-safety', 'MSA Safety'), marca('bullard', 'Bullard'), marca('cairns-helmets', 'Cairns'), marca('rosenbauer', 'Rosenbauer')] },
  '/productos/trajes-bombero/': { hermanas: [producto('cascos-nfpa', 'Cascos NFPA'), producto('equipos-scba', 'Equipos SCBA'), senalizacion], servicios: [lavadoTrajes, servicio('capacitacion', 'Capacitación contra incendio')], industrias: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], guias: [guia('inspeccion-cuidado-vida-util-traje-bombero', 'Inspección, cuidado y vida útil del traje de bombero')], marcas: [marca('globe-manufacturing', 'Globe Manufacturing'), marca('lion-apparel', 'Lion Apparel')] },
  '/productos/equipos-scba/': { hermanas: [producto('cascos-nfpa', 'Cascos NFPA'), producto('camaras-termicas', 'Cámaras térmicas'), producto('hazmat/detectores-de-gas', 'Detectores de gas'), detectoresGas], servicios: [servicioScba, servicio('capacitacion', 'Capacitación contra incendio')], industrias: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], guias: [guia('prueba-de-flujo-scba-anual', 'Prueba de flujo anual de SCBA'), guia('prueba-hidrostatica-cilindros-scba-nfpa', 'Prueba hidrostática de cilindros SCBA')], marcas: [marca('3m-scott', '3M Scott'), marca('msa-safety', 'MSA Safety'), marca('drager', 'Dräger')] },
  '/productos/camaras-termicas/': { hermanas: [producto('cascos-nfpa', 'Cascos NFPA'), producto('equipos-scba', 'Equipos SCBA')], servicios: [mantenimiento, servicio('capacitacion', 'Capacitación contra incendio')], industrias: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], marcas: [marca('flir-teledyne', 'Teledyne FLIR'), marca('bullard', 'Bullard')] },
  '/productos/herramientas-rescate/': { hermanas: [producto('equipos-scba', 'Equipos SCBA'), producto('trajes-bombero', 'Trajes para bomberos NFPA')], servicios: [servicio('capacitacion', 'Capacitación contra incendio'), mantenimiento], industrias: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], marcas: [marca('holmatro', 'Holmatro')] },
  '/productos/sistemas-ci/': { hermanas: [tyco, notifier, alarma, agentes, red, rociadores, bombas, hidrantes], servicios: [instalacion, mantenimiento, auditoria], industrias: [industria('hospitales', 'Sistemas contra incendio para hospitales'), industria('hoteles', 'Sistemas contra incendio para hoteles')], guias: [deteccionGuia, nomGuia], marcas: [marca('tyco-johnson-controls', 'Tyco · Johnson Controls'), marca('ansul', 'Ansul'), marca('kidde-utc', 'Kidde'), marca('naffco', 'NAFFCO')] },
  '/productos/hazmat/': { hermanas: [producto('equipos-scba', 'Equipos SCBA'), producto('trajes-bombero', 'Trajes para bomberos NFPA'), detectoresGas], servicios: [servicio('capacitacion', 'Capacitación HAZMAT'), mantenimiento], industrias: [industria('refinerias-pemex', 'Protección para refinerías')] },
  '/productos/hazmat/detectores-de-gas/': { hermanas: [producto('equipos-scba', 'Equipos SCBA'), producto('hazmat', 'Equipos HAZMAT'), senalamientos], servicios: [calibracion, capacitacion, mantenimiento], industrias: [industria('refinerias-pemex', 'Protección para refinerías'), industria('mineria', 'Protección contra incendio para minería'), industria('bomberos-municipales', 'Equipo para bomberos municipales')], guias: [guia('detectores-gas-bomberos-msa-industrial-scientific-draeger', 'Detectores de gas para bomberos y brigadas')], marcas: [marca('msa-safety', 'MSA Safety'), marca('drager', 'Dräger')] },
  '/productos/mangueras-boquillas-conexiones/': { hermanas: [hidrantes, red, bombas, producto('equipo-forestal', 'Equipo para incendio forestal')], servicios: [ingenieria, mantSistemas, capacitacion], industrias: [industria('refinerias-pemex', 'Protección para refinerías'), industria('brigadas-industriales', 'Equipo para brigadas industriales')], guias: [guia('tipos-de-boquillas-contra-incendio', 'Tipos de boquillas contra incendio'), guia('prueba-anual-mangueras-contra-incendio', 'Prueba anual de mangueras contra incendio'), guia('roscas-mangueras-contra-incendio-nst-npsh-storz', 'Roscas NST, NPSH, NPT y Storz')] },
  '/productos/extintores/': { hermanas: [sistemas, senalizacion, producto('trajes-bombero', 'Trajes para bomberos NFPA'), tipoK], servicios: [mantenimiento, capacitacion], industrias: [industria('hoteles', 'Extintores para hoteles')], guias: [guia('tipos-de-extintores-mexico', 'Tipos de extintores en México'), nomGuia], marcas: [marca('ansul', 'Ansul'), marca('kidde-utc', 'Kidde'), marca('naffco', 'NAFFCO'), senalamientos, lamparas, botiquines] },
  '/productos/extintores/extintor-tipo-k/': { hermanas: [{ href: '/productos/extintores/co2/', label: 'Extintores CO₂' }, { href: '/productos/extintores/pqs-abc/', label: 'Extintores PQS ABC' }, producto('extintores', 'Extintores')], servicios: [mantenimiento, capacitacion], industrias: [industria('hoteles', 'Extintores para hoteles'), industria('hospitales', 'Extintores para hospitales')], guias: [guia('tipos-de-extintores-mexico', 'Tipos de extintores en México')] },
  '/productos/senalizacion-emergencia/': { hermanas: [senalamientos, lamparas, botiquines, producto('extintores', 'Extintores'), alarma], servicios: [capacitacion, auditoria, brigadas], industrias: [industria('hospitales', 'Señalización y emergencia para hospitales'), industria('hoteles', 'Señalización y emergencia para hoteles'), industria('brigadas-industriales', 'Señalización y emergencia para brigadas industriales')], guias: [nomGuia, dotacionGuia] },
  '/productos/drones-emergencia/': { hermanas: [producto('camaras-termicas', 'Cámaras térmicas'), producto('herramientas-rescate', 'Herramientas de rescate')], servicios: [servicio('capacitacion', 'Capacitación contra incendio')], industrias: [industria('proteccion-civil', 'Soluciones para Protección Civil')], marcas: [marca('dji-enterprise', 'DJI Enterprise')] },
  '/productos/sistemas-ci/alarma-contra-incendio/': { hermanas: [tyco, notifier, red, agentes, rociadores, bombas, hidrantes], servicios: [instalacion, mantenimiento, auditoria], industrias: [industria('hospitales', 'Alarmas contra incendio para hospitales'), industria('hoteles', 'Alarmas contra incendio para hoteles')], guias: [deteccionGuia, nomGuia], marcas: [{ href: '/marcas/honeywell/', label: 'Marca Honeywell' }] },
  '/productos/sistemas-ci/tyco-viking/': { hermanas: [alarma, notifier, agentes, red, rociadores], servicios: [instalacion, mantenimiento], industrias: [industria('hoteles', 'Rociadores para hoteles'), industria('hospitales', 'Rociadores para hospitales')], guias: [deteccionGuia] },
  '/productos/sistemas-ci/honeywell-notifier/': { hermanas: [alarma, tyco, agentes, red], servicios: [instalacion, mantenimiento], industrias: [industria('hospitales', 'Alarmas para hospitales'), industria('hoteles', 'Alarmas para hoteles')], guias: [deteccionGuia, nomGuia] },
  '/productos/sistemas-ci/fm200-novec/': { hermanas: [alarma, tyco, notifier, red], servicios: [instalacion, mantenimiento], industrias: [industria('hospitales', 'Supresión para hospitales'), industria('refinerias-pemex', 'Supresión para refinerías')], guias: [deteccionGuia] },
  '/productos/sistemas-ci/red-hidraulica/': { hermanas: [alarma, tyco, notifier, agentes, bombas, hidrantes, mangueras], servicios: [instalacion, mantenimiento], industrias: [industria('hospitales', 'Red hidráulica para hospitales'), industria('hoteles', 'Red hidráulica para hoteles')], guias: [nomGuia] },
  '/productos/sistemas-ci/rociadores-contra-incendio/': { hermanas: [bombas, hidrantes, alarma, red], servicios: [instalacion, mantenimiento], industrias: [industria('hospitales', 'Rociadores para hospitales'), industria('hoteles', 'Rociadores para hoteles')], guias: [deteccionGuia, nomGuia], marcas: [tyco, marca('tyco-johnson-controls', 'Tyco · Johnson Controls')] },
  '/productos/sistemas-ci/bombas-contra-incendio/': { hermanas: [rociadores, hidrantes, alarma, red], servicios: [ingenieria, instalacion, mantSistemas], industrias: [industria('hospitales', 'Bombas contra incendio para hospitales'), industria('hoteles', 'Bombas contra incendio para hoteles'), industria('refinerias-pemex', 'Bombas contra incendio para refinerías')], guias: [guia('marcas-bombas-contra-incendio-ul-fm', 'Marcas de bombas contra incendio UL y FM')], marcas: [red] },
  '/productos/sistemas-ci/hidrantes-contra-incendio/': { hermanas: [mangueras, rociadores, bombas, alarma, red], servicios: [instalacion, mantenimiento], industrias: [industria('hospitales', 'Hidrantes para hospitales'), industria('hoteles', 'Hidrantes para hoteles'), industria('refinerias-pemex', 'Hidrantes para refinerías')], guias: [nomGuia], marcas: [red] },
  '/productos/senalizacion-emergencia/senalamientos-de-seguridad/': { hermanas: [lamparas, botiquines, senalizacion, producto('extintores', 'Extintores'), alarma], servicios: [capacitacion, auditoria, brigadas], industrias: [industria('hospitales', 'Señalización para hospitales'), industria('hoteles', 'Señalización para hoteles'), industria('brigadas-industriales', 'Señalización para brigadas industriales')], guias: [nomGuia, dotacionGuia] },
  '/productos/senalizacion-emergencia/lamparas-de-emergencia/': { hermanas: [senalamientos, botiquines, senalizacion, producto('extintores', 'Extintores'), alarma], servicios: [capacitacion, auditoria, brigadas], industrias: [industria('hospitales', 'Iluminación de emergencia para hospitales'), industria('hoteles', 'Iluminación de emergencia para hoteles'), industria('brigadas-industriales', 'Iluminación de emergencia para brigadas industriales')], guias: [nomGuia, dotacionGuia] },
  '/productos/senalizacion-emergencia/botiquines-primeros-auxilios/': { hermanas: [senalamientos, lamparas, senalizacion, producto('extintores', 'Extintores'), alarma], servicios: [capacitacion, auditoria, brigadas], industrias: [industria('hospitales', 'Primeros auxilios para hospitales'), industria('hoteles', 'Primeros auxilios para hoteles'), industria('brigadas-industriales', 'Primeros auxilios para brigadas industriales')], guias: [nomGuia, dotacionGuia] },
  '/servicios/capacitacion/': { hermanas: [servicio('brigadas-empresariales', 'Brigadas empresariales'), auditoria], industrias: [industria('brigadas-industriales', 'Capacitación para brigadas industriales')], guias: [nomGuia] },
  '/servicios/mantenimiento-sistemas-contra-incendio/': { hermanas: [instalacion, mantenimiento, auditoria], industrias: [industria('hospitales', 'Protección contra incendio para hospitales'), industria('hoteles', 'Protección contra incendio para hoteles')], guias: [guia('mantenimiento-rociadores-contra-incendio-nfpa-25', 'Calendario de mantenimiento de rociadores')], marcas: [rociadores, bombas, hidrantes, alarma] },
  '/servicios/lavado-inspeccion-trajes-bombero/': { hermanas: [servicioScba, mantenimiento, producto('trajes-bombero', 'Trajes para bomberos NFPA')], industrias: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], guias: [guia('inspeccion-cuidado-vida-util-traje-bombero', 'Inspección, cuidado y vida útil del traje de bombero')] },
  '/servicios/recarga-de-extintores/': { hermanas: [mantenimiento, auditoria, tipoK], industrias: [industria('hoteles', 'Protección contra incendio para hoteles')], guias: [guia('tipos-de-extintores-mexico', 'Tipos de extintores en México')] },
  '/servicios/mantenimiento-scba/': { hermanas: [mantenimiento, capacitacion, producto('equipos-scba', 'Equipos SCBA')], industrias: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], guias: [guia('prueba-de-flujo-scba-anual', 'Prueba de flujo anual de SCBA')] },
  '/servicios/mantenimiento/': { hermanas: [recarga, servicioScba, mantSistemas, lavadoTrajes, instalacion, auditoria, tipoK], industrias: [industria('hoteles', 'Mantenimiento para hoteles')], guias: [guia('tipos-de-extintores-mexico', 'Tipos de extintores en México')], marcas: [rociadores, bombas, hidrantes] },
  '/servicios/ingenieria-contra-incendio/': { hermanas: [instalacion, mantSistemas, auditoria], industrias: [industria('hospitales', 'Protección contra incendio para hospitales'), industria('hoteles', 'Protección contra incendio para hoteles'), industria('refinerias-pemex', 'Protección para refinerías')], guias: [guia('que-incluye-proyecto-ingenieria-contra-incendio', 'Qué incluye un proyecto de ingeniería contra incendio')], marcas: [rociadores, bombas, hidrantes, alarma, mangueras] },
  '/servicios/calibracion-detectores-de-gas/': { hermanas: [servicioScba, capacitacion, detectoresGas], industrias: [industria('refinerias-pemex', 'Protección para refinerías'), industria('mineria', 'Protección para minería')], guias: [guia('prueba-funcional-calibracion-detector-de-gas', 'Prueba funcional y calibración de detectores')] },
  '/servicios/instalacion-sistemas-ci/': { hermanas: [ingenieria, mantSistemas, mantenimiento, auditoria], industrias: [industria('hospitales', 'Instalación para hospitales'), industria('hoteles', 'Instalación para hoteles')], guias: [guia('bomba-contra-incendio-electrica-diesel-jockey', 'Bomba contra incendio: eléctrica, diésel y jockey'), deteccionGuia, nomGuia], marcas: [alarma, tyco, notifier, rociadores, bombas, hidrantes] },
  '/servicios/auditoria-seguridad/': { hermanas: [instalacion, mantenimiento], industrias: [industria('brigadas-industriales', 'Auditoría para brigadas industriales')], guias: [nomGuia], marcas: [senalizacion, senalamientos, lamparas, botiquines] },
  '/servicios/brigadas-empresariales/': { hermanas: [capacitacion, auditoria], industrias: [industria('brigadas-industriales', 'Brigadas industriales')], guias: [nomGuia], marcas: [senalizacion, senalamientos, lamparas, botiquines] },
  '/servicios/licitaciones/': { hermanas: [instalacion, mantenimiento], industrias: [industria('proteccion-civil', 'Compras para Protección Civil')], guias: [nomGuia] },
  '/industrias/bomberos-municipales/': { guias: [guia('como-equipar-estacion-bomberos-desde-cero', 'Cómo equipar una estación de bomberos desde cero'), guia('guia-compra-equipo-bomberos-nfpa-mexico-2026', 'Guía de compra de equipo para bomberos NFPA'), guia('drones-para-bomberos-mexico-importancia-equipo-contra-incendio', 'Drones para bomberos en México')], hermanas: [industria('proteccion-civil', 'Equipo para Protección Civil')], servicios: [servicio('capacitacion', 'Capacitación contra incendio')], marcas: [producto('trajes-bombero', 'Trajes para bomberos NFPA'), producto('equipos-scba', 'Equipos SCBA'), detectoresGas, marca('flir-teledyne', 'Teledyne FLIR'), marca('lion-apparel', 'Lion Apparel'), marca('cairns-helmets', 'Cairns')] },
  '/industrias/brigadas-industriales/': { guias: [guia('epp-brigadista-contra-incendio-que-necesitas', 'EPP del brigadista contra incendio'), guia('cuantos-brigadistas-nom-002-dimensionamiento', 'Cuántos brigadistas exige la NOM-002')], hermanas: [industria('proteccion-civil', 'Equipo para Protección Civil')], servicios: [capacitacion, auditoria], marcas: [sistemas, senalizacion, senalamientos, lamparas, botiquines] },
  '/industrias/aeropuertos-arff/': { guias: [guia('traje-de-aproximacion-aluminizado-bomberos', 'Traje de aproximación aluminizado')], hermanas: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], servicios: [servicio('capacitacion', 'Capacitación contra incendio')], marcas: [producto('trajes-bombero', 'Trajes para bomberos NFPA'), marca('rosenbauer', 'Rosenbauer')] },
  '/industrias/hospitales/': { hermanas: [industria('hoteles', 'Sistemas contra incendio para hoteles')], servicios: [instalacion, mantenimiento, auditoria], guias: [deteccionGuia, nomGuia], marcas: [alarma, notifier, tyco, rociadores, bombas, hidrantes, tipoK] },
  '/industrias/hoteles/': { hermanas: [industria('hospitales', 'Sistemas contra incendio para hospitales')], servicios: [instalacion, mantenimiento], guias: [deteccionGuia, guia('incendios-en-cocinas-comerciales-prevencion-extintor-k', 'Incendios en cocinas comerciales y extintor tipo K')], marcas: [alarma, tyco, rociadores, bombas, hidrantes, tipoK] },
  '/industrias/refinerias-pemex/': { guias: [guia('niveles-proteccion-hazmat-epa-abc', 'Niveles de protección HAZMAT EPA A, B y C'), guia('licitaciones-equipo-contra-incendio-mexico-nom-nfpa', 'Licitaciones de equipo contra incendio')], hermanas: [industria('mineria', 'Protección contra incendio para minería')], servicios: [instalacion, servicio('capacitacion', 'Capacitación contra incendio')], marcas: [agentes, producto('hazmat', 'Equipos HAZMAT'), detectoresGas, bombas, hidrantes] },
  '/industrias/mineria/': { guias: [guia('detectores-gas-bomberos-msa-industrial-scientific-draeger', 'Detectores de gas para bomberos y brigadas')], hermanas: [industria('refinerias-pemex', 'Protección para refinerías')], servicios: [servicio('capacitacion', 'Capacitación contra incendio'), mantenimiento], marcas: [producto('herramientas-rescate', 'Herramientas de rescate'), detectoresGas] },
  '/industrias/proteccion-civil/': { guias: [guia('simulacro-incendio-stps-como-documentarlo', 'Cómo documentar un simulacro de incendio'), guia('licitaciones-equipo-contra-incendio-mexico-nom-nfpa', 'Licitaciones de equipo contra incendio'), guia('drones-para-bomberos-mexico-importancia-equipo-contra-incendio', 'Drones para bomberos en México')], hermanas: [industria('bomberos-municipales', 'Equipo para bomberos municipales')], servicios: [capacitacion, servicio('licitaciones', 'Soporte para licitaciones')], marcas: [sistemas, senalizacion, senalamientos, lamparas, botiquines, marca('dji-enterprise', 'DJI Enterprise')] },
  '/blog/tipos-de-extintores-mexico/': { hermanas: [guia('nom-002-stps-guia-completa', 'Guía NOM-002-STPS-2010')], servicios: [mantenimiento], marcas: [producto('extintores', 'Extintores para cada clase de fuego'), tipoK], guias: [co2('extintor-co2-2-3kg', 'Extintor CO₂ 2–3 kg'), co2('extintor-co2-4-5kg', 'Extintor CO₂ 4–5 kg'), co2('extintor-co2-6-8kg', 'Extintor CO₂ 6–8 kg'), co2('extintor-co2-9kg', 'Extintor CO₂ 9 kg'), co2('extintor-co2-10kg', 'Extintor CO₂ 10 kg'), co2('extintor-co2-15kg', 'Extintor CO₂ 15 kg')] },
  '/blog/nom-002-stps-guia-completa/': { hermanas: [guia('tipos-de-extintores-mexico', 'Tipos de extintores en México'), deteccionGuia], servicios: [auditoria, instalacion], industrias: [industria('brigadas-industriales', 'Cumplimiento para brigadas industriales')], marcas: [alarma, sistemas, rociadores, bombas, hidrantes, senalizacion, senalamientos, lamparas, botiquines] },
  '/blog/deteccion-alarma-supresion-nfpa-72-2001/': { hermanas: [nomGuia], servicios: [instalacion, mantenimiento], industrias: [industria('hospitales', 'Sistemas para hospitales'), industria('hoteles', 'Sistemas para hoteles')], marcas: [alarma, notifier, agentes] },
};

const normalizar = (ruta: string) => {
  const sinDominio = ruta.replace(/^https:\/\/firefighters\.mx/, '').split(/[?#]/)[0] || '/';
  return sinDominio === '/' ? '/' : `${sinDominio.replace(/\/+$/, '')}/`;
};

/**
 * Nodo de la ruta o, si no tiene uno propio, el de su ancestro más cercano dentro
 * de /productos/ (las fichas de modelo heredan el nodo de su línea o categoría:
 * productos hermanos, servicios, industrias, guías y marcas). Interlinking 2026-09-30.
 */
export function nodoDe(ruta: string): NodoRel | undefined {
  let actual = normalizar(ruta);
  if (interlinking[actual]) return interlinking[actual];
  if (!actual.startsWith('/productos/')) return undefined;
  while (actual.split('/').filter(Boolean).length > 2) {
    actual = `/${actual.split('/').filter(Boolean).slice(0, -1).join('/')}/`;
    if (interlinking[actual]) return interlinking[actual];
  }
  return undefined;
}

/* Marca del producto (campo `brand` de products.ts) → página /marcas/{slug}/.
   Sólo marcas con página propia cuyo contenido cubre esa línea; las líneas
   genéricas (PQS ABC, CO2, Red Hidráulica…) y las marcas sin página no enlazan. */
const MARCA_POR_BRAND: Record<string, { slug: string; label: string }> = {
  'MSA Safety': { slug: 'msa-safety', label: 'MSA Safety' },
  Bullard: { slug: 'bullard', label: 'Bullard' },
  'Dräger': { slug: 'drager', label: 'Dräger' },
  Kidde: { slug: 'kidde-utc', label: 'Kidde Fenwal' },
  'Kidde Fenwal': { slug: 'kidde-utc', label: 'Kidde Fenwal' },
  Cairns: { slug: 'cairns-helmets', label: 'Cairns Helmets' },
  'Tyco Viking': { slug: 'tyco-johnson-controls', label: 'Tyco / Johnson Controls' },
  'Honeywell Notifier': { slug: 'honeywell', label: 'Honeywell Notifier' },
  Honeywell: { slug: 'honeywell', label: 'Honeywell' },
  'Lion Apparel': { slug: 'lion-apparel', label: 'Lion Apparel' },
  Lion: { slug: 'lion-apparel', label: 'Lion Apparel' },
  'Globe Manufacturing': { slug: 'globe-manufacturing', label: 'Globe Manufacturing' },
  Holmatro: { slug: 'holmatro', label: 'Holmatro' },
  FLIR: { slug: 'flir-teledyne', label: 'FLIR / Teledyne' },
  'DJI Enterprise': { slug: 'dji-enterprise', label: 'DJI Enterprise' },
  Rosenbauer: { slug: 'rosenbauer', label: 'Rosenbauer' },
  Ansul: { slug: 'ansul', label: 'Ansul' },
  NAFFCO: { slug: 'naffco', label: 'NAFFCO' },
  '3M Scott': { slug: '3m-scott', label: '3M Scott' },
};
export const marcaDeBrand = (brand?: string): EnlaceRel | undefined => {
  const m = brand ? MARCA_POR_BRAND[brand] : undefined;
  return m ? { href: `/marcas/${m.slug}/`, label: m.label } : undefined;
};
export const marcasConPagina = () => [...new Set(Object.values(MARCA_POR_BRAND).map((m) => m.slug))];

export function relacionados(ruta: string): EnlaceRel[] {
  const nodo = nodoDe(ruta);
  if (!nodo) return [];
  const vistos = new Set<string>();
  return [nodo.hermanas, nodo.servicios, nodo.industrias, nodo.guias, nodo.marcas]
    .flatMap((grupo) => grupo ?? [])
    .filter((enlace) => {
      const href = normalizar(enlace.href);
      if (href === normalizar(ruta) || vistos.has(href)) return false;
      vistos.add(href);
      return true;
    });
}
