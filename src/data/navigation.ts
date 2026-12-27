export interface NavItem {
  label: string;
  href: string;
  description?: string;   // subtítulo opcional (para mega-menu o tooltips)
  children?: NavItem[];   // soporta hasta 3 niveles
  /** 'directorio' = registros de terceros. El header lo separa visualmente de la tienda. */
  zona?: 'tienda' | 'directorio';
  /**
   * Texto del enlace a la página principal de la sección dentro de su panel
   * (el disparador del menú es un botón, así que el hub se enlaza aquí).
   * Si el último hijo ya apunta al hub, su etiqueta se usa en su lugar.
   */
  hubLabel?: string;
}

export const navigation: { main: NavItem[] } = { main: [
  {
    label: "Productos",
    href: "/productos",
    children: [
      {
        label: "Extintores",
        href: "/productos/extintores",
        description: "PQS ABC · CO₂ · Especializados · Sobre Ruedas",
        children: [
          { label: "PQS ABC",          href: "/productos/extintores/pqs-abc",        description: "NOM-100-STPS · 1 a 12 kg · A·B·C" },
          { label: "CO₂",             href: "/productos/extintores/co2",            description: "NOM-102-STPS · Sin residuo · Clase C" },
          { label: "Tipo K",          href: "/productos/extintores/extintor-tipo-k", description: "Acetato de potasio · Clase K · 6 L y 9 L" },
          { label: "Especializados",   href: "/productos/extintores/especializados", description: "Agua · AFFF · Tipo K · FM-200" },
          { label: "Sobre Ruedas",     href: "/productos/extintores/sobre-ruedas",   description: "25 a 125 kg · Industrial · Aeronáutico" },
        ],
      },
      {
        label: "Sistemas Contra Incendio",
        href: "/productos/sistemas-ci",
        description: "Tyco Viking · Notifier · Kidde Fenwal · Red Hidráulica",
        children: [
          { label: "Alarma contra incendio", href: "/productos/sistemas-ci/alarma-contra-incendio", description: "Detección y alarma NFPA 72" },
          { label: "Rociadores contra incendio", href: "/productos/sistemas-ci/rociadores-contra-incendio", description: "Rociadores automáticos NFPA 13" },
          { label: "Bombas contra incendio", href: "/productos/sistemas-ci/bombas-contra-incendio", description: "Bombas eléctrica, diésel y jockey NFPA 20" },
          { label: "Hidrantes contra incendio", href: "/productos/sistemas-ci/hidrantes-contra-incendio", description: "Red de hidrantes y gabinetes NFPA 14" },
          { label: "Tyco Viking",          href: "/productos/sistemas-ci/tyco-viking",          description: "NFPA 13 · rociadores UL/FM · Viking EC" },
          { label: "Honeywell Notifier",   href: "/productos/sistemas-ci/honeywell-notifier",   description: "NFPA 72 · detección · NFS2-3030" },
          { label: "Kidde Fenwal",         href: "/productos/sistemas-ci/fm200-novec",          description: "NFPA 2001 · FM-200 · Novec 1230" },
          { label: "Red Hidráulica",       href: "/productos/sistemas-ci/red-hidraulica",       description: "NFPA 20 · bombas UL/FM · gabinetes CI" },
        ],
      },
      {
        label: 'Detectores de humo',
        href: '/productos/detectores-de-humo',
        description: 'Kidde · autónomos · humo y humo/CO',
      },
      {
        label: 'Desfibriladores (DEA)',
        href: '/productos/desfibriladores',
        description: 'ZOLL · Philips · Mindray · Powerheart',
        children: [
          { label: 'ZOLL AED Plus', href: '/productos/desfibriladores/zoll-aed-plus', description: 'Real CPR Help · IP55' },
          { label: 'ZOLL AED 3', href: '/productos/desfibriladores/zoll-aed-3', description: 'Modo infantil · RapidShock' },
          { label: 'Philips HeartStart FRx', href: '/productos/desfibriladores/philips-heartstart-frx', description: 'SMART Pads II · IP55' },
          { label: 'Mindray BeneHeart C1A', href: '/productos/desfibriladores/mindray-beneheart-c1a', description: 'Automático o semiautomático' },
          { label: 'ZOLL Powerheart G5', href: '/productos/desfibriladores/zoll-powerheart-g5', description: 'Intellisense CPR · IP55' },
        ],
      },
      {
        label: 'Señalización y Emergencia',
        href: '/productos/senalizacion-emergencia',
        description: 'Señalamientos, lámparas de emergencia y botiquines',
        children: [
          { label: 'Señalamientos de seguridad', href: '/productos/senalizacion-emergencia/senalamientos-de-seguridad', description: 'NOM-026-STPS-2008 · NOM-003-SSPC-2011' },
          { label: 'Lámparas de emergencia', href: '/productos/senalizacion-emergencia/lamparas-de-emergencia', description: 'UL 924 · NFPA 101' },
          { label: 'Botiquines de primeros auxilios', href: '/productos/senalizacion-emergencia/botiquines-primeros-auxilios', description: 'ANSI/ISEA Z308.1' },
        ],
      },
      {
        label: "Trajes para Bomberos",
        href: "/productos/trajes-bombero",
        description: "Globe, Lion, Honeywell, Fire-Dex, Sköld",
        children: [
          { label: "Globe Manufacturing", href: "/productos/trajes-bombero/globe-manufacturing", description: "NFPA 1970 — 6 modelos" },
          { label: "Lion Apparel",          href: "/productos/trajes-bombero/lion-apparel",          description: "NFPA 1970 + 1977 — V-Force®" },
          { label: "Morning Pride", href: "/productos/trajes-bombero/honeywell-morning-pride", description: "NFPA 1970 · 2112 · CBRN" },
          { label: "Fire-Dex",               href: "/productos/trajes-bombero/fire-dex",               description: "TECGEN® · el más ligero" },
          { label: "Sköld Safety",           href: "/productos/trajes-bombero/skold",                 description: "Fabricación mexicana · 5 líneas" },
        ],
      },
      {
        label: 'Botas, guantes y capuchas',
        href: '/productos/epp-bombero',
        description: 'Lion · Globe MSA · Council Tool · NFPA 1970',
        children: [
          { label: 'Hacha Council Tool FE6-36', href: '/productos/epp-bombero/council-tool-fe6-36', description: 'Entrada forzada · 6 lb' },
          { label: 'Barra Council Tool HAL1P30', href: '/productos/epp-bombero/council-tool-hal1p30', description: 'Halligan · 30 pulgadas' },
        ],
      },
      {
        label: "Cascos NFPA",
        href: "/productos/cascos-nfpa",
        description: "MSA, Bullard, Cairns",
        children: [
          { label: "MSA Gallet", href: "/productos/cascos-nfpa/msa-gallet", description: "F1 XF · cascos estilo jet EN 443" },
          { label: "Bullard",    href: "/productos/cascos-nfpa/bullard",    description: "USTM · ala completa · NFPA 1970" },
          { label: "Cairns",     href: "/productos/cascos-nfpa/cairns",     description: "N6A Houston · cuero · NFPA 1970" },
          { label: 'Dräger HPS 7000', href: '/productos/cascos-nfpa/drager-hps-7000', description: 'EN 443 · casco integral' },
        ],
      },
      {
        label: "Equipos SCBA",
        href: "/productos/equipos-scba",
        description: "MSA G1, Dräger, 3M Scott",
        children: [
          { label: "MSA G1",                href: "/productos/equipos-scba/msa-g1",       description: "EOSTI · telemetría ICM · NFPA 1970" },
          { label: "Dräger PSS 7000",       href: "/productos/equipos-scba/drager-pss",   description: "Arnés ergonómico · EN 137 + NFPA" },
          { label: "3M Scott Air-Pak X3 Pro", href: "/productos/equipos-scba/scott-air-pak", description: "NFPA 1970 (2025) · SEI · NIOSH" },
        ],
      },
      {
        label: "Herramientas de Rescate",
        href: "/productos/herramientas-rescate",
        description: "Holmatro, Hurst, Weber Rescue",
        children: [
          { label: "Holmatro",           href: "/productos/herramientas-rescate/holmatro",     description: "Pentheon batería · Combi-Tool" },
          { label: "Hurst Jaws of Life", href: "/productos/herramientas-rescate/hurst",        description: "eDRAULIC · el inventor del rescate" },
          { label: "Weber Rescue",       href: "/productos/herramientas-rescate/weber-rescue", description: "E-FORCE · ingeniería alemana" },
        ],
      },
      {
        label: 'Rescate vertical y técnico',
        href: '/productos/rescate-vertical',
        description: 'Petzl · CMC · Ferno · cuerda, descenso y camillas',
      },
      {
        label: 'Mangueras, boquillas y conexiones',
        href: '/productos/mangueras-boquillas-conexiones',
        description: 'Akron · Dixon · válvulas, siamesas y adaptadores',
      },
      {
        label: 'Equipo para incendio forestal',
        href: '/productos/equipo-forestal',
        description: 'Council Tool · Truper · Indian · EPP forestal',
      },
      {
        label: "Cámaras Térmicas",
        href: "/productos/camaras-termicas",
        description: "FLIR, MSA Evolution, Bullard",
        children: [
          { label: "FLIR",          href: "/productos/camaras-termicas/flir",          description: "K-Series · FSX · NFPA 1930" },
          { label: "MSA Evolution", href: "/productos/camaras-termicas/msa-evolution",  description: "Integración G1 · manos libres" },
          { label: "Bullard TXS",   href: "/productos/camaras-termicas/bullard-txs",    description: "Interfaz intuitiva · montaje casco" },
        ],
      },
      {
        label: "HAZMAT y detección de gases",
        href: "/productos/hazmat",
        description: "Trajes Tychem · Lakeland · Kappler · detectores MSA y Dräger",
        children: [
          { label: "DuPont Tychem",       href: "/productos/hazmat/dupont-tychem",     description: "NFPA 1990 · Nivel A encapsulado · Tychem 10000" },
          { label: "Lakeland Industries", href: "/productos/hazmat/lakeland-chemmax",  description: "ChemMax · Interceptor Plus · Pyrolon CRFR" },
          { label: "MSA Safety",          href: "/productos/hazmat/msa-deteccion",     description: "Altair · multi-gas · ATEX · espacio confinado" },
          { label: "Detectores de gas",   href: "/productos/hazmat/detectores-de-gas", description: "Personales · monogás · multigás" },
          { label: "Kappler",             href: "/productos/hazmat/kappler",           description: "Zytron 500 CBRN · Frontline FR · kits Nivel B" },
        ],
      },
      { label: "Drones de Emergencia",       href: "/productos/drones-emergencia",      description: "ISR, búsqueda y rescate" },
      { label: "Marcas y fabricantes",         href: "/marcas",                           description: "Distribuidor autorizado · 20+ fabricantes" },
      { label: "Catálogo completo de equipo para bomberos ", href: "/productos" },
    ],
  },
  {
    label: "Servicios",
    href: "/servicios",
    hubLabel: "Servicios contra incendio",
    children: [
      { label: "Capacitación Certificada",   href: "/servicios/capacitacion",           description: "NFPA, NOM-002, brigadas" },
      { label: "Mantenimiento y Recarga",    href: "/servicios/mantenimiento",          description: "NFPA 1850, extintores" },
      { label: "Recarga de Extintores",      href: "/servicios/recarga-de-extintores",  description: "NOM-154, prueba hidrostática" },
      { label: "Mantenimiento de SCBA",      href: "/servicios/mantenimiento-scba",     description: "Prueba de flujo y cilindros" },
      { label: "Mantenimiento de Sistemas",  href: "/servicios/mantenimiento-sistemas-contra-incendio", description: "Rociadores, bombas y alarma" },
      { label: "Lavado de Trajes",           href: "/servicios/lavado-inspeccion-trajes-bombero", description: "Lavado e inspección NFPA 1850" },
      { label: "Calibración de Detectores",  href: "/servicios/calibracion-detectores-de-gas", description: "Gas patrón, prueba y registro" },
      { label: "Ingeniería Contra Incendio", href: "/servicios/ingenieria-contra-incendio", description: "Memoria de cálculo y planos" },
      { label: "Instalación Sistemas CI",    href: "/servicios/instalacion-sistemas-ci",description: "Diseño e instalación" },
      { label: "Auditoría NOM-002",          href: "/servicios/auditoria-seguridad",    description: "Diagnóstico y cumplimiento" },
      { label: "Brigadas Empresariales",     href: "/servicios/brigadas-empresariales", description: "Formación y equipamiento" },
      { label: "Soporte para Licitaciones",  href: "/servicios/licitaciones",           description: "Fichas técnicas y manifiestos" },
    ],
  },
  {
    label: "Industrias",
    href: "/industrias",
    hubLabel: "Todas las industrias",
    children: [
      { label: "Bomberos Municipales",       href: "/industrias/bomberos-municipales" },
      { label: "Brigadas Industriales",      href: "/industrias/brigadas-industriales" },
      { label: "Aeropuertos ARFF",           href: "/industrias/aeropuertos-arff" },
      { label: "Hospitales",                 href: "/industrias/hospitales" },
      { label: "Hoteles",                    href: "/industrias/hoteles" },
      { label: "Refinerías PEMEX",           href: "/industrias/refinerias-pemex" },
      { label: "Minería",                    href: "/industrias/mineria" },
      { label: "Protección Civil",           href: "/industrias/proteccion-civil" },
    ],
  },
  { label: "Blog", href: "/blog" },
  {
    label: "Empresa",
    href: "/empresa",
    children: [
      { label: "La empresa",                 href: "/empresa" },
      { label: "Nosotros",                   href: "/nosotros" },
      { label: "Certificaciones",            href: "/certificaciones" },
      { label: "Cobertura en los 32 estados", href: "/cobertura" },
      { label: "Red de distribuidores",       href: "/distribuidores" },
      { label: "Cotizar equipo",             href: "/cotizacion" },
      { label: "Contacto",                   href: "/contacto" },
    ],
  },
  { label: "Precios", href: "/precios" },
  { label: "Licitaciones", href: "/licitaciones" },
  {
    label: "Directorio",
    href: "/directorio",
    zona: "directorio",
    hubLabel: "Todo el directorio",
    description: "Empresas del sector y estaciones de bomberos",
    children: [
      { label: "Portada del directorio", href: "/directorio", description: "Empresas del sector y estaciones de bomberos" },
      {
        label: "Empresas del sector",
        href: "/empresas",
        description: "Fichas de terceros · 5 giros · 32 estados",
        children: [
          { label: "Venta de equipo y EPP",        href: "/empresas/venta-equipo",  description: "Distribuidores de equipo para bomberos y EPP" },
          { label: "Extintores",                   href: "/empresas/extintores",    description: "Venta, recarga y mantenimiento" },
          { label: "Sistemas contra incendio",     href: "/empresas/sistemas-ci",   description: "Ingeniería e instalación NFPA" },
          { label: "Capacitación y consultoría",   href: "/empresas/capacitacion",  description: "Brigadas, DC-3, NOM-002" },
          { label: "Ciudad de México",             href: "/empresas/estado/ciudad-de-mexico", description: "Todas las empresas de CDMX" },
          { label: "Estado de México",             href: "/empresas/estado/estado-de-mexico", description: "Todas las empresas del Edomex" },
          { label: "Jalisco",                      href: "/empresas/estado/jalisco",  description: "Todas las empresas de Jalisco" },
          { label: "Nuevo León",                   href: "/empresas/estado/nuevo-leon", description: "Todas las empresas de NL" },
          { label: "Registrar o reclamar ficha",   href: "/empresas/registro",      description: "Alta básica gratuita" },
          { label: "Directorio completo de empresas ", href: "/empresas" },
        ],
      },
      {
        label: "Estaciones de bomberos",
        href: "/estaciones",
        description: "Directorio nacional · 32 estados",
        children: [
          { label: "Estaciones de Bomberos",  href: "/estaciones",            description: "Todas las estaciones del país" },
          { label: "Ciudad de México",        href: "/estaciones/ciudad-de-mexico", description: "HCBCDMX + AICM + cuarteles" },
          { label: "Jalisco",                 href: "/estaciones/jalisco",    description: "GDL, ZMG y municipios" },
          { label: "Nuevo León",              href: "/estaciones/nuevo-leon", description: "Monterrey y ZMM" },
          { label: "Estado de México",        href: "/estaciones/estado-de-mexico", description: "Toluca, Naucalpan, Ecatepec" },
          { label: "Estaciones de bomberos en los 32 estados ", href: "/estaciones" },
        ],
      },
    ],
  },
] };
