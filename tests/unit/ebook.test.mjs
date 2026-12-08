import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { renderEbook } from '../../build/ebook.mjs';
import { loadSiteData } from '../../build/site-data.mjs';
import { course } from '../../js/data/ebook-course.mjs';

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

test('la verifica finale copre tutti gli argomenti con domande diverse', () => {
  const html = render();
  const final = html.slice(html.indexOf('<article id="verifica-finale"'));
  const ids = new Set();
  for (const { id, topics } of course) {
    assert.match(html, new RegExp(`href="#capitolo-${id}"`));
    assert.match(html, new RegExp(`aria-labelledby="quiz-${id}"`));
    for (const topic of topics) {
      assert.ok(!ids.has(topic.id), topic.id);
      ids.add(topic.id);
      assert.ok(html.includes(`id="argomento-${topic.id}"`));
      assert.ok(final.includes(`data-topic="${topic.id}"`));
      const entries = [topic.question, topic.extra, topic.final, topic.finalExtra].filter(Boolean);
      assert.equal(new Set(entries.map(([question]) => question)).size, entries.length);
      for (const [question, options, correct] of entries) {
        assert.ok(question.length && options.length >= 2 && options[correct]);
        assert.equal(new Set(options).size, options.length);
      }
    }
  }
  assert.equal(course.length, 8);
  assert.equal([...html.matchAll(/<form class="ebook-quiz"/g)].length, 9);
});

test('i capitoli ampliati hanno una foto con crediti e i termini chiave sono in grassetto', () => {
  const html = render();
  const minimumParagraphs = { cpu: 9, 'scheda-madre': 4, ram: 5, gpu: 4, archiviazione: 5, chipset: 3 };
  for (const { id, topics } of course) {
    const body = html.match(new RegExp(`<article id="capitolo-${id}"[^>]*>([\\s\\S]*?)<form`))[1];
    for (const { id: topicId } of topics) {
      const section = body.match(new RegExp(`id="argomento-${topicId}">([\\s\\S]*?)</section>`))[1];
      assert.match(section, /<p><strong>|<p>[^<]+<strong>/, topicId);
    }

    if (id in minimumParagraphs) {
      assert.ok([...body.matchAll(/<p>/g)].length >= minimumParagraphs[id], id);
      assert.match(body, /<div class="ebook-illustrated-topic">[\s\S]*?<img src="img\/photos\/[^"]+"[^>]*alt="[^"*]+"[\s\S]*?<figcaption>[^<]*<strong>[^<]+<\/strong>[\s\S]*?<small>/, id);
    }
  }
  assert.match(html, /id="parte-cpu"[^>]*>[\s\S]*?<p class="ebook-lead">[^<]*<strong>[^<]+<\/strong>/);
  assert.ok(html.includes('Che cosa indica il numero di <strong>core</strong>?'));
});
