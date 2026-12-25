export const SITE = {
  name:        'INPROSEG',
  // Lema de la marca (Frank 2026-10-03). Va junto al nombre en el contenido visible.
  lema:        'Ingeniería, Protección y Seguridad Integral',
  // Nombre para TÍTULOS/DESCRIPCIONES META y datos estructurados (SERP). Decisión de Frank
  // 2026-10-03: marca INPROSEG («Ingeniería, Protección y Seguridad Integral») sustituye a VIGILES
  // en el contenido visible; títulos meta, meta descriptions y datos estructurados conservan FIREFIGHTERS MX.
  metaName:    'FIREFIGHTERS MX',
  shortName:   'INPROSEG',
  // Experiencia en el mercado: «más de 45 años». Confirmado por Frank Oropeza el 2026-10-03
  // (sustituye los «35 años» del 2026-09-30 y los «15 años» del 2026-09-15).
  experienceYears: 45,
  // Identidad híbrida (2026-10-03): INPROSEG vende y distribuye equipo
  // (la tienda) y además publica el directorio nacional de empresas y estaciones.
  tagline:     'Venta y distribución de equipo para bomberos y equipo contra incendio en México',
  description: 'Distribuidor de equipo para bomberos y equipo contra incendio en México: trajes, SCBA, cascos, extintores y sistemas contra incendio, con envíos a los 32 estados. Incluye el directorio nacional de empresas y estaciones de bomberos.',
  url:         'https://firefighters.mx',
  // Teléfono, WhatsApp y correo: INPROSEG, confirmados por Frank Oropeza el 2026-10-03
  // (sustituyen 55 1005 4323 y firefightersmx50@gmail.com del 2026-09-15). El valor de la
  // plantilla ('55 1234-5678') era falso y no debe volver.
  phone:       '55 6932 5015',
  phoneE164:   '+525569325015',
  email:       'inprosegfire@gmail.com',
  whatsapp:    '525569325015', // WhatsApp confirmado por Frank 2026-10-03
  hours:       'Lun–Vie 8–18 h · Sáb 9–14 h', // confirmado por Frank 2026-09-15
  // Domicilio confirmado por Frank Oropeza el 2026-09-15 (oficinas y operación).
  // El valor de la plantilla ('Av. Baja California 255, Condesa') era falso y
  // sigue bloqueado por scripts/verificar-claims.mjs (F-01).
  address: {
    street:     'Av. Homero 229, Piso 5',
    colonia:    'Polanco V Sección',
    delegacion: 'Miguel Hidalgo',
    postalCode: '11560',
    city:       'Ciudad de México',
    country:    'MX',
    full:       'Av. Homero 229, Piso 5, Polanco V Sección, Miguel Hidalgo, 11560 Ciudad de México, CDMX',
  },
  // ️ REDES SIN VERIFICAR — ver REDES_VERIFICADAS abajo.
  // Verificación 2026-09-05: LinkedIn, YouTube y X responden 404; Facebook e
  // Instagram renderizan "contenido/perfil no disponible". Ninguno de los cinco
  // existe. Se vacían para no emitir `sameAs` hacia URLs muertas.
  social: {
    facebook:  '',
    instagram: '',
    linkedin:  '',
    youtube:   '',
    twitter:   '',
  },
  locale: 'es-MX',
} as const;

/**
 * ️ INTERRUPTOR DE CONTACTO DIRECTO
 * ----------------------------------
 * En `false` el sitio NO publica teléfono ni WhatsApp en ningún lado:
 * ni texto visible, ni links `tel:`/`wa.me`, ni `telephone` en JSON-LD.
 * Todos los CTA caen a correo / formulario.
 *
 * Para activarlo cuando Frank entregue el número REAL:
 *   1. Llenar `phone`, `phoneE164` y `whatsapp` en SITE con el número verificado.
 *   2. Cambiar esta constante a `true`.
 * (Mismo patrón ya probado en FIESTAENCASA.)
 */
