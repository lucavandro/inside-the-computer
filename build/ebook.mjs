import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { course } from '../js/data/ebook-course.mjs';

const EXCLUDED_ROOTS = new Set(['i8086', 'alu86-mux']);
const EXCLUDED_REFERENCE = /(?:808[68]|80c8[68]|\bx86-[a-z])/i;
const href = id => '#parte-' + id;
const EMPHASIS = /\*\*(.+?)\*\*/g;
const courseTerms = course.flatMap(({ topics }) => topics.flatMap(({ paragraphs }) =>
  paragraphs.flatMap(paragraph => [...paragraph.matchAll(EMPHASIS)].map(([, term]) => term))));
const technicalTerms = [
  'bus', 'chip', 'bit', 'byte', 'porta logica', 'porte logiche', 'tabella di verità', 'segnale',
  'clock', 'transistor', 'diodo', 'condensatore', 'multiplexer', 'sommatore', 'flip-flop', 'pipeline',
  'tensione', 'alimentatore', 'dissipatore', 'memoria', 'controller', 'dati', 'ingressi', 'uscite'
];

function termPattern(terms) {
  const literals = [...new Set(terms)].sort((a, b) => b.length - a.length)
    .map(term => term.replace(/[.*+?^$|()[\]{}\\]/g, '\\$&'));
  return new RegExp(`(?<![\\p{L}\\p{N}])(?:${literals.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
}

const promptTerms = termPattern(courseTerms);

function highlight(html, terms) {
  const seen = new Set();
  // The catalog already contains inline HTML. Leave tags, attributes and entities intact.
  return html.split(/(<(?:[^"'<>]|"[^"]*"|'[^']*')*>|&(?:#\d+|#x[\da-f]+|[a-z]+);)/gi)
    .map((part, i) => i % 2 ? part : part.replace(terms, term => {
      const key = term.toLowerCase();
      if (seen.has(key)) return term;
      seen.add(key);
      return `<strong>${term}</strong>`;
    })).join('');
}

// The site's prose, image catalogues and scenes remain the sources for this edition.
export function renderEbook({ root, site, template, iconVersion, context }) {
  const { N, ORDER, esc } = context;
  const ids = ORDER.filter(id => !context.pathTo(id).some(part => EXCLUDED_ROOTS.has(part)));
  const included = new Set(ids);

  // The interactive pages have already been rendered. Scope their shared renderers to this edition.
  for (const id of ORDER) {
    if (!included.has(id)) {
      delete N[id];
      continue;
    }
    const n = N[id];
    n.children = n.children.filter(child => included.has(child));
    n.rel = n.rel.filter(([part, reason]) => included.has(part) && !EXCLUDED_REFERENCE.test(reason));
    for (const key of ['ex', 'specs']) n[key] = n[key].filter(row => !row.some(text => EXCLUDED_REFERENCE.test(text)));
    for (const key of ['short', 'what', 'does', 'why', 'try', 'fact', 'chipNote']) {
      if (n[key] && EXCLUDED_REFERENCE.test(n[key])) n[key] = n[key].split(/(?<=[.!?])\s+/).filter(sentence => !EXCLUDED_REFERENCE.test(sentence)).join(' ');
    }
    if (context.LEARN[id]) context.LEARN[id] = context.LEARN[id].filter(item => !item.some(text => EXCLUDED_REFERENCE.test(text)));
  }

  context.innerWidth = 1280;
  for (const [, file] of template.matchAll(/src="\{\{ROOT\}\}(js\/(?:scenes\/[^"/]+|data\/power-on)\.js)"/g)) {
    if (!/\/(?:i8086|alu86)\.js$/.test(file)) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  }

  const svgDefs = template.match(/<svg class="svg-defs"[\s\S]*?<\/svg>/)?.[0];
  if (!svgDefs) throw new Error('Definizioni SVG mancanti nel template del sito.');

  const imagesOf = id => (context.photosFor(id) || []).filter(photo => !EXCLUDED_REFERENCE.test(photo[3]));
  const coverPhoto = imagesOf('computer')[0];
  const marked = value => esc(value).replace(EMPHASIS, '<strong>$1</strong>');

  function photoFigure(photo, caption = photo[3]) {
    const [file, width, height] = photo;
    const alt = esc(caption.replace(EMPHASIS, '$1'));
    return `<figure><img src="img/photos/${esc(file)}" width="${width}" height="${height}" alt="${alt}"><figcaption>${marked(caption)}<small>${context.photoCredit(photo)}</small></figcaption></figure>`;
  }

  function photos(id) {
    const images = imagesOf(id).filter(photo => photo !== coverPhoto);
    return images.length ? `<div class="ebook-photos">${images.map(photo => photoFigure(photo)).join('')}</div>` : '';
  }

  function diagrams(n) {
    if (!n.scene) return '';
    const scene = context.SCENES[n.scene](n);
    const views = scene.printViews || [{ title: 'Schema', svg: scene.svg, vb: scene.vb }];
    return views.filter(view => view.svg).map(({ title, svg, vb = [1000, 700] }) => {
      const box = (vb.length === 2 ? [0, 0, ...vb] : vb).join(' ');
      const artwork = svg.replace(/\s(?:tabindex|role|aria-[\w-]+)="[^"]*"/g, '');
      return `<figure class="ebook-diagram"><svg xmlns="http://www.w3.org/2000/svg" class="scene ${esc(scene.cls || '')}" viewBox="${box}" role="img" aria-label="${esc(title + ' · ' + n.name)}">${artwork}</svg><figcaption>${esc(title)} · ${esc(n.name)}</figcaption></figure>`;
    }).join('');
  }

  function steps(title, sequence) {
    const rows = sequence.filter(step => !EXCLUDED_REFERENCE.test(step.t + ' ' + step.x));
    return rows.length ? `<section class="p-sec"><h3>${esc(title)}</h3><ol class="ebook-steps">${rows.map(step => `<li><strong>${esc(step.t)}</strong><p>${marked(step.x)}</p></li>`).join('')}</ol></section>` : '';
  }

  function controlWalkthrough() {
    const lines = vm.runInContext(`(() => {
      const state = { ...CU_INIT }, lines = [];
      while (!state.halted && lines.length < 1000) {
        cuStep(state);
        lines.push(state.msg);
      }
      if (!state.halted) throw new Error('La dimostrazione dell’unità di controllo non termina.');
      return lines;
    })()`, context);
    return `<section class="p-sec"><h3>Lettura, decodifica ed esecuzione</h3><ol class="ebook-steps">${lines.map(line => `<li>${line}</li>`).join('')}</ol></section>`;
  }

  function article(id) {
    const n = { ...N[id] };
    const terms = termPattern([n.name, ...courseTerms, ...technicalTerms]);
    for (const key of ['short', 'what', 'does', 'why', 'try', 'fact', 'chipNote']) {
      if (n[key]) n[key] = highlight(n[key], terms);
    }
    const ancestors = context.pathTo(id).slice(1, -1).map(part => N[part].name);
    const parent = n.scene ? null : N[context.ownerOf(id)];
    const animations = context.DEVICE_ANIMS[id];
    const power = id === 'computer' ? steps('Sequenza di accensione', context.POWER_STEPS) : '';
    return `<article class="ebook-part${n.parent === 'computer' ? ' ebook-chapter' : ''}" id="parte-${esc(id)}" data-level="${n.level}">
<header>${ancestors.length ? `<p class="ebook-path">${ancestors.map(esc).join(' › ')}</p>` : ''}<h2>${esc(n.name)}</h2><p class="ebook-lead">${n.short}</p></header>
${diagrams(N[id])}${photos(id)}
${parent ? `<p class="ebook-context">Vedi lo schema in <a href="${href(parent.id)}">${esc(parent.name)}</a>.</p>` : ''}
${context.componentSectionsHTML(n, href, true)}
${power}${animations ? steps('Come funziona', animations.steps) : ''}${n.scene === 'control' ? controlWalkthrough() : ''}
</article>`;
  }

  function indexEntry(id) {
    const { name, children } = N[id];
    return `<li><a href="${href(id)}">${esc(name)}</a>${children.length ? `<ul>${children.map(indexEntry).join('')}</ul>` : ''}</li>`;
  }

  function descendants(id) { return [id, ...N[id].children.flatMap(descendants)]; }

  function quiz(quizId, questions, heading) {
    return `<form class="ebook-quiz" aria-labelledby="${quizId}">
<h3 id="${quizId}">${esc(heading)}</h3>
<p>Scegli una risposta per ogni domanda.</p>
${questions.map(({ topic, entry }, i) => {
    const [prompt, options, correct] = entry;
    return `<fieldset data-answer="${correct}" data-topic="${esc(topic.id)}">
<legend>${i + 1}. ${highlight(esc(prompt), promptTerms)}</legend>
${options.map((option, j) => `<label><input name="${quizId}-${i + 1}" type="radio" value="${j}"${j === 0 ? ' required' : ''}><span>${esc(option)}</span></label>`).join('\n')}
<p class="ebook-quiz-correction" hidden></p>
</fieldset>`;
  }).join('\n')}
<div class="ebook-quiz-actions" hidden><button type="submit">Correggi risposte</button><button type="reset">Ricomincia</button></div>
<div class="ebook-quiz-result" aria-live="polite" aria-atomic="true"></div>
</form>`;
  }

  function coursePhoto([id, file, caption]) {
    const photo = imagesOf(id).find(image => image[0] === file);
    if (!photo) throw new Error(`Foto mancante per il capitolo: ${file}`);
    return photoFigure(photo, caption);
  }

  function topicSection(topic) {
    const figures = (topic.photos || []).map(coursePhoto);
    const usbShapes = topic.usbShapes ? `<div class="ebook-ports">
<figure><span class="ebook-port ebook-port-a" aria-hidden="true"></span><figcaption><strong>Tipo A</strong>. Rettangolare, un solo verso.</figcaption></figure>
<figure><span class="ebook-port ebook-port-c" aria-hidden="true"></span><figcaption><strong>Tipo C</strong>. Arrotondato, reversibile.</figcaption></figure>
</div>` : '';
    const paragraphs = topic.paragraphs.map(p => `<p>${marked(p)}</p>`).join('\n');
    const text = topic.illustration
      ? `<div class="ebook-illustrated-topic"><div>${paragraphs}</div>${coursePhoto(topic.illustration)}</div>`
      : paragraphs;
    return `<section class="ebook-topic" aria-labelledby="titolo-${topic.id}" id="argomento-${topic.id}">
<h3 id="titolo-${topic.id}">${esc(topic.title)}</h3>
${text}
${usbShapes}
${figures.length ? `<div class="ebook-photos">${figures.join('')}</div>` : ''}
${topic.sources ? `<p class="ebook-references">${topic.sources.map(([label, url]) => `<a href="${esc(url)}">${esc(label)}</a>`).join(' · ')}</p>` : ''}
</section>`;
  }

  const chapters = course.map(({ id, title, topics }) => {
    const questions = topics.flatMap(topic => [topic.question, topic.extra].filter(Boolean).map(entry => ({ topic, entry })));
    return `<article id="capitolo-${id}" class="ebook-part ebook-chapter">
<h2>${esc(title)}</h2>
${topics.map(topicSection).join('\n')}
${quiz(`quiz-${id}`, questions, 'Verifica del capitolo')}
</article>`;
  }).join('\n');
  const appendix = `<details class="ebook-appendix" id="approfondimenti">
<summary>Approfondimenti facoltativi</summary>
<nav class="ebook-index" aria-label="Indice degli approfondimenti">
<ul><li><a href="${href('computer')}">Computer e accensione</a></li>${N.computer.children.map(indexEntry).join('')}</ul>
</nav>
${descendants('computer').map(article).join('\n')}
</details>`;
  const finalQuestions = course.flatMap(({ topics }) => topics.flatMap(topic => [topic.final, topic.finalExtra].filter(Boolean).map(entry => ({ topic, entry }))));
  const final = `<article id="verifica-finale" class="ebook-part ebook-chapter">
<h2>Verifica finale</h2>
${quiz('quiz-finale', finalQuestions, 'Domande su tutti i capitoli')}
</article>`;
  const title = 'Dentro il computer · Ebook';
  const description = 'Guida illustrata e stampabile per chi inizia a studiare informatica. Otto capitoli sui componenti del computer con verifiche interattive.';
  const values = { SVG_DEFS: svgDefs, TITLE: esc(title), DESC: esc(description), V: iconVersion, CANONICAL: esc(site + 'ebook.html'), COVER: coverPhoto ? photoFigure(coverPhoto) : '',
    INDEX: `<ul>${course.map(({ id, title }) => `<li><a href="#capitolo-${id}">${esc(title)}</a></li>`).join('')}
<li><a href="#approfondimenti">Approfondimenti facoltativi</a></li><li><a href="#verifica-finale">Verifica finale</a></li></ul>`,
    CONTENT: `${chapters}\n${appendix}\n${final}` };
  const layout = fs.readFileSync(path.join(root, 'build/ebook-template.html'), 'utf8');
  const html = layout.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
  if (EXCLUDED_REFERENCE.test(html)) throw new Error('L’ebook contiene un riferimento alla sezione esclusa.');
  return html;
}
