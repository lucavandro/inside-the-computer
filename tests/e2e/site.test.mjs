import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(fileURLToPath(new URL('../../', import.meta.url)));
const prefix = '/inside-the-computer/';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
let browser, server, base;

before(async () => {
  server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (!url.pathname.startsWith(prefix)) return res.writeHead(404).end();
    const file = path.resolve(root, '.' + path.sep + (decodeURIComponent(url.pathname.slice(prefix.length)) || 'index.html'));
    if (!file.startsWith(root + path.sep)) return res.writeHead(404).end();
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }).end(body);
    } catch (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  base = `http://127.0.0.1:${server.address().port}${prefix}`;
  browser = await chromium.launch({ executablePath: process.env.ITC_CHROME,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
});

after(async () => {
  try { await browser?.close(); }
  finally { if (server?.listening) await new Promise(resolve => server.close(resolve)); }
});

async function visit(t, filename = '', options) {
  const page = await browser.newPage({ reducedMotion: 'reduce', ...options });
  const errors = [];
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  page.on('pageerror', error => errors.push(error.message));
  await page.route(url => !url.href.startsWith(base), route => route.abort());
  await page.addInitScript(() => {
    localStorage.setItem('itc-intro', 'seen');
    localStorage.setItem('itc-tour', 'seen');
    localStorage.setItem('itc-journey', 'done');
  });
  const response = await page.goto(base + filename);
  assert.equal(response.status(), 200);
  return page;
}

test('navigazione mobile, panoramica, galleria e vista 3D', { timeout: 40_000 }, async t => {
  const page = await visit(t, '', { viewport: { width: 360, height: 800 } });
  assert.equal(await page.locator('html').getAttribute('lang'), 'it');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 360);
  await page.locator('#btn-overview').click();
  await page.locator('#overview [data-go="motherboard"]').click();
  assert.equal(await page.locator('#panel h1').innerText(), 'Scheda madre');
  assert.match(page.url(), /\/parts\/motherboard\.html$/);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.locator('.s-ph').click();
  assert.match(await page.locator('#phv-title').innerText(), /^Foto reali/);
  await page.locator('#phv-close').click();
  await page.locator('.s-3d').click();
  await page.locator('#model3d canvas').waitFor();
  await page.locator('#m3d-labels button').first().waitFor({ state: 'attached' });
  assert.match(await page.locator('#m3d-title').innerText(), /Scheda madre/);
  const unknown = await page.evaluate(async () => {
    const { build } = await import('../js/3d/models.js');
    const models = ['computer', 'cpu', 'motherboard', 'ram', 'gpu', 'storage', 'ssd', 'hdd', 'psu', 'cooling', 'io',
      'monitor', 'speakers', 'printer', 'keyboard', 'mouse', 'joystick', 'gamepad', 'power-button', 'webcam', 'mic'];
    return models.flatMap(id => build(id).labels.filter(label => !window.N[label.id]).map(label => [id, label.id]));
  });
  assert.deepEqual(unknown, []);
});

test('la porta AND sincronizza i suoi ingressi con la tabella', async t => {
  const page = await visit(t, 'parts/and-gate.html');
  const switches = page.locator('#layers [role="switch"]');
  assert.equal(await switches.count(), 2);
  for (const input of await switches.all()) await input.press('Enter');
  await page.locator('#panel .tt tr[data-row="11"].on').waitFor();
  assert.equal(await page.locator('#panel .tt tr.on td.out').innerText(), '1');
});

test('accensione del computer e avanzamento nel simulatore sul sito', async t => {
  const page = await visit(t);
  await page.locator('#panel [data-pw="run"]').click();
  await page.locator('#panel [data-pw-log] li').first().waitFor();
  assert.match(await page.locator('#panel [data-pw-log] li').first().textContent(), /Scheda madre/);
  await page.goto(base + 'parts/i8086.html');
  assert.equal(await page.locator('#panel h1').innerText(), 'Intel 8086');
  const counter = page.locator('#layers [data-txt="count"]');
  const initial = await counter.textContent();
  await page.locator('#layers [data-a="step"]').press('Enter');
  await page.waitForFunction(count => document.querySelector('#layers [data-txt="count"]').textContent !== count, initial);
});

