// Prueba de navegador sobre una vista local ya compilada. Usa el Playwright instalado
// para QA (NODE_PATH si es global) sin incorporarlo al paquete del sitio.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const base = new URL(process.argv[2]);
assert.ok(['localhost', '127.0.0.1', '[::1]'].includes(base.hostname), 'Se requiere una vista local');
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  await page.goto(new URL('/cobertura/', base).href);
  const filtro = page.getByRole('searchbox');
  for (const [consulta, esperado] of [['MEXICO', 2], ['guadalajara', 1], ['', 32], ['entidad-inexistente', 0]]) {
    await filtro.fill(consulta);
    assert.equal(await page.locator('.cb-card:visible').count(), esperado, 'Tarjetas visibles para ' + consulta);
    if (!esperado) assert.match(await page.getByRole('status').innerText(), /Sin resultados/);
    console.log(`${consulta || '(vacío)'}: ${esperado} tarjetas visibles`);
  }
} finally {
  await browser.close();
}
