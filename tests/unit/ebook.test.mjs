import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { renderEbook } from '../../build/ebook.mjs';
import { loadSiteData } from '../../build/site-data.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const template = fs.readFileSync(new URL('../../build/template.html', import.meta.url), 'utf8');

function render(setup) {
  const context = loadSiteData(root);
  if (setup) {
    setup(context);
    context.linkTree();
  }
  return renderEbook({ root, site: 'https://example.invalid/', template, iconVersion: 'test', context });
}

test('il generatore conserva una scheda per ogni componente incluso', () => {
  const { ORDER, pathTo } = loadSiteData(root);
  const included = [...ORDER].filter(id => !pathTo(id).some(part => part === 'i8086' || part === 'alu86-mux'));
  const html = render();
  const ids = [...html.matchAll(/<article\b[^>]*\bid="parte-([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(ids.sort(), included.sort());
  assert.doesNotMatch(html, /808[68]|80c8[68]|\bx86-[a-z]/i);
  assert.match(html, /Sequenza di accensione/);
  assert.match(html, /Lettura, decodifica ed esecuzione/);
});

test('una modifica al catalogo si riflette sia nell’indice sia nel testo', () => {
  function withExample(context, name, what) {
    context.def('scheda-test', { name, what, parent: 'ram', level: 3,
      short: 'Una scheda di esempio.', does: 'Esegue un controllo.', why: 'Verifica la generazione.' });
  }
  const added = render(context => withExample(context, 'Nome iniziale', 'Descrizione iniziale'));
  assert.match(added, /href="#parte-scheda-test">Nome iniziale<\/a>/);
  assert.match(added, /id="parte-scheda-test"[\s\S]*?<p>Descrizione iniziale<\/p>/);

  const changed = render(context => withExample(context, 'Nome aggiornato', 'Descrizione aggiornata'));
  assert.match(changed, /href="#parte-scheda-test">Nome aggiornato<\/a>/);
  assert.match(changed, /id="parte-scheda-test"[\s\S]*?<p>Descrizione aggiornata<\/p>/);
  assert.doesNotMatch(changed, /Nome iniziale|Descrizione iniziale/);
  assert.doesNotMatch(render(), /parte-scheda-test/);
});
