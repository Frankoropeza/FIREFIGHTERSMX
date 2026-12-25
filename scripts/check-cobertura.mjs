// Contrato comercial FFS-C1, 2026-12-25. Se comprueba el HTML entregado, incluido el modo en pausa.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';
import { SITE, CONTACTO_DIRECTO_ACTIVO, TELEFONO_ACTIVO, DOMICILIO_VERIFICADO } from '../src/config/site.ts';
import { estados } from '../src/data/estados.ts';

const raiz = join(process.argv[2] ?? 'dist', 'cobertura');
function leer(ruta) {
  const doc = parse(readFileSync(join(raiz, ruta, 'index.html'), 'utf8'));
  // Incluye tanto el texto visible como los bloques JSON-LD de la cabecera.
  assert.doesNotMatch(texto(doc), /\b(?:a|de)\s+el\s+Estado\b/iu, `Contracción incorrecta en /cobertura/${ruta}`);
  return doc;
}
const nodos = n => [n, ...(n.childNodes ?? []).flatMap(nodos)];
const attr = (n, k) => n.attrs?.find(a => a.name === k)?.value;
const texto = n => n.nodeName === '#text' ? n.value : (n.childNodes ?? []).map(texto).join(' ').replace(/\s+/g,' ').trim();
const principal = doc => nodos(nodos(doc).find(n => n.tagName === 'main'));
const indice = principal(leer(''));
const prohibidos = /por confirmar|consultar empresas|el directorio registra|\bDF\b|delegacionales|más de 20 estaciones|Toyota|AHMSA|Pajaritos|Carlos A\. Madrazo|huracán Otis|entrega garantizada|certificad[oa]s? por NFPA|(?:visita|diagnóstico) (?:gratis|gratuit[oa])|seguro de envío incluido|años de garantía|nuestra sucursal|nuestra bodega|unidades móviles|registro STPS|vigencia de dictamen|en menos de \d+ horas|mayor (?:densidad|superficie forestal|número de municipios)/i;
assert.equal(readdirSync(raiz,{withFileTypes:true}).filter(d=>d.isDirectory()).length,32);
for (const {slug,nombre} of estados) {
  const doc = leer(slug);
  const main = principal(doc);
  const contenido = texto(main[0]);
  const exigir = (ok, mensaje) => assert.ok(ok, slug + ' · ' + mensaje);
  const tarjeta = indice.find(n => n.tagName === 'li' && nodos(n).some(a => attr(a,'class')?.includes('cb-name') && attr(a,'href') === `/cobertura/${slug}/`));
  exigir(tarjeta,'ficha enlazada desde el índice');
  const esperado = slug === 'estado-de-mexico' ? 'Zona metropolitana: 24–48 horas. Resto del estado: 2–3 días hábiles.' :
    slug === 'ciudad-de-mexico' ? '24–48 horas' :
    ['queretaro','guanajuato','puebla','hidalgo','morelos'].includes(slug) ? '2–3 días hábiles' : '3–5 días hábiles';
  for (const conjunto of [main,nodos(tarjeta)]) {
    exigir(texto(conjunto.find(n=>attr(n,'data-plazo') !== undefined)) === esperado,'plazo de envío');
  }
  const form = main.find(n => attr(n,'data-wa-form') !== undefined);
  exigir(form && attr(form,'method') === 'GET','formulario GET');
  const campos = nodos(form);
  const opciones = nodos(campos.find(n => attr(n,'name') === 'estado')).filter(n=>n.tagName === 'option');
  exigir(opciones.length === 32 && opciones.filter(n=>attr(n,'selected') !== undefined).length === 1 && opciones.some(n=>attr(n,'value')===slug && texto(n)===nombre && attr(n,'selected') !== undefined),'estado preseleccionado');
  for (const campo of ['municipio','servicio']) exigir(campos.some(n=>attr(n,'name')===campo),'campo '+campo);
  for (const palabra of ['venta','envío','instalación','capacitación','mantenimiento','en existencia']) exigir(contenido.toLowerCase().includes(palabra),palabra);
  for (const grupo of [indice,main]) {
    const contacto = texto(grupo.find(n=>n.tagName==='address'));
    for (const valor of [SITE.email,SITE.hours,...(TELEFONO_ACTIVO?[SITE.phone]:[]),...(DOMICILIO_VERIFICADO?[SITE.address.street]:[])]) exigir(contacto.includes(valor),'contacto '+valor);
  }
  exigir(!prohibidos.test(contenido),'afirmación fuera de DATOS');
  const perfil = main.filter(n=>n.tagName === 'section').map(texto).join(' ');
  const geografico = { 'ciudad-de-mexico': /Felipe Ángeles|AIFA/i, tlaxcala:/Texmelucan/i, sinaloa:/Guaymas/i,colima:/segundo puerto/i,jalisco:/clase K/i };
  exigir(!geografico[slug]?.test(perfil),'dato geográfico o técnico');
  if (!CONTACTO_DIRECTO_ACTIVO) exigir(!nodos(doc).some(n=>['href','action'].some(k=>/^(?:tel:|https?:\/\/(?:wa\.me|api\.whatsapp\.com))/.test(attr(n,k)??''))),'contacto en pausa');
}
assert.doesNotMatch(texto(indice[0]),prohibidos);
console.log('Cobertura: índice y 32 fichas con plazo, estado, servicios, formulario y contacto verificados.');
