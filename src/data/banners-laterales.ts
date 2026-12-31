// Banners de la barra lateral. Cada uno lleva a una página propia del sitio;
// el titular y el apoyo salen de lo que esa página ya dice.
export interface BannerLateral {
  id: string;
  titular: string;
  apoyo: string;
  /** Palabra clave de la página de destino. */
  ancla: string;
  href: string;
  alt: string;
  /** Se comparan con la dirección de la página: primero el producto, después la ocasión. */
  producto?: RegExp;
  ocasion?: RegExp;
}

export const BANNERS: BannerLateral[] = [
  { id: 'extintores', titular: 'Un agente para cada fuego', apoyo: 'Venta, recarga y mantenimiento.', ancla: 'Extintores', href: '/productos/extintores/', alt: 'Tres extintores rojos de distinta capacidad', producto: /(?:^|-)(?:extintor|extintores|amerex|buckeye|badger|pqs|co2|tipo-k)(?=-|$)/, ocasion: /(?:^|-)(?:kidde|agente-limpio)(?=-|$)/ },
  { id: 'trajes', titular: 'Cinco marcas de trajes', apoyo: 'Con asesoría de tallaje y ficha técnica.', ancla: 'Traje de bombero', href: '/productos/trajes-bombero/', alt: 'Traje de bombero completo dentro de una estación', producto: /(?:^|-)(?:traje|trajes|globe|lion|fire-dex|morning|skold|chaqueton|lavado|1850|1851)(?=-|$)/, ocasion: /(?:^|-)(?:nfpa-1970|epp)(?=-|$)/ },
  { id: 'cascos', titular: 'Primera línea de protección', apoyo: 'Estructurales, de rescate y forestales.', ancla: 'Casco de bombero', href: '/productos/cascos-nfpa/', alt: 'Casco negro de bombero con visor sobre una banca', producto: /(?:^|-)(?:casco|cascos|gallet|bullard|cairns)(?=-|$)/ },
  { id: 'scba', titular: 'Respira con respaldo', apoyo: 'Venta y servicio técnico autorizado.', ancla: 'Respiración autónoma', href: '/productos/equipos-scba/', alt: 'Equipo de respiración autónoma con cilindro y máscara', producto: /(?:^|-)(?:scba|era|respiracion|autonoma|cilindro|drager|scott|g1)(?=-|$)/, ocasion: /(?:^|-)(?:msa)(?=-|$)/ },
  { id: 'hazmat', titular: 'Elige por agente químico', apoyo: 'Trajes encapsulados y de salpicadura.', ancla: 'Traje HAZMAT', href: '/productos/hazmat/', alt: 'Traje encapsulado amarillo contra químicos en una planta', producto: /(?:^|-)(?:hazmat|quimico|quimicos|tychem|lakeland|chemmax|altair|gas|gases)(?=-|$)/, ocasion: /(?:^|-)(?:materiales)(?=-|$)/ },
  { id: 'rescate', titular: 'Demostración en sitio', apoyo: 'Cizallas, separadores y arietes.', ancla: 'Quijadas de la vida', href: '/productos/herramientas-rescate/', alt: 'Herramientas hidráulicas de rescate frente a un auto accidentado', producto: /(?:^|-)(?:quijadas|holmatro|hurst|weber|cizalla|separador|ariete|extricacion|vehicular)(?=-|$)/, ocasion: /(?:^|-)(?:rescate)(?=-|$)/ },
  { id: 'camaras', titular: 'Buscar y encontrar', apoyo: 'FLIR, MSA y Bullard, con demostración.', ancla: 'Cámara térmica para bomberos', href: '/productos/camaras-termicas/', alt: 'Cámara térmica de mano con la imagen de calor en pantalla', producto: /(?:^|-)(?:camara|camaras|termica|termicas|flir|tic|evolution)(?=-|$)/, ocasion: /(?:^|-)(?:busqueda)(?=-|$)/ },
  { id: 'mangueras', titular: 'Un conjunto que coincide', apoyo: 'Mismo diámetro, rosca y caudal.', ancla: 'Mangueras y boquillas', href: '/productos/mangueras-boquillas-conexiones/', alt: 'Mangueras, boquillas y válvulas sobre una mesa de trabajo', producto: /(?:^|-)(?:manguera|mangueras|boquilla|boquillas|valvula|valvulas|monitor|monitores|storz|siamesa|adaptador|hidrante|hidrantes|dixon|elkhart)(?=-|$)/, ocasion: /(?:^|-)(?:conexion|conexiones)(?=-|$)/ },
  { id: 'sistemas', titular: 'El expediente que te piden', apoyo: 'Rociadores, detección y agente limpio.', ancla: 'Sistemas contra incendio', href: '/productos/sistemas-ci/', alt: 'Técnico instala una red de rociadores desde una plataforma', producto: /(?:^|-)(?:rociador|rociadores|sistema|sistemas|supresion|fm-200|novec|viking|tyco|notifier|bomba|bombas|alarma|deteccion|nfpa-13|nfpa-72|nfpa-20|humo|fotoelectrico|sirena)(?=-|$)/, ocasion: /(?:^|-)(?:instalacion)(?=-|$)/ },
  { id: 'emergencia', titular: 'Encuentra la salida', apoyo: 'Señales, lámparas y botiquines.', ancla: 'Señalización y emergencia', href: '/productos/senalizacion-emergencia/', alt: 'Señal de salida, lámpara de emergencia y botiquín junto a una puerta', producto: /(?:^|-)(?:senal|senales|senalizacion|dea|desfibrilador|zoll|heartstart|botiquin|lampara|letrero|evacuacion|primeros-auxilios|brady)(?=-|$)/, ocasion: /(?:^|-)(?:auditoria-seguridad)(?=-|$)/ },
  { id: 'forestal', titular: 'Equipo para la línea de fuego', apoyo: 'Herramienta, bomba de mochila y ropa.', ancla: 'Equipo para incendio forestal', href: '/productos/equipo-forestal/', alt: 'Herramientas forestales y bomba de mochila en el bosque', producto: /(?:^|-)(?:forestal|forestales|pulaski|mcleod|wildland|indian|wildfire)(?=-|$)/ },
  { id: 'drones', titular: 'La emergencia desde el aire', apoyo: 'Con capacitación de piloto incluida.', ancla: 'Dron con cámara térmica', href: '/productos/drones-emergencia/', alt: 'Dron con cámara sobre una planta industrial en emergencia', producto: /(?:^|-)(?:dron|drones|dji|matrice|mavic|dock|afac)(?=-|$)/ },
  { id: 'mantenimiento', titular: 'Tu equipo, siempre listo', apoyo: 'Extintores, SCBA, hidráulicos y EPP.', ancla: 'Mantenimiento contra incendio', href: '/servicios/mantenimiento/', alt: 'Técnico da servicio a un extintor rojo en el taller', producto: /(?:^|-)(?:mantenimiento|recarga|inspeccion|prueba|pruebas|hidrostatica|calibracion|nom-154)(?=-|$)/ },
  { id: 'capacitacion', titular: 'Entrena con fuego real', apoyo: 'En tu planta, estación o campo.', ancla: 'Capacitación contra incendio', href: '/servicios/capacitacion/', alt: 'Bomberos entrenan con manguera frente a un fuego controlado', producto: /(?:^|-)(?:capacitacion|brigada|brigadas|curso|cursos|simulacro|dc-3|stps|nom-002|academia)(?=-|$)/ },
  { id: 'licitaciones', titular: 'Los detalles que la ganan', apoyo: 'Fichas, cartas y junta de aclaraciones.', ancla: 'Soporte para licitaciones', href: '/servicios/licitaciones/', alt: 'Casco, planos y documentos de una licitación sobre un escritorio', producto: /(?:^|-)(?:licitacion|licitaciones|gobierno|compras|fasp)(?=-|$)/, ocasion: /(?:^|-)(?:municipal|proveedor|equipar)(?=-|$)/ },
];