test('l’ebook carica le immagini, ha un indice completo e produce un PDF A4', { timeout: 90_000 }, async t => {
  const page = await visit(t);
  await page.locator('.ebook-link').click();
  await page.waitForURL(base + 'ebook.html', { waitUntil: 'load' });
  const contents = await page.evaluate(() => {
    const anchors = [...document.querySelectorAll('.ebook-index a[href^="#"]')];
    return {
      entries: anchors.length, unique: new Set(anchors.map(a => a.hash)).size,
      sections: document.querySelectorAll('.ebook-part, #approfondimenti').length,
      invalid: anchors.filter(a => !document.getElementById(a.hash.slice(1))?.matches('.ebook-part, #approfondimenti')).map(a => a.hash),
      photos: document.querySelectorAll('figure img').length,
      broken: [...document.images].filter(img => !img.complete || !img.naturalWidth).map(img => img.src),
      media: document.querySelectorAll('audio, video, iframe, script[src]').length
    };
  });
  assert.ok(contents.sections > 0 && contents.photos > 0, JSON.stringify(contents));
  assert.equal(contents.entries, contents.sections);
  assert.equal(contents.unique, contents.sections);
  assert.equal(contents.media, 0);
  assert.deepEqual(contents.invalid, []);
  assert.deepEqual(contents.broken, []);
  assert.doesNotMatch(await page.locator('body').innerText(), /808[68]|80c8[68]/i);

  const illustratedTopics = page.locator('.ebook-illustrated-topic');
  assert.equal(await illustratedTopics.count(), 6);
  for (const topic of await illustratedTopics.all()) {
    const prose = await topic.locator(':scope > div').boundingBox();
    const photo = await topic.locator('figure').boundingBox();
    assert.ok(photo.x > prose.x + prose.width && Math.abs(photo.y - prose.y) < 1);
  }
  const textWidth = await page.locator('#argomento-prestazioni').evaluate(section => ({
    paragraph: section.querySelector('p').clientWidth, section: section.clientWidth
  }));
  assert.equal(textWidth.paragraph, textWidth.section);

  await page.setViewportSize({ width: 360, height: 800 });
  await page.waitForFunction(() => document.documentElement.scrollWidth === 360);
  for (const topic of await illustratedTopics.all()) {
    const prose = await topic.locator(':scope > div').boundingBox();
    const photo = await topic.locator('figure').boundingBox();
    assert.ok(photo.y >= prose.y + prose.height && Math.abs(photo.width - prose.width) < 1);
  }
  assert.equal(await page.locator('#approfondimenti').evaluate(node => node.open), false);
  assert.equal(await page.locator('#capitolo-io .ebook-photos figure').count(), 4);
  await page.locator('#indice a[href="#approfondimenti"]').click();
  assert.equal(await page.locator('#approfondimenti').evaluate(node => node.open), true);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 360);
  await page.locator('.ebook-index a[href="#parte-and-gate"]').click();
  assert.match(page.url(), /#parte-and-gate$/);
  await page.locator('#approfondimenti > summary').click();
  await page.evaluate(() => { window.print = () => { window.printCalled = true; }; });
  await page.getByRole('button', { name: 'Stampa / Salva PDF' }).click();
  assert.equal(await page.evaluate(() => window.printCalled), true);

  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.ebook-toolbar').isVisible(), false);
  assert.equal(await page.locator('#verifica-finale .ebook-quiz-actions').isVisible(), false);
  assert.equal(await page.locator('#verifica-finale legend').first().isVisible(), true);
  assert.equal(await page.locator('#capitolo-chipset figure img').isVisible(), true);
  const pdf = await page.pdf({ preferCSSPageSize: true, tagged: true, outline: true });
  const text = pdf.toString('latin1');
  assert.ok(text.startsWith('%PDF-'));
  const dimensions = [...text.matchAll(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/g)];
  assert.ok(dimensions.length > 1 && dimensions.every(([, w, h]) => Math.abs(w - 595.28) < 1 && Math.abs(h - 841.89) < 1));
  assert.match(text, /verifica-finale/);
});

test('le verifiche correggono le risposte e rimandano agli argomenti da ripassare', async t => {
  const page = await visit(t, 'ebook.html');
  const chapter = page.locator('#capitolo-scheda-madre form');
  const chapterResult = chapter.locator('.ebook-quiz-result');
  await chapter.getByRole('button', { name: 'Correggi risposte' }).click();
  assert.equal(await chapterResult.textContent(), '');
  await chapter.getByRole('radio', { name: 'A proiettare le immagini' }).check();
  await chapter.getByRole('radio', { name: 'Qualsiasi formato occupa lo stesso spazio' }).check();
  await chapter.getByRole('button', { name: 'Correggi risposte' }).click();
  assert.match(await chapterResult.innerText(), /0 risposte corrette su 2/);
  assert.deepEqual(await chapterResult.getByRole('link').allTextContents(), ['A cosa serve e quali formati esistono']);
  await chapterResult.getByRole('link').click();
  assert.match(page.url(), /#argomento-formati$/);
  await chapter.getByRole('button', { name: 'Ricomincia' }).click();
  assert.equal(await chapterResult.textContent(), '');
  assert.equal(await chapter.locator('input:checked').count(), 0);

  await page.locator('#indice a[href="#verifica-finale"]').click();
  const final = page.locator('#verifica-finale form');
  const result = final.locator('.ebook-quiz-result');
  const questions = await final.locator('fieldset').all();
  for (const question of questions) {
    const answer = Number(await question.getAttribute('data-answer'));
    const topic = await question.getAttribute('data-topic');
    await question.getByRole('radio').nth(['volatilita', 'usb'].includes(topic) ? (answer + 1) % 3 : answer).check();
  }
  await final.getByRole('button', { name: 'Correggi risposte' }).click();
  assert.match(await result.innerText(), new RegExp(`${questions.length - 3} risposte corrette su ${questions.length}`));
  assert.deepEqual(await result.getByRole('link').allTextContents(), ['Perché si dice volatile', 'USB di tipo A e di tipo C']);
  assert.equal(await final.locator('[data-reviewed="incorrect"]').count(), 3);
  const firstError = final.locator('[data-reviewed="incorrect"]').first();
  await firstError.getByRole('radio').nth(Number(await firstError.getAttribute('data-answer'))).check();
  assert.equal(await result.textContent(), '');
  for (const question of questions) {
    await question.getByRole('radio').nth(Number(await question.getAttribute('data-answer'))).check();
  }
  await final.getByRole('button', { name: 'Correggi risposte' }).click();
  assert.match(await result.innerText(), new RegExp(`${questions.length} risposte corrette su ${questions.length}`));
  assert.equal(await result.getByRole('link').count(), 0);
});