export const CONTACTO_DIRECTO_ACTIVO = true; // WhatsApp 55 6932 5015 confirmado 2026-10-03

/**
 * Teléfono publicado (texto visible, enlaces `tel:` y `telephone` en JSON-LD).
 * El número se confirmó el 2026-09-15. La pausa general suspende ambos canales.
 */
// FFS-C1 · D11: la pausa de contacto directo también apaga las llamadas.
export const TELEFONO_ACTIVO = CONTACTO_DIRECTO_ACTIVO;

/**
 * ️ INTERRUPTOR DE DOMICILIO
 * En `false` el sitio NO publica domicilio: ni en el footer, ni en /contacto,
 * ni en `address` del JSON-LD (Organization y LocalBusiness).
 * Para activarlo: llenar `SITE.address` con el domicilio real y poner `true`.
 */
export const DOMICILIO_VERIFICADO = true;

/**
 * ️ INTERRUPTOR DE REDES SOCIALES
 * En `false` el sitio NO publica perfiles sociales: ni iconos en el footer, ni
 * `sameAs` en el JSON-LD. Para activarlo: llenar `SITE.social` con los perfiles
 * que existan y poner `true`. `sameAs` filtra los vacíos aunque esté en `true`.
 */
export const REDES_VERIFICADAS = false;

/** Canal de contacto directo, para textos visibles («Cotizar por {CANAL_CONTACTO}») */
export const CANAL_CONTACTO = CONTACTO_DIRECTO_ACTIVO ? 'WhatsApp' : 'correo';

/** Etiqueta del CTA principal de contacto */
export const CTA_CONTACTO = CONTACTO_DIRECTO_ACTIVO
  ? 'Escríbenos por WhatsApp'
  : 'Escríbenos por correo';

/**
 * Enlace de WhatsApp SIN redirección. `https://wa.me/<num>` responde 302 a
 * `https://api.whatsapp.com/send/?phone=<num>&...` (medido 2026-09-16); Ahrefs
 * contó ~70 páginas «con enlaces a redirección» por eso. Todo enlace de
 * WhatsApp del sitio se arma aquí; los scripts de formulario usan
 * WHATSAPP_API_BASE con el mismo formato.
 */
export const WHATSAPP_API_BASE = 'https://api.whatsapp.com/send/?phone=';
export function whatsappLink(msg?: string, num: string = SITE.whatsapp): string {
  if (!CONTACTO_DIRECTO_ACTIVO) return `mailto:${SITE.email}?body=${encodeURIComponent(msg ?? '')}`;
  const base = `${WHATSAPP_API_BASE}${num}`;
  return msg ? `${base}&text=${encodeURIComponent(msg)}` : base;
}

/** Genera URL de WhatsApp con mensaje pre-llenado (o mailto si no hay contacto directo) */
export function whatsappUrl(msg: string): string {
  return CONTACTO_DIRECTO_ACTIVO
    ? whatsappLink(msg)
    : `mailto:${SITE.email}?subject=${encodeURIComponent('Cotización — INPROSEG')}&body=${encodeURIComponent(msg)}`;
}

/**
 * Contacto con asunto propio. Usar SIEMPRE que el motivo no sea una cotización
 * (alta en el directorio, corrección de datos, consulta editorial): whatsappUrl()
 * fuerza el asunto "Cotización" y en /estaciones eso era una promesa falsa.
 */
export function contactoUrl(asunto: string, msg: string): string {
  return CONTACTO_DIRECTO_ACTIVO
    ? whatsappLink(msg)
    : `mailto:${SITE.email}?subject=${encodeURIComponent(`${asunto} — INPROSEG`)}&body=${encodeURIComponent(msg)}`;
}

/** Link de teléfono (o mailto si no hay contacto directo) */
export function telUrl(): string {
  return TELEFONO_ACTIVO ? `tel:${SITE.phoneE164}` : `mailto:${SITE.email}`;
}