/** Páginas breves donde la barra ya rebasa al texto: otro bloque solo alargaría el hueco. */
const SIN_BANNER = new Set([
  '/productos/extintores/kidde-pro-340-pro-5mp-1',
  '/productos/extintores/kidde-auto-5-m5g-extintor-para-auto',
  '/productos/extintores/kidde-pro-460-pro-10mp-1',
]);

const limpia = (ruta: string) => ruta.replace(/#.*$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/';

/** Primero por producto y después por ocasión; si ninguno coincide, reparte según la dirección. Nunca enlaza a la página actual. */
export function elegirBanner(ruta: string, excluir: string[] = []): BannerLateral | undefined {
  const actual = limpia(ruta);
  if (SIN_BANNER.has(actual)) return undefined;
  const fuera = new Set([actual, ...excluir.map(limpia)]);
  const libres = BANNERS.filter((b) => !fuera.has(limpia(b.href)));
  const slug = actual.split('/').pop() ?? '';
  const suma = [...actual].reduce((t, c) => t + c.charCodeAt(0), 0);
  // Entre varios productos gana el que se nombra antes en la dirección.
  const nombrado = libres
    .map((b) => ({ b, en: b.producto ? slug.search(b.producto) : -1 }))
    .filter((x) => x.en >= 0)
    .sort((x, y) => x.en - y.en)[0]?.b;
  return nombrado ?? libres.find((b) => b.ocasion?.test(slug)) ?? libres[suma % libres.length];
}
