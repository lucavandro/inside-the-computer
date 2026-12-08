import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const EXCLUDED_ROOTS = new Set(['i8086', 'alu86-mux']);
const EXCLUDED_REFERENCE = /(?:808[68]|80c8[68]|\bx86-[a-z])/i;
const href = id => '#parte-' + id;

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
  function photoFigure(photo) {
    const [file, width, height, caption] = photo;
    return `<figure><img src="img/photos/${esc(file)}" width="${width}" height="${height}" alt="${esc(caption)}"><figcaption>${esc(caption)}<small>${context.photoCredit(photo)}</small></figcaption></figure>`;
  }

  function photos(id) {
    const images = imagesOf(id).filter(photo => photo !== coverPhoto);
    return images.length ? `<div class="ebook-photos">${images.map(photoFigure).join('')}</div>` : '';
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
    const text = value => esc(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    const rows = sequence.filter(step => !EXCLUDED_REFERENCE.test(step.t + ' ' + step.x));
    return rows.length ? `<section class="p-sec"><h3>${esc(title)}</h3><ol class="ebook-steps">${rows.map(step => `<li><strong>${esc(step.t)}</strong><p>${text(step.x)}</p></li>`).join('')}</ol></section>` : '';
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
    const n = N[id];
    const ancestors = context.pathTo(id).slice(1, -1).map(part => N[part].name);
    const parent = n.scene ? null : N[context.ownerOf(id)];
    const animations = context.DEVICE_ANIMS[id];
    const power = id === 'computer' ? steps('Sequenza di accensione', context.POWER_STEPS) : '';
    return `<article class="ebook-part${n.parent === 'computer' ? ' ebook-chapter' : ''}" id="parte-${esc(id)}" data-level="${n.level}">
<header>${ancestors.length ? `<p class="ebook-path">${ancestors.map(esc).join(' › ')}</p>` : ''}<h2>${esc(n.name)}</h2><p class="ebook-lead">${n.short}</p></header>
${diagrams(n)}${photos(id)}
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
  const book = descendants('computer').map(article).join('\n');
  const title = 'Dentro il computer · Ebook';
  const description = 'Guida illustrata e stampabile ai componenti del computer, dalle periferiche alle porte logiche e ai chip.';
  const values = { SVG_DEFS: svgDefs, TITLE: esc(title), DESC: esc(description), V: iconVersion, CANONICAL: esc(site + 'ebook.html'), COVER: coverPhoto ? photoFigure(coverPhoto) : '',
    INDEX: `<ul><li><a href="${href('computer')}">Computer e accensione</a></li>${N.computer.children.map(indexEntry).join('')}</ul>`, CONTENT: book };
  const layout = fs.readFileSync(path.join(root, 'build/ebook-template.html'), 'utf8');
  const html = layout.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
  if (EXCLUDED_REFERENCE.test(html)) throw new Error('L’ebook contiene un riferimento alla sezione esclusa.');
  return html;
}
