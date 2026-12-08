/* ==========================================================
   scenes/device-anims.js
   "How it works" animations for the inside views of the input and output
   devices and the power button (scenes/devices.js), for the motherboard,
   RAM, graphics card, SSD, hard drive, power supply and cooling (scenes/hardware.js)
   and for the CPU (scenes/cpu.js); each is
   keyed by its scene's name). Pressing "How it works" on one of those
   diagrams plays its steps one by one (engine.js): the parts a step is about
   stay lit while everything else fades, a note at the top says what is
   happening, and the step's effects are drawn over the diagram.

   A step:  {t: a short name for the step (not shown), x: the caption, one or two lines that
             say what happens (**bold** allowed; also what the narrator reads), parts: [part ids to light],
             fx: F => SVG markup}
   F is the toolkit below. Its effects are SVG animations (SMIL) that start
   when the step starts; their coordinates are the diagram's own (1000 × 700).
   ========================================================== */

/* The effects toolkit. t0: the diagram's animation clock when the step starts. */
function DEVICE_FX(t0){
  let uid = 0;
  const at = d => `begin="${(t0 + (+d || 0)).toFixed(2)}s"`;
  const C = {sig: 'var(--signal)', pow: 'var(--power)', snd: 'var(--accent)', light: '#FFC83D', red: '#E5533D', green: '#3CB371', blue: '#3B82F6'};
  const col = c => C[c] || c || C.sig;
  const d = pts => 'M' + pts.map(p => p[0] + ' ' + p[1]).join('L');
  const range = n => Array.from({length: n}, (_, i) => i);
  const loop = 'repeatCount="indefinite"';
  const F = {
    /* dots travelling along a path, one after another, again and again */
    dots(pts, o = {}){
      const n = o.n || 3, dur = o.dur || 1.6, r = o.r || 6, c = col(o.c), dl = o.delay || 0;
      return range(n).map(i => `<circle r="${r}" class="dfx-dot" style="fill:${c}" opacity="0">` +
        `<set attributeName="opacity" to="1" ${at(dl + i * dur / n)}/>` +
        `<animateMotion path="${d(pts)}" dur="${dur}s" ${loop} ${at(dl + i * dur / n)}/></circle>`).join('');
    },
    /* a short run of 0s and 1s (or any text) riding along a path */
    bits(pts, text, o = {}){
      const n = o.n || 2, dur = o.dur || 2.2, dl = o.delay || 0;
      return range(n).map(i => `<text class="dfx-bits" text-anchor="middle" dy="4" opacity="0">${text}` +
        `<set attributeName="opacity" to="1" ${at(dl + i * dur / n)}/>` +
        `<animateMotion path="${d(pts)}" dur="${dur}s" ${loop} ${at(dl + i * dur / n)}/></text>`).join('');
    },
    /* sound (or radio) waves: arcs that move away from x,y and fade. dir: 1 right, -1 left; up: vertical */
    waves(x, y, o = {}){
      const n = o.n || 3, dur = o.dur || 1.5, len = o.len || 120, h = o.h || 46, dir = o.dir || 1, c = col(o.c || 'snd');
      const arc = o.up ? `M${x - h} ${y}Q${x} ${y - dir * 16} ${x + h} ${y}` : `M${x} ${y - h}Q${x + dir * 16} ${y} ${x} ${y + h}`;
      const to = o.up ? `0 ${-dir * len}` : `${dir * len} 0`;
      return range(n).map(i => `<path d="${arc}" class="dfx-wave" style="stroke:${c}" opacity="0">` +
        `<animateTransform attributeName="transform" type="translate" from="0 0" to="${to}" dur="${dur}s" ${loop} ${at(i * dur / n)}/>` +
        `<animate attributeName="opacity" values="0;.95;0" dur="${dur}s" ${loop} ${at(i * dur / n)}/></path>`).join('');
    },
    /* shake markup back and forth (a diaphragm, a cone, a motor) */
    shake(markup, dx, dy, dur){
      return `<g>${markup}<animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};0 0;${-dx} ${-dy};0 0" dur="${dur || .16}s" ${loop} ${at()}/></g>`;
    },
    /* move markup through a list of offsets, e.g. '0 0;0 28;0 0' (a key going down and up) */
    move(markup, values, dur, o = {}){
      return `<g>${markup}<animateTransform attributeName="transform" type="translate" values="${values}" dur="${dur}s" ${o.once ? 'fill="freeze"' : loop} ${at(o.delay)}${o.times ? ` keyTimes="${o.times}"` : ''}/></g>`;
    },
    /* turn markup about cx,cy: all the way round, or swing between a1 and a2 degrees */
    spin(markup, cx, cy, dur, o = {}){
      const v = o.swing ? `values="${o.swing[0]} ${cx} ${cy};${o.swing[1]} ${cx} ${cy};${o.swing[0]} ${cx} ${cy}"` : `from="0 ${cx} ${cy}" to="${o.back ? -360 : 360} ${cx} ${cy}"`;
      return `<g>${markup}<animateTransform attributeName="transform" type="rotate" ${v} dur="${dur}s" ${loop} ${at()}/></g>`;
    },
    /* a softly pulsing highlight over a rectangle (a chip working, an LED on) */
    glow(x, y, w, h, o = {}){
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 6}" class="dfx-glow" style="fill:${col(o.c)}" opacity="0">` +
        `<animate attributeName="opacity" values="${o.lo ?? .08};${o.hi ?? .5};${o.lo ?? .08}" dur="${o.dur || 1.2}s" ${loop} ${at(o.delay)}/></rect>`;
    },
    ring(cx, cy, r, o = {}){
      return `<circle cx="${cx}" cy="${cy}" r="${r}" class="dfx-ring" style="stroke:${col(o.c)}" opacity="0">` +
        `<animate attributeName="r" values="${r};${r + (o.grow || 14)}" dur="${o.dur || 1.2}s" ${loop} ${at(o.delay)}/>` +
        `<animate attributeName="opacity" values=".9;0" dur="${o.dur || 1.2}s" ${loop} ${at(o.delay)}/></circle>`;
    },
    /* a travelling sine wave between x1 and x2 around y: an analog signal. amp: how big */
    sine(x1, x2, y, amp, o = {}){
      const L = o.wl || 40, id = 'dfxc' + (++uid) + Math.round(t0 * 100);
      let p = `M${x1 - L} ${y}`;
      for (let x = x1 - L, k = 0; x < x2; x += L / 2, k++) p += `Q${x + L / 4} ${y + (k % 2 ? amp : -amp) * 2} ${x + L / 2} ${y}`;   /* a quadratic peak reaches half its control height */
      return `<clipPath id="${id}"><rect x="${x1}" y="${y - amp - 4}" width="${x2 - x1}" height="${2 * amp + 8}"/></clipPath>` +
        `<g clip-path="url(#${id})"><path d="${p}" class="dfx-sine" style="stroke:${col(o.c)}">` +
        `<animateTransform attributeName="transform" type="translate" from="0 0" to="${L} 0" dur="${o.dur || .8}s" ${loop} ${at()}/></path></g>`;
    },
    /* a staircase: the same wave measured at fixed moments (samples) and rounded to whole steps */
    stairs(x1, x2, y, amp, o = {}){
      const n = o.n || 12, w = (x2 - x1) / n;
      let p = '', dots = '';
      for (let i = 0; i < n; i++){
        const v = Math.round(Math.sin(i / n * Math.PI * 2 * (o.cycles || 1)) * 3) / 3, yy = y - v * amp;
        p += (i ? `L${x1 + i * w} ${yy}` : `M${x1} ${yy}`) + `H${x1 + (i + 1) * w}`;
        dots += `<circle cx="${x1 + i * w}" cy="${yy}" r="3.5" style="fill:${col(o.c)}" opacity=".25"><animate attributeName="opacity" values=".25;1;.25" dur="${n * .12}s" ${loop} ${at(i * .12)}/></circle>`;
      }
      return `<path d="${p}" class="dfx-sine" style="stroke:${col(o.c)}"/>` + dots;
    },
    /* a small label that appears near the action */
    tag(x, y, text, o = {}){
      const w = text.length * 8.3 + 24, x0 = o.anchor === 'start' ? x : o.anchor === 'end' ? x - w : x - w / 2;
      return `<g class="dfx-tag" opacity="0"><set attributeName="opacity" to="1" ${at(o.delay ?? .3)}/>` +
        `<rect x="${x0}" y="${y - 16}" width="${w}" height="32" rx="16"/><text x="${x0 + w / 2}" y="${y + 5.5}" text-anchor="middle">${text}</text></g>`;
    },
    /* a list of shapes that light up one after another (pixels, ink drops, key rows) */
    seq(items, o = {}){
      const n = items.length, step = o.step || .15, dur = n * step + (o.hold || .6);
      return items.map((m, i) => `<g opacity="${o.from ?? 0}">${m}<animate attributeName="opacity" values="${o.from ?? 0};1;1;${o.from ?? 0}" keyTimes="0;${(i * step / dur).toFixed(3)};${((i * step + (o.hold || .6)) / dur).toFixed(3)};1" dur="${dur}s" ${loop} ${at()}/></g>`).join('');
    }
  };
  return F;
}

var DEVICE_ANIMS = {
  /* ---------------- microphone: recording a sound ---------------- */
  mic: {name: 'Registrare un suono', steps: [
    {t: 'Il suono raggiunge il microfono', parts: ['mic-capsule'],
     x: 'Il suono è la pressione dell\'aria che si muove avanti e indietro. Queste onde di pressione raggiungono il ** capsule**.',
     fx: F => F.waves(70, 300, {n: 4, len: 150}) + F.tag(130, 470, 'onde di pressione dell\'aria')},
    {t: 'Il diaframma vibra', parts: ['mic-capsule'],
     x: 'Il **diaframma** vibra con il suono, cambiando il suo divario con il ** backplate**, e quindi la capacità della capsula.',
     fx: F => F.waves(70, 300, {n: 3, len: 150}) +
       F.shake('<rect x="238" y="235" width="8" height="130" rx="3" class="dfx-solid" style="fill:var(--accent)"/>', 5, 0, .14) +
       F.tag(255, 500, 'cambiamenti di spazio → variazioni di capacità')},
    {t: 'Una piccola tensione', parts: ['mic-capsule', 'mic-preamp'],
     x: 'Questo movimento genera una debole **tensione analogica** di pochi millivolt che riproduce la forma dell’onda sonora.',
     fx: F => F.shake('<rect x="238" y="235" width="8" height="130" rx="3" class="dfx-solid" style="fill:var(--accent)"/>', 4, 0, .14) +
       F.sine(340, 410, 300, 5, {c: 'sig'}) + F.tag(375, 400, 'alcuni mV')},
    {t: 'Il preamplificatore lo rende più forte', parts: ['mic-preamp'],
     x: 'Il **preamplifier** rende la tensione di circa 100 a 1.000 volte più grande, quindi può essere misurata.',
     fx: F => F.sine(340, 410, 300, 5) + F.sine(500, 560, 300, 18) + F.glow(410, 270, 90, 60) + F.tag(455, 400, '× 100 a 1.000')},
    {t: 'L\'ADC lo trasforma in numeri', parts: ['mic-adc'],
     x: 'Il **ADC** misura la tensione 48.000 volte al secondo e trasforma ogni **sample** in un numero.',
     fx: F => F.sine(500, 560, 300, 18) + F.glow(560, 270, 90, 60) + F.stairs(555, 655, 420, 26, {n: 12}) +
       F.bits([[650, 300], [700, 300]], '1011', {n: 1, dur: 1.2}) + F.tag(605, 480, '48.000 campioni al secondo')},
    {t: 'L\'audio digitale esce su USB', parts: ['mic-usb'],
     x: 'Il chip **USB** imballa i numeri in pacchetti e li invia al computer come 0 e 1.',
     fx: F => F.bits([[650, 300], [700, 300]], '1011', {n: 1, dur: 1.2}) + F.glow(700, 270, 60, 60) +
       F.bits([[760, 300], [850, 300], [960, 300]], '0110 1011', {n: 2, dur: 1.8}) + F.tag(855, 380, 'al computer')}
  ]},

  /* ---------------- speakers: playing a sound ---------------- */
  speakers: {name: 'Giocare a un suono', steps: [
    {t: 'L\'audio digitale arriva', parts: ['speaker-dac'],
     x: 'Il computer invia il suono come un flusso di ** numeri**, decine di migliaia ogni secondo.',
     fx: F => F.bits([[0, 310], [56, 310], [130, 310]], '1101', {n: 2, dur: 1.5}) + F.tag(95, 425, 'audio digitale')},
    {t: 'Il DAC fa una tensione', parts: ['speaker-dac'],
     x: 'Il **DAC** ritrae i numeri in un\'onda di tensione **analog**.',
     fx: F => F.glow(130, 270, 100, 80) + F.stairs(135, 225, 440, 24, {n: 10}) + F.sine(230, 280, 310, 6) + F.tag(180, 480, 'numeri → onda liscia')},
    {t: 'L\'amplificatore lo aumenta', parts: ['speaker-amp'],
     x: 'Il **amplifier** aumenta questo segnale debole fino a quando non è abbastanza forte da spostare l\'altoparlante.',
     fx: F => F.sine(230, 280, 310, 6) + F.glow(280, 262, 110, 96) + F.sine(390, 460, 310, 20) + F.tag(335, 420, 'debole → forte')},
    {t: 'Flussi correnti attraverso la bobina vocale', parts: ['speaker-coil', 'speaker-magnet'],
     x: 'La corrente trasforma la **voice coil** in un elettromagnete, e la **magnet** spinge e la tira.',
     fx: F => F.dots([[460, 310], [590, 310], [590, 210], [765, 210], [765, 276]], {n: 5, dur: 1.4}) +
       F.glow(744, 280, 56, 64, {c: 'sig', hi: .6, dur: .3}) + F.tag(690, 450, 'spingere, tirare, spingere...')},
    {t: 'Il cono spinge l\'aria', parts: ['speaker-cone', 'speaker-coil'],
     x: 'La bobina muove il **cono**, che sposta l’aria e genera il **suono** che senti.',
     fx: F => F.shake('<path d="M800 282L905 190V430L800 338Z" class="dfx-solid" style="fill:var(--accent);opacity:.35"/>', 6, 0, .16) +
       F.waves(925, 310, {n: 4, len: 70, h: 90})}
  ]},

  /* ---------------- monitor: showing a picture ---------------- */
  monitor: {name: 'Mostrare una foto', steps: [
    {t: 'Il segnale video arriva', parts: ['monitor-ports'],
     x: 'La scheda grafica invia ogni frame attraverso **HDMI** o **DisplayPort**, da 60 a 240 volte al secondo.',
     fx: F => F.bits([[0, 430], [64, 430]], '1010', {n: 2, dur: 1.3}) + F.glow(64, 410, 46, 40) + F.tag(86, 575, 'dati pixel')},
    {t: 'La scheda del controller lo decodifica', parts: ['monitor-controller'],
     x: 'La scheda **controller** decodifica il segnale, la bilancia e funziona la tensione per ogni pixel.',
     fx: F => F.dots([[86, 430], [120, 430], [135, 405]], {n: 2, dur: .9}) + F.glow(110, 340, 50, 130)},
    {t: 'La centrale elettrica illumina la retroilluminazione', parts: ['monitor-power', 'monitor-backlight'],
     x: 'La **scheda di alimentazione** fornisce le basse tensioni e alimenta la **retroilluminazione a LED**, che produce la luce del pannello.',
     fx: F => F.dots([[160, 245], [230, 245]], {c: 'pow', n: 3, dur: .9}) + F.glow(230, 160, 56, 330, {c: 'light', lo: .15, hi: .6, dur: 1.6}) + F.tag(258, 115, 'luce bianca')},
    {t: 'La luce passa attraverso gli strati LCD', parts: ['monitor-backlight', 'monitor-panel'],
     x: 'La luce passa attraverso il cristallo **liquido**, che permette più o meno di esso attraverso ad ogni subpixel.',
     fx: F => F.glow(230, 160, 56, 330, {c: 'light', lo: .25, hi: .5, dur: 1.6}) +
       [250, 330, 410].map(y => F.dots([[290, y], [440, y]], {c: 'light', n: 2, dur: 1.1})).join('') +
       F.dots([[160, 470], [350, 470], [385, 470]], {n: 2, dur: 1.2}) +
       F.seq([200, 260, 320, 380].map(y => `<rect x="374" y="${y}" width="22" height="50" style="fill:var(--signal);opacity:.55"/>`), {step: .25}) +
       F.tag(385, 652, 'ogni subpixel: da 0 a 255 luminosità')},
    {t: 'La luce colorata raggiunge gli occhi', parts: ['monitor-panel'],
     x: '**Red**, **green** e **blue** i filtri colorano i subpixel, e insieme fanno l\'immagine che vedi.',
     fx: F => [['red', 250], ['green', 330], ['blue', 410]].map(([c, y]) => F.dots([[440, y], [700, 330]], {c, n: 3, dur: 1.4, r: 7})).join('') + F.tag(750, 440, 'rosso + verde + blu')}
  ]},

  /* ---------------- keyboard: typing a key ---------------- */
  keyboard: {name: 'Scrivere una chiave', steps: [
    {t: 'Premi una chiave', parts: ['kb-keys'],
     x: 'Premendo il **copritasto** si abbassa lo stelo contro la molla, che poi lo riporta in alto.',
     fx: F => F.move('<path d="M170 190h130l-16 62h-98z" class="dfx-solid" style="fill:var(--accent);opacity:.45"/><rect x="220" y="252" width="30" height="70" rx="3" class="dfx-solid" style="fill:var(--accent);opacity:.3"/>', '0 0;0 28;0 28;0 0;0 0', 2, {times: '0;.2;.55;.75;1'}) +
       F.tag(180, 470, 'circa 4 mm di viaggio')},
    {t: 'L\'interruttore chiude un circuito', parts: ['kb-keys', 'kb-matrix'],
     x: 'In fondo, lo stantuffo preme due **contatti** insieme e chiude il circuito della chiave.',
     fx: F => F.glow(372, 358, 86, 20, {c: 'sig', hi: .9, dur: .6}) + F.dots([[395, 368], [395, 386], [560, 386]], {n: 3, dur: 1}) + F.tag(490, 458, 'contatti chiusi')},
    {t: 'Il controller esegue la matrice', parts: ['kb-matrix', 'kb-controller'],
     x: 'Il controller esamina la griglia di **righe** e **colonne** circa 1.000 volte al secondo.',
     fx: F => F.seq([190, 230, 270, 310].map(y => `<rect x="556" y="${y - 7}" width="248" height="14" rx="7" style="fill:var(--signal);opacity:.45"/>`), {step: .35, hold: .35}) +
       F.ring(680, 270, 6, {c: 'sig'}) + F.glow(840, 318, 90, 60) + F.tag(680, 140, 'riga per riga, 1.000 volte al secondo')},
    {t: 'Riga e colonna danno il codice chiave', parts: ['kb-controller'],
     x: 'L’incrocio fra la riga e la colonna permette al controller di identificare il tasto premuto e il relativo **codice**.',
     fx: F => F.ring(680, 270, 6, {c: 'sig'}) + F.bits([[800, 270], [885, 270], [885, 318]], '0x04', {n: 2, dur: 1.4}) + F.glow(840, 318, 90, 60)},
    {t: 'Un rapporto USB va al computer', parts: ['kb-usb', 'kb-controller'],
     x: 'Il controller invia un rapporto **USB** delle chiavi stampate, e la tua lettera appare.',
     fx: F => F.bits([[885, 380], [885, 420], [885, 560]], '0000 0100', {n: 2, dur: 1.6}) + F.tag(760, 565, 'fino a 1.000 rapporti al secondo')}
  ]},

  /* ---------------- mouse: moving and clicking ---------------- */
  mouse: {name: 'Spostarsi e fare clic', steps: [
    {t: 'Un LED illumina la scrivania', parts: ['mouse-sensor'],
     x: 'Un **LED** brilla ad angolo basso sulla scrivania, mostrando i suoi piccoli urti e fibre.',
     fx: F => F.glow(385, 416, 20, 20, {c: 'red', hi: .8, dur: .5, rx: 10}) + F.dots([[395, 434], [455, 472]], {c: 'red', n: 3, dur: .9, r: 5})},
    {t: 'Il sensore scatta le immagini', parts: ['mouse-sensor'],
     x: 'Il **sensore ottico**, una minuscola fotocamera, riprende la superficie della scrivania migliaia di volte al secondo.',
     fx: F => F.dots([[395, 434], [455, 472], [490, 445]], {c: 'red', n: 3, dur: 1.1, r: 5}) +
       F.seq([0, 1, 2, 3].map(i => `<rect x="${424 + i * 22}" y="421" width="18" height="18" rx="2" style="fill:var(--signal);opacity:.6"/>`), {step: .12, hold: .2}) +
       F.tag(465, 572, 'fino a 10.000 immagini al secondo')},
    {t: 'Il movimento diventa numerico', parts: ['mouse-controller'],
     x: 'Confrontando le immagini, il sensore calcola quanto si è spostato il mouse lungo i due assi: **dx** e **dy**.',
     fx: F => F.bits([[510, 420], [600, 404], [660, 376]], 'dx +3', {n: 2, dur: 1.4}) + F.glow(660, 357, 80, 38)},
    {t: 'Clics e la ruota', parts: ['mouse-buttons', 'mouse-wheel'],
     x: 'Ogni **pulsante** aziona un piccolo interruttore. Un sensore rileva la rotazione della **rotella di scorrimento**.',
     fx: F => F.move('<rect x="250" y="353" width="64" height="42" rx="5" class="dfx-solid" style="fill:var(--accent);opacity:.4"/>', '0 0;0 6;0 0', .8) +
       F.spin('<path class="dfx-spoke" d="M520 264V336M484 300H556M494 274L546 326M546 274L494 326"/>', 520, 300, 1.4) + F.glow(566, 282, 24, 36)},
    {t: 'Un rapporto va al computer', parts: ['mouse-controller'],
     x: 'Il **controller** invia il movimento, i pulsanti e la ruota al computer, fino a 1.000 volte al secondo.',
     fx: F => F.bits([[740, 380], [770, 406], [960, 406]], '0011 0100', {n: 2, dur: 1.6})}
  ]},

  /* ---------------- joystick ---------------- */
  joystick: {name: 'Inclinazione della leva', steps: [
    {t: 'Si inclina il bastone', parts: ['joy-stick'],
     x: 'Il bastoncino si inclina su un **gimbal** in qualsiasi direzione, e le molle lo riportano al centro.',
     fx: F => F.spin('<rect x="490" y="190" width="20" height="270" rx="6" class="dfx-solid" style="fill:var(--accent);opacity:.35"/><rect x="450" y="110" width="100" height="120" rx="34" class="dfx-solid" style="fill:var(--accent);opacity:.35"/>', 500, 456, 2.4, {swing: [-14, 14]})},
    {t: 'I sensori misurano l\'angolo', parts: ['joy-sensors'],
     x: 'Due **sensori** trasformano l’angolo del bastone in **tensioni**: uno per sinistra-destra, uno per avanti-indietro.',
     fx: F => F.spin('<rect x="490" y="190" width="20" height="270" rx="6" class="dfx-solid" style="fill:var(--accent);opacity:.25"/>', 500, 456, 2.4, {swing: [-14, 14]}) +
       F.glow(290, 478, 64, 50, {dur: 1.2}) + F.glow(646, 478, 64, 50, {dur: 1.2, delay: .6}) + F.tag(322, 625, 'X: da 0 a 3.3 V') + F.tag(678, 625, 'Y: da 0 a 3.3 V')},
    {t: 'Il controller legge le tensioni', parts: ['joy-controller'],
     x: 'Il **controller** misura entrambe le tensioni e le converte in coordinate.',
     fx: F => F.dots([[354, 512], [395, 512]], {n: 2, dur: .8}) + F.dots([[646, 512], [520, 513], [475, 513]], {n: 2, dur: .9}) +
       F.glow(395, 494, 80, 38) + F.tag(450, 625, 'X = 812, Y = 498')},
    {t: 'Pulsanti e grilletto', parts: ['joy-buttons'],
     x: 'Il **trigger** e **button** sono semplici interruttori: premete o no, un bit ciascuno.',
     fx: F => F.move('<rect x="424" y="150" width="28" height="64" rx="10" class="dfx-solid" style="fill:var(--signal);opacity:.6"/>', '0 0;6 0;0 0', .7) +
       F.ring(300, 430, 16, {c: 'sig'}) + F.ring(700, 430, 16, {c: 'sig', delay: .5})},
    {t: 'Inviato al computer', parts: ['joy-controller'],
     x: 'La posizione e i pulsanti vanno al computer sopra **USB**, e il gioco risponde.',
     fx: F => F.bits([[475, 513], [520, 513], [520, 538], [735, 538], [735, 520], [960, 520]], '1100 1010', {n: 3, dur: 2.2})}
  ]},

  /* ---------------- game controller ---------------- */
  gamepad: {name: 'Giocare a un gioco', steps: [
    {t: 'Premi i pulsanti e sposta i bastoncini', parts: ['pad-buttons', 'pad-sticks'],
     x: 'Ogni **pulsante** chiude un contatto e ogni **levetta analogica** comunica quanto è inclinata.',
     fx: F => F.ring(785, 265, 17, {c: 'sig'}) + F.ring(220, 270, 14, {c: 'sig', delay: .6}) +
       ['410', '590'].map(x => `<circle r="14" class="dfx-solid" style="fill:var(--accent);opacity:.55"><animateMotion path="M${x} 328a12 12 0 1 1 0 24a12 12 0 1 1 0 -24" dur="1.6s" repeatCount="indefinite"/></circle>`).join('')},
    {t: 'Il controller legge ogni input', parts: ['pad-controller'],
     x: 'Il chip **controller** legge ogni input centinaia di volte al secondo in un piccolo report.',
     fx: F => F.dots([[265, 300], [300, 300], [300, 237], [470, 237]], {n: 2, dur: 1.2}) + F.dots([[733, 300], [700, 300], [700, 237], [530, 237]], {n: 2, dur: 1.2}) +
       F.dots([[410, 300], [470, 255]], {n: 2, dur: .9}) + F.dots([[590, 300], [530, 255]], {n: 2, dur: .9}) + F.glow(470, 215, 60, 44)},
    {t: 'Il rapporto viene inviato alla console o al PC', parts: ['pad-controller'],
     x: 'Il rapporto va alla console o al PC con **Bluetooth**, radio o un cavo USB.',
     fx: F => F.waves(500, 160, {up: true, n: 3, len: 90, h: 40, c: 'sig'}) + F.tag(620, 115, 'radio o USB', {anchor: 'start'})},
    {t: 'Il gioco risponde: rumble!', parts: ['pad-rumble'],
     x: 'Il gioco può far vibrare il controller: i **motori di vibrazione** fanno ruotare pesi eccentrici.',
     fx: F => F.waves(500, 110, {up: true, dir: -1, n: 3, len: 50, h: 40, c: 'sig'}) +
       F.dots([[470, 259], [200, 411]], {c: 'pow', n: 2, dur: 1}) + F.dots([[530, 259], [800, 411]], {c: 'pow', n: 2, dur: 1}) +
       F.shake(F.spin('<circle cx="178" cy="402" r="6" class="dfx-solid" style="fill:var(--signal)"/>', 178, 411, .25), 3, 2, .1) +
       F.shake(F.spin('<circle cx="822" cy="402" r="6" class="dfx-solid" style="fill:var(--signal)"/>', 822, 411, .25), 3, 2, .1)}
  ]},

  /* ---------------- printer: printing a page ---------------- */
  printer: {name: 'Stampare una pagina', steps: [
    {t: 'La pagina arriva', parts: ['printer-board'],
     x: 'La scheda **controller** trasforma la pagina dal computer in file di punti inchiostro.',
     fx: F => F.bits([[0, 525], [238, 525]], '0110', {n: 2, dur: 1.4}) + F.glow(238, 330, 36, 240) + F.tag(120, 490, 'dati della pagina')},
    {t: 'I rulli alimentano la carta', parts: ['printer-rollers'],
     x: 'I **rollers** tirano il giornale e lo spostano in avanti un passo esatto alla volta.',
     fx: F => ['M290 304H690', 'M290 600H690'].map(p => `<path d="${p}" class="dfx-roll"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur=".5s" repeatCount="indefinite"/></path>`).join('') +
       F.move('<path d="M330 325H650M330 349H650M330 373H650" class="dfx-ink"/>', '0 30;0 0', 2)},
    {t: 'La carrozza scorre attraverso', parts: ['printer-carriage'],
     x: 'Un **belt** e il motore scorrere il **carriage**, con le sue cartucce d\'inchiostro, attraverso la pagina.',
     fx: F => F.move('<rect x="440" y="180" width="100" height="64" rx="8" class="dfx-solid" style="fill:var(--accent);opacity:.35"/>', '-170 0;190 0;-170 0', 3) +
       F.spin('<path class="dfx-spoke" d="M738 220V244M726 232H750"/>', 738, 232, .6)},
    {t: 'Ugelli fuoco piccole gocce di inchiostro', parts: ['printer-cartridge', 'printer-carriage'],
     x: 'Piccoli ** Ugelli** nella testa di stampa gocce di inchiostro esattamente nei momenti giusti.',
     fx: F => F.move('<rect x="440" y="180" width="100" height="64" rx="8" class="dfx-solid" style="fill:var(--accent);opacity:.3"/>', '-170 0;190 0;-170 0', 3) +
       F.seq(Array.from({length: 16}, (_, i) => `<circle cx="${320 + i * 22}" cy="${440 + (i % 3) * 8}" r="5" style="fill:${['#20B5E6', '#E4419B', '#F6D523', '#2B2B2B'][i % 4]}"/>`), {step: .09, hold: 1}) +
       F.tag(785, 450, 'gocce di alcuni picolitri', {anchor: 'start'})},
    {t: 'Linea per linea, la pagina è stampata', parts: ['printer-rollers', 'printer-cartridge'],
     x: 'Strisciare per striscia, le stampe della testa e la carta si muove, fino a quando la pagina non è fatta.',
     fx: F => F.seq([421, 445, 469, 493, 517].map(y => `<path d="M330 ${y}H${y === 517 ? 520 : 650}" class="dfx-ink"/>`), {step: .45, hold: 1.5, from: 0})}
  ]},

  /* ---------------- webcam: taking a picture ---------------- */
  webcam: {name: 'Catturare il video', steps: [
    {t: 'La luce dalla scena entra', parts: ['webcam-lens'],
     x: 'La luce da voi e la vostra stanza entra la fotocamera **lens**.',
     fx: F => [[[90, 250], [260, 290]], [[90, 330], [260, 330]], [[90, 410], [260, 370]]].map(p => F.dots(p, {c: 'light', n: 3, dur: 1})).join('')},
    {t: 'La lente lo concentra sul sensore', parts: ['webcam-lens', 'webcam-sensor'],
     x: 'Il **lens** concentra la luce in un\'immagine nitida e minuscola sul sensore.',
     fx: F => [[[90, 250], [260, 290], [420, 330]], [[90, 330], [420, 330]], [[90, 410], [260, 370], [420, 330]]].map(p => F.dots(p, {c: 'light', n: 3, dur: 1.3})).join('') +
       F.glow(385, 250, 8, 160, {c: 'red', hi: .6})},
    {t: 'Milioni di pixel misurano la luce', parts: ['webcam-sensor'],
     x: 'Milioni di pixel sul sensore ** immagine** trasformano la luce in numeri: il più luminoso, il più grande.',
     fx: F => F.seq([280, 300, 320, 340, 360].map((y, i) => `<rect x="426" y="${y}" width="18" height="10" rx="1" style="fill:#FFF3B0;opacity:${[.9, .5, 1, .35, .75][i]}"/>`), {step: .2, hold: .8}) +
       F.tag(433, 505, '2 milioni di pixel × 30 frame al secondo')},
    {t: 'Il processore di immagine fa un\'immagine', parts: ['webcam-isp'],
     x: 'Il **processore d’immagine** ricava il video a colori dai dati grezzi e comprime ogni fotogramma.',
     fx: F => F.bits([[475, 330], [520, 330]], '0101', {n: 2, dur: .9}) + F.glow(520, 280, 80, 100) + F.tag(560, 505, 'colore · esposizione · compressione')},
    {t: 'Il video va al computer, e il LED mostra che è acceso', parts: ['webcam-usb'],
     x: 'Il chip **USB** invia il video al computer, e il **LED** mostra che la fotocamera è attiva.',
     fx: F => F.bits([[600, 330], [650, 330]], '0101', {n: 2, dur: .9}) + F.bits([[730, 330], [960, 330]], '1001 0110', {n: 2, dur: 1.6}) +
       F.glow(216, 226, 20, 20, {c: 'green', hi: .9, dur: .8, rx: 10})}
  ]},

  /* ---------------- power button: switching the computer on (its own diagram, scenes/devices.js) ---------------- */
  'power-button': {name: 'Accendere il computer', steps: [
    {t: 'Potenza stand-by', parts: ['pb-controller'],
     x: 'Finché è collegato alla rete, l’alimentatore mantiene una tensione di **standby** per tenere attivo il **controller di accensione**.',
     fx: F => F.dots([[872, 154], [872, 300], [722, 300]], {c: 'pow', n: 3, dur: 1.6}) + F.glow(600, 272, 120, 106, {c: 'pow', lo: .05, hi: .3, dur: 2}) +
       F.tag(760, 470, '+5 V standby, sempre su')},
    {t: 'Premi il pulsante', parts: ['pb-switch'],
     x: 'Premere il pulsante spinge un pistone che chiude due **contatti**. Una molla li apre di nuovo quando si lascia andare.',
     fx: F => F.move('<rect x="100" y="262" width="50" height="76" rx="12" class="dfx-solid" style="fill:var(--accent);opacity:.45"/>' +
         '<rect x="150" y="288" width="70" height="24" rx="4" class="dfx-solid" style="fill:var(--accent);opacity:.35"/>' +
         '<rect x="266" y="268" width="8" height="64" rx="2" class="dfx-solid" style="fill:var(--signal)"/>', '0 0;13 0;13 0;0 0;0 0', 1.6, {times: '0;.12;.5;.62;1'}) +
       F.tag(330, 160, 'rinasce quando si lascia andare')},
    {t: 'Il segnale va alla scheda', parts: ['pb-switch', 'pb-header'],
     x: 'L’interruttore chiuso porta il segnale **PWR_SW#** a 0 V attraverso il cavo e il **connettore del pannello frontale**.',
     fx: F => F.glow(284, 264, 14, 72, {c: 'sig', hi: .9, dur: .8}) + F.dots([[309, 300], [372, 310], [412, 372], [448, 386]], {n: 3, dur: 1.2}) +
       F.ring(466, 386, 12, {c: 'sig'}) + F.tag(480, 205, 'PWR_SW# tirato a 0 V')},
    {t: 'Il controllore attiva l\'alimentazione', parts: ['pb-controller'],
     x: 'Il **controller di accensione** rileva l’impulso e porta **PS_ON#** a livello basso, facendo accendere l’alimentatore.',
     fx: F => F.dots([[548, 396], [580, 396], [580, 340], [600, 340]], {n: 2, dur: .9}) + F.glow(600, 272, 120, 106, {hi: .45, dur: .8}) +
       F.dots([[720, 340], [872, 340], [872, 154]], {n: 3, dur: 1.4, delay: .4}) + F.tag(760, 470, 'PS_ON# basso: accendere')},
    {t: 'Potenza principale e la luce', parts: ['pb-led'],
     x: 'Pieno **12 V, 5 V e 3,3 V** flusso di potenza, e la scheda illumina il **power LED** attraverso la stessa intestazione.',
     fx: F => F.dots([[872, 154], [872, 370], [872, 470], [700, 470]], {c: 'pow', n: 5, dur: 1.5}) +
       F.dots([[448, 406], [390, 410], [300, 428], [190, 426]], {n: 2, dur: 1.2}) +
       F.glow(108, 410, 32, 32, {c: 'green', rx: 16, lo: .55, hi: .95, dur: 1.4}) + F.tag(330, 488, 'luce di potenza su')},
    {t: 'La stampa di nuovo', parts: ['pb-switch', 'pb-controller'],
     x: 'Premendo di nuovo si chiede al sistema di sospendersi o spegnersi. Tenendo premuto per **4 secondi** si forza lo spegnimento.',
     fx: F => F.ring(125, 300, 40, {c: 'sig', grow: 20, dur: 1.4}) + F.glow(600, 272, 120, 106, {hi: .35, dur: 1.4}) +
       F.tag(330, 160, 'tenere 4 secondi: forzato')}
  ]},

  /* ---------------- power supply: mains AC in, steady DC out (scenes/hardware.js, SCENES.psu) ---------------- */
  psu: {name: 'Trasformare l\'energia di rete in corrente continua', steps: [
    {t: 'Il raddrizzatore', parts: ['rectifier'],
     x: 'Il **AC** oscilla avanti e indietro 50 o 60 volte al secondo. I diodi del **rectifier** lo fanno scorrere solo in un modo.',
     fx: F => F.sine(102, 150, 335, 12, {c: 'pow', wl: 24}) + F.glow(186, 300, 60, 60, {c: 'pow', hi: .55}) +
       F.dots([[200, 330], [250, 330]], {c: 'pow', n: 2, dur: .9}) + F.tag(205, 180, 'AC dentro, una via d\'uscita')},
    {t: 'I condensatori', parts: ['filter-caps'],
     x: 'I grandi **condensatori** si caricano a ogni impulso e livellano la tensione, ottenendo una tensione continua di circa 325 V.',
     fx: F => F.dots([[246, 320], [290, 252]], {c: 'pow', n: 2, dur: .9}) + F.dots([[246, 340], [290, 388]], {c: 'pow', n: 2, dur: .9}) +
       F.ring(320, 250, 50, {c: 'pow', grow: 8, dur: 1.6}) + F.ring(320, 390, 50, {c: 'pow', grow: 8, dur: 1.6, delay: .8}) + F.tag(320, 180, 'circa 325 V DC')},
    {t: 'Interruttore e trasformatore', parts: ['transformer'],
     x: 'I transistor interrompono e ripristinano la corrente circa **100.000 volte al secondo**. Un piccolo **trasformatore** può così abbassare la tensione.',
     fx: F => F.dots([[370, 330], [420, 330]], {c: 'pow', n: 2, dur: .7}) + F.glow(420, 200, 26, 260, {c: 'sig', lo: .05, hi: .7, dur: .2}) +
       F.glow(470, 262, 110, 136, {c: 'pow', lo: .1, hi: .5, dur: .4}) + F.tag(505, 180, 'su e fuori, 100.000 volte al secondo')},
    {t: 'Regolamento (CEE) n', parts: ['voltage-regulation'],
     x: 'Sul lato a bassa tensione gli impulsi sono levigati, e un controller mantiene costante **12 V, 5 V e 3.3 V**.',
     fx: F => F.dots([[580, 330], [620, 330]], {c: 'pow', n: 2, dur: .7}) + F.glow(670, 210, 140, 90, {hi: .45}) +
       [690, 730, 770, 810].map((x, i) => F.ring(x, 370, 16, {c: 'pow', grow: 8, dur: 1.2, delay: i * .3})).join('') + F.tag(725, 180, 'misurato e corretto per tutto il tempo')},
    {t: 'Fuori al computer', parts: [],
     x: 'Le tensioni costanti partono attraverso i cavi: **12 V** per la CPU e la scheda grafica, **5 V** e **3.3 V** per il resto.',
     fx: F => [320, 350, 380].map((y, i) => F.dots([[850, y], [930, y], [995, y]], {c: 'pow', n: 3, dur: 1.2, delay: i * .2})).join('') +
       F.tag(745, 525, 'alla scheda madre e alle unità')}
  ]},

  /* ---------------- SSD: saving a file (scenes/hardware.js, SCENES.ssd) ---------------- */
  ssd: {name: 'Salvare un file su un SSD', steps: [
    {t: 'Attraverso il connettore', parts: ['m2-connector'],
     x: 'I dati arrivano dal computer su **PCIe**, attraverso i contatti d\'oro del connettore **M.2**.',
     fx: F => F.bits([[0, 325], [112, 325]], '0110 1011', {n: 2, dur: 1.2}) + F.glow(112, 240, 30, 172, {hi: .6}) +
       F.dots([[140, 325], [210, 325]], {n: 2, dur: .7, delay: .6}) + F.tag(300, 180, 'PCIe: fino a 7.000 MB/s')},
    {t: 'Il controllore', parts: ['ssd-controller'],
     x: 'Il **controller**, un piccolo processore, divide il file in pagine e decide dove ognuno andrà.',
     fx: F => F.dots([[140, 325], [210, 325]], {n: 2, dur: .7}) + F.glow(210, 265, 140, 140, {hi: .35}) +
       F.seq([0, 1, 2].flatMap(r => [0, 1, 2].map(c => `<rect x="${230 + c * 36}" y="${285 + r * 36}" width="28" height="28" rx="3" style="fill:var(--signal);opacity:.6"/>`)), {step: .12}) +
       F.tag(300, 180, 'il file, diviso in pagine')},
    {t: 'La cache DRAM', parts: ['dram-cache'],
     x: 'Mantiene una mappa di dove ogni pagina viene memorizzata nella cache veloce **DRAM**, in modo da poter trovare uno qualsiasi di loro in una volta.',
     fx: F => F.dots([[350, 318], [380, 318]], {n: 2, dur: .5}) + F.dots([[380, 352], [350, 352]], {n: 2, dur: .5, delay: .25}) +
       F.glow(380, 280, 100, 110, {hi: .55}) + F.tag(430, 180, 'una mappa: quale pagina è dove')},
    {t: 'Scritto in flash NAND', parts: ['nand-flash'],
     x: 'Le pagine sono scritte nei chip **NAND flash** come carica elettrica intrappolata, che rimane con l\'alimentazione spenta.',
     fx: F => F.dots([[280, 265], [280, 238], [605, 238], [605, 255]], {n: 3, dur: 1.3}) + F.dots([[605, 238], [805, 238], [805, 255]], {n: 2, dur: 1, delay: .6}) +
       F.seq([520, 720].flatMap(x => [0, 1, 2, 3].flatMap(r => [0, 1, 2, 3, 4, 5].map(c => `<rect x="${x + 12 + c * 26}" y="${268 + r * 36}" width="20" height="26" rx="2" style="fill:var(--signal);opacity:.55"/>`))), {step: .04}) +
       F.tag(705, 180, 'la carica rimane con l\'alimentazione spenta')},
    {t: 'Rileggerlo', parts: ['ssd-controller', 'nand-flash'],
     x: 'La lettura indietro richiede circa **0.1 ms**. Il controllore si diffonde anche scrive su tutte le celle, in modo da indossare uniformemente.',
     fx: F => F.bits([[605, 255], [605, 238], [280, 238], [280, 265]], '1101', {n: 2, dur: 1.1}) + F.bits([[210, 345], [140, 345], [0, 345]], '1101', {n: 2, dur: .8, delay: .6}) +
       F.seq([0, 1, 2, 3].flatMap(r => [0, 1, 2, 3, 4, 5].flatMap(c => [520, 720].map(x => `<rect x="${x + 12 + c * 26}" y="${268 + r * 36}" width="20" height="26" rx="2" style="fill:var(--accent);opacity:.45"/>`))), {step: .04}) +
       F.tag(300, 180, 'circa 0,1 ms da leggere')}
  ]},

  /* ---------------- hard drive: saving and finding data (SCENES.hdd) ---------------- */
  hdd: {name: 'Salvataggio e ricerca di dati su un disco rigido', steps: [
    {t: 'La scheda del controller', parts: ['hdd-controller-board'],
     x: 'I dati arrivano alla scheda **controller**, che guida il motore e il braccio e trasforma i dati in segnali magnetici.',
     fx: F => F.bits([[1000, 587], [760, 587]], '0110', {n: 2, dur: 1.2}) + F.dots([[690, 587], [300, 587]], {n: 3, dur: 1.4, delay: .4}) +
       F.glow(244, 572, 50, 30, {hi: .7}) + F.tag(890, 470, 'SATA: circa 250 MB/s')},
    {t: 'I vassoi girano', parts: ['hdd-spindle', 'hdd-platter'],
     x: 'Il motore **mandrino** gira i **platters** a 5.400-7.200 giri al minuto.',
     fx: F => F.spin('<path d="M450 315V167" style="stroke:var(--accent);stroke-width:4;opacity:.6"/>' + [260, 225, 190].map(y => `<circle cx="450" cy="${y}" r="5" style="fill:var(--signal)"/>`).join(''), 450, 315, .8) +
       F.ring(450, 315, 40, {c: 'pow', grow: 10}) + F.tag(890, 300, '7,200 giri al minuto')},
    {t: 'Il braccio oscilla', parts: ['hdd-arm'],
     x: 'Il braccio **actuatore ** oscilla le teste attraverso i vassoi, spostato da una bobina vocale e da un magnete al suo pin.',
     fx: F => F.spin('<path d="M728 468L470 172L484 166L742 462Z" style="fill:var(--accent);opacity:.35"/><rect x="438" y="155" width="24" height="16" rx="3" style="fill:var(--signal)"/>', 690, 505, 1.8, {swing: [0, -14]}) +
       F.glow(650, 460, 80, 90, {hi: .45}) + F.tag(890, 300, 'swung da una bobina vocale')},
    {t: 'La testa legge e scrive', parts: ['hdd-head'],
     x: 'Il **head** vola sui nanometri sopra la superficie, magnetizza piccoli punti da scrivere, e li percepisce da leggere.',
     fx: F => F.spin([0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<rect x="446" y="186" width="8" height="10" rx="1.5" transform="rotate(${a} 450 315)" style="fill:var(--signal);opacity:.8"/>`).join(''), 450, 315, 1.2) +
       F.glow(436, 153, 28, 20, {hi: .85}) + F.ring(450, 163, 10, {c: 'sig'}) + F.tag(890, 300, 'nanometri sopra il piatto')},
    {t: 'Trovare i dati richiede tempo', parts: ['hdd-arm', 'hdd-head'],
     x: 'Trovare i dati significa spostare il braccio e aspettare la rotazione: circa **10 ms**, 100 volte più lento di un SSD.',
     fx: F => F.spin('<path d="M450 315V167" style="stroke:var(--accent);stroke-width:4;opacity:.45"/>', 450, 315, .8) +
       F.spin('<path d="M728 468L470 172L484 166L742 462Z" style="fill:var(--accent);opacity:.3"/>', 690, 505, 2.4, {swing: [0, -10]}) +
       F.bits([[450, 172], [690, 505], [690, 575]], '1101', {n: 2, dur: 2.2}) + F.bits([[750, 587], [1000, 587]], '1101', {n: 2, dur: 1, delay: 1}) +
       F.tag(890, 300, 'circa 10 ms per trovare i dati')}
  ]},

  /* ---------------- cooling: carrying heat away from the CPU (scenes/hardware.js, SCENES.cooling) ---------------- */
  cooling: {name: 'Portare calore lontano dalla CPU', steps: [
    {t: 'La CPU rende il calore', parts: [],
     x: 'Il **CPU** trasforma quasi tutta la potenza che utilizza in calore, spesso 100 watt o più, da un chip la dimensione di un timbro.',
     fx: F => F.glow(435, 550, 130, 15, {c: 'red', lo: .3, hi: .9, dur: 1}) + F.waves(500, 545, {up: true, h: 55, len: 40, c: 'red', n: 3}) +
       F.tag(990, 662, 'spesso 100 watt o più', {anchor: 'end'})},
    {t: 'Pasta termica', parts: ['thermal-paste'],
     x: '**La pasta termica** riempie le piccole lacune dell\'aria tra la CPU e la base di rame del refrigerante, in modo che il calore possa attraversare.',
     fx: F => [460, 500, 540].map((x, i) => F.dots([[x, 562], [x, 512]], {c: 'red', n: 2, dur: .9, delay: i * .2})).join('') +
       F.glow(438, 540, 124, 9, {c: 'red', hi: .8, dur: .9}) + F.tag(990, 662, 'senza spazi d\'aria: il calore attraversa facilmente', {anchor: 'end'})},
    {t: 'Tubi di calore', parts: ['heat-pipes'],
     x: 'Nei tubi di **calore**, un liquido bolle alla base calda, si alza come vapore e torna a liquido nelle pinne, lasciando il suo calore.',
     fx: F => [375, 625].map(x => F.dots([[x, 500], [x, 140]], {c: 'red', n: 3, dur: 1.8})).join('') +
       [430, 570].map(x => F.dots([[x, 140], [x, 480]], {c: 'blue', n: 3, dur: 1.8, delay: .6})).join('') +
       F.tag(990, 662, 'vapore sale, liquido ritorna', {anchor: 'end'})},
    {t: 'Alette per dissipatori', parts: ['heatsink'],
     x: 'Le sottili **alette del dissipatore** distribuiscono il calore su una grande superficie, aiutando l’aria a disperderlo.',
     fx: F => F.seq([...Array(22).keys()].reverse().map(i => `<rect x="330" y="${124 + i * 16}" width="340" height="5" rx="2" style="fill:#E5533D;opacity:.7"/>`), {step: .07, hold: .8}) +
       F.tag(990, 662, 'una grande superficie per l\'aria', {anchor: 'end'})},
    {t: 'Il ventilatore muove l\'aria', parts: ['fan'],
     x: 'Il **fan** spinge l\'aria fresca attraverso le pinne, e l\'aria calda esce dall\'altra parte e lascia il caso.',
     fx: F => [200, 300, 400].map((y, i) => F.dots([[150, y], [330, y]], {c: 'blue', n: 2, dur: .9, delay: i * .15}) + F.dots([[670, y], [800, y]], {c: 'red', n: 2, dur: .9, delay: .45 + i * .15})).join('') +
       F.glow(256, 130, 54, 330, {c: 'blue', hi: .35, dur: .6}) + F.tag(990, 662, 'aria fresca in, aria calda fuori', {anchor: 'end'})},
    {t: 'Velocità segue la temperatura', parts: ['fan'],
     x: 'La scheda madre legge la temperatura della CPU e accelera il ventilatore mentre si riscalda, quindi rallenta fino a rimanere tranquillo.',
     fx: F => F.dots([[283, 600], [283, 460]], {c: 'pow', n: 2, dur: .9}) + F.dots([[283, 460], [283, 600]], {n: 2, dur: .9, delay: .45}) +
       F.glow(256, 130, 54, 330, {c: 'blue', lo: .05, hi: .45, dur: 2.4}) + F.tag(990, 662, 'più veloce quando caldo, tranquillo quando fresco', {anchor: 'end'})}
  ]},

  /* ---------------- CPU: how it runs an instruction, part by part (scenes/cpu.js, SCENES.cpu) ---------------- */
  cpu: {name: 'Come la CPU esegue un\'istruzione', steps: [
    {t: 'L\'orologio', parts: ['clock'],
     x: 'Il **clock** fa circa 4 miliardi di volte al secondo. Su ogni zecca, ogni parte del nucleo fa un passo.',
     fx: F => F.dots([[790, 215], [804, 215], [804, 175], [828, 175], [828, 215], [852, 215], [852, 175], [876, 175], [876, 215], [890, 215]], {n: 2, dur: 1.2}) +
       F.glow(775, 110, 145, 150, {hi: .35, dur: .5}) + F.tag(848, 64, 'circa 4 miliardi di zecche al secondo')},
    {t: 'Interfaccia bus e cache', parts: ['bus-interface', 'cache'],
     x: 'L\'interfaccia **bus** porta istruzioni e dati da RAM, e mantiene le copie vicine nella cache **L1 e L2**.',
     fx: F => F.dots([[856, 640], [856, 540], [745, 540]], {n: 3, dur: 1.3}) +
       F.seq([...Array(22).keys()].map(c => `<rect x="${366 + c * 17}" y="539" width="13" height="17" rx="2" style="fill:var(--signal);opacity:.75"/>`), {step: .05}) +
       F.tag(548, 64, 'copie conservate vicino al nucleo')},
    {t: 'L\'unità di controllo', parts: ['control-unit'],
     x: 'L’**unità di controllo** coordina la lettura, la decodifica e l’esecuzione della prossima istruzione.',
     fx: F => F.dots([[440, 480], [440, 262]], {n: 2, dur: .9}) +
       F.seq([[370, 160], [430, 160], [400, 208]].map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="26" rx="5" style="fill:var(--signal);opacity:.7"/>`), {step: .5, hold: .5}) +
       F.tag(440, 64, 'fetch, decodifica, esecuzione')},
    {t: 'Il decoder di istruzioni', parts: ['decoder'],
     x: 'Il ** decoder dell\'istruttoria** legge i bit dell\'istruzione e funziona su cosa fare, e con cui si registra.',
     fx: F => F.seq([155, 182, 209].map(y => `<rect x="560" y="${y}" width="125" height="22" rx="4" style="fill:var(--signal);opacity:.45"/>`), {step: .35, hold: .4}) +
       [165, 192, 219].map((y, i) => F.dots([[690, y], [730, y]], {n: 1, dur: .6, delay: i * .2})).join('') + F.tag(652, 64, 'i bit diventano segnali di controllo')},
    {t: 'I registri', parts: ['registers', 'alu'],
     x: 'I **Registrati**, la memoria più veloce della CPU, consegnano i due numeri a cui lavorare al **ALU**.',
     fx: F => F.glow(601, 343, 20, 20, {hi: .9, rx: 3}) + F.glow(653, 371, 20, 20, {hi: .9, rx: 3, delay: .3}) +
       F.dots([[601, 353], [500, 355]], {n: 2, dur: .9}) + F.dots([[653, 381], [485, 395]], {n: 2, dur: .9, delay: .3}) + F.tag(548, 64, 'i due numeri su cui lavorare')},
    {t: 'L\'ALU', parts: ['alu', 'registers'],
     x: 'Il **ALU** aggiunge, li confronta o li sposta in una singola zecca, e il risultato torna in un registro.',
     fx: F => F.glow(385, 330, 120, 90, {hi: .5, dur: .6}) + F.dots([[445, 420], [445, 452], [640, 452], [640, 440]], {n: 2, dur: 1.1, delay: .4}) +
       F.tag(445, 64, 'un\'operazione per tick')},
    {t: 'Vedilo con il codice reale', parts: ['i8086'],
     x: 'Per guardare questo con codice reale, aprire il **Intel 8086**: esegue programmi reali un\'istruzione alla volta.',
     fx: F => F.ring(109, 582, 30, {c: 'sig', grow: 16}) + F.glow(56, 548, 238, 68, {hi: .3, rx: 12}) + F.tag(175, 652, 'aprirlo per eseguire il codice reale')}
  ]},

  /* ---------------- motherboard: connecting every part (SCENES.board) ---------------- */
  board: {name: 'Collegamento di ogni parte', steps: [
    {t: 'Potenza per la CPU', parts: ['atx-power', 'vrm'],
     x: 'L\'alimentazione arriva al connettore **24-pin**. Il **VRM** trasforma 12 V in circa 1 V, ad alta corrente, per la CPU.',
     fx: F => F.dots([[648, 86], [398, 86], [398, 128]], {c: 'pow', n: 4, dur: 1.6}) + F.glow(386, 128, 24, 184, {c: 'pow', hi: .6}) +
       F.dots([[410, 220], [520, 220]], {c: 'pow', n: 3, dur: .9, delay: .6}) + F.tag(865, 250, '12 V in, circa 1 V fuori')},
    {t: 'CPU e memoria', parts: ['cpu-socket', 'ram-slots'],
     x: 'La presa **CPU** unisce il processore alla scheda, con brevi e veloci tracce alle slot **RAM** accanto a esso.',
     fx: F => F.dots([[520, 226], [430, 226]], {n: 3, dur: .8}) + F.dots([[430, 236], [520, 236]], {n: 3, dur: .8, delay: .4}) +
       F.glow(540, 170, 120, 120, {hi: .4}) + F.tag(865, 250, 'il percorso più breve e veloce')},
    {t: 'Slot PCIe e M.2', parts: ['pcie'],
     x: '**Le slot PCIe** e lo slot **M.2** collegano la scheda grafica e la SSD alla CPU attraverso corsie veloci.',
     fx: F => F.dots([[560, 310], [560, 426]], {n: 3, dur: .9}) + F.dots([[610, 310], [610, 476], [580, 476]], {n: 3, dur: 1.1}) +
       F.glow(290, 417, 300, 18, {hi: .55}) + F.glow(380, 465, 200, 22, {hi: .55, delay: .3}) + F.tag(865, 450, 'fino a 16 corsie per una scheda grafica')},
    {t: 'Il chipset', parts: ['chipset', 'sata-ports', 'rear-io'],
     x: 'Il **chipset** gestisce i collegamenti più lenti, **SATA** Drives, USB extra e le porte **rear I/O**, e li unisce alla CPU.',
     fx: F => F.dots([[680, 230], [657, 230], [657, 440]], {n: 3, dur: 1.2}) + F.dots([[657, 530], [657, 560], [684, 560]], {n: 2, dur: .8}) +
       F.dots([[612, 450], [318, 450], [318, 250], [312, 250]], {n: 3, dur: 1.8}) + F.glow(612, 440, 90, 90, {hi: .45}) + F.tag(865, 560, 'USB, SATA, suono, rete')},
    {t: 'Firmware e impostazioni', parts: ['bios', 'cmos'],
     x: 'All\'avvio la CPU carica il suo firmware dal chip **BIOS**. La batteria **CMOS** mantiene l\'orologio e le impostazioni.',
     fx: F => F.glow(462, 578, 40, 26, {hi: .7}) + F.bits([[502, 591], [580, 591], [580, 520], [612, 520]], '1011', {n: 2, dur: 1.4}) +
       F.dots([[657, 440], [657, 230], [680, 230]], {n: 2, dur: 1, delay: .7}) + F.ring(398, 591, 22, {c: 'pow'}) + F.tag(865, 600, 'firmware prima, poi il sistema operativo')},
    {t: 'Ventilatori e temperatura', parts: ['fan-header'],
     x: 'L\'intestazione **fan** alimenta la ventola della CPU e legge la sua velocità, in modo che la scheda possa girare più velocemente mentre la CPU si riscalda.',
     fx: F => '<path class="m-cable" d="M722 180H810" style="stroke-width:4"/><circle cx="850" cy="180" r="40" style="fill:none;stroke:var(--i-text-mut);stroke-width:3"/>' +
       F.spin([0, 90, 180, 270].map(a => `<ellipse cx="850" cy="159" rx="9" ry="19" transform="rotate(${a} 850 180)" style="fill:var(--accent);opacity:.7"/>`).join('') + '<circle cx="850" cy="180" r="8" style="fill:var(--i-text-mut)"/>', 850, 180, .6) +
       F.dots([[722, 174], [810, 174]], {c: 'pow', n: 2, dur: .8}) + F.dots([[810, 188], [722, 188]], {n: 2, dur: .8, delay: .4}) + F.tag(850, 260, 'più veloce quando la CPU si riscalda')}
  ]},

  /* ---------------- RAM: storing and reading bits (SCENES.ram) ---------------- */
  ram: {name: 'Memorizzazione e lettura dei bit', steps: [
    {t: 'Il chip SPD', parts: ['spd'],
     x: 'All’avvio il computer legge il **chip SPD** del modulo di memoria per conoscerne capacità, velocità e temporizzazioni.',
     fx: F => F.glow(476, 124, 48, 64, {hi: .6}) + F.bits([[500, 190], [500, 300]], '0101', {n: 2, dur: 1.2}) + F.tag(720, 300, 'dimensione, velocità, tempi')},
    {t: 'Indirizzo e dati arrivano', parts: ['dram'],
     x: 'Il controller di memoria della CPU invia un **indirizzo** attraverso i contatti dorati a tutti i **chip DRAM** contemporaneamente.',
     fx: F => [135, 215, 295, 375, 555, 635, 715, 795].map(x => F.dots([[x + 35, 262], [x + 35, 212]], {n: 2, dur: .9})).join('') +
       F.tag(720, 300, 'ogni chip nello stesso momento')},
    {t: 'Si apre una riga', parts: ['memory-cells'],
     x: 'All\'interno di ogni chip l\'indirizzo si apre un **row**: la sua linea **word** si accende ogni cella in quella riga contemporaneamente.',
     fx: F => F.glow(138, 483, 350, 14, {lo: .4, hi: .8, rx: 7}) + F.tag(300, 662, 'word line: una riga alla volta')},
    {t: 'Celle a carica', parts: ['memory-cells'],
     x: 'Ogni cella è un piccolo condensatore: ** caricato è 1**, vuoto è 0. Le linee **bit** portano ogni carica da leggere.',
     fx: F => F.glow(138, 483, 350, 14, {lo: .3, hi: .5, rx: 7}) + [0, 3, 5, 8, 10].map(c => F.dots([[150 + c * 28, 497], [150 + c * 28, 592]], {n: 2, dur: 1})).join('') +
       F.ring(150, 490, 10, {c: 'sig'}) + F.tag(300, 662, 'carica è 1, vuoto è 0')},
    {t: 'Rifiuti', parts: ['memory-cells'],
     x: 'La carica si disperde lentamente. Per **ripristinarla**, ogni riga viene letta e riscritta ogni 64 millisecondi.',
     fx: F => F.seq([0, 1, 2, 3, 4, 5, 6].map(r => `<rect x="138" y="${393 + r * 30}" width="350" height="14" rx="7" style="fill:var(--signal);opacity:.5"/>`), {step: .3, hold: .3}) +
       F.tag(300, 662, 'ogni riga, ogni 64 ms')},
    {t: 'SRAM non ha bisogno di rinfresco', parts: ['sram'],
     x: 'Le cache della CPU usano **SRAM** invece: due inverter tengono ogni bit, quindi è più veloce e non ha mai bisogno di rinfrescarsi.',
     fx: F => { const o = gsym('NOT', 650, 420, .8, 2.5).o;
       return F.dots([[o[0], o[1]], [842, o[1]], [842, 512], [802, 512]], {n: 3, dur: 1.2}) + F.dots([[731, 512], [618, 512], [618, 452], [654, 452]], {n: 3, dur: 1.2, delay: .6}) +
         F.tag(725, 662, 'tiene il suo bit mentre alimentato'); }}
  ]},

  /* ---------------- graphics card: drawing a frame (SCENES.gpu) ---------------- */
  gpu: {name: 'Disegno di una cornice', steps: [
    {t: 'Potenza per la GPU', parts: ['gpu-power'],
     x: 'La scheda ** stadi di potenza** girare 12 V dalla slot e il suo cavo di alimentazione in circa 1 V per la GPU.',
     fx: F => F.dots([[453, 190], [453, 246]], {c: 'pow', n: 2, dur: .8}) + F.glow(424, 250, 58, 180, {c: 'pow', hi: .55}) +
       F.dots([[424, 320], [350, 320]], {c: 'pow', n: 3, dur: .9, delay: .4}) + F.tag(300, 150, '12 V in, circa 1 V fuori')},
    {t: 'I comandi arrivano su PCIe', parts: ['gpu-pcie'],
     x: 'I comandi di disegno della CPU arrivano attraverso il connettore **PCIe** e il collegamento **PCIe** della GPU.',
     fx: F => F.bits([[300, 520], [300, 470], [285, 395]], '0110', {n: 2, dur: 1.4}) + F.glow(745, 556, 130, 54, {hi: .6}) + F.tag(300, 150, 'fino a 32 GB/s')},
    {t: 'I controllori di memoria recuperano i dati', parts: ['memory-controller', 'vram'],
     x: '**Controlli di memoria** modelli di fetch e texture dai chip **VRAM** intorno alla GPU, centinaia di GB al secondo.',
     fx: F => [[[214, 217], [240, 280]], [[274, 217], [275, 280]], [[334, 217], [310, 280]], [[214, 423], [240, 360]], [[274, 423], [275, 360]], [[334, 423], [310, 360]],
         [[389, 282], [320, 300]], [[389, 358], [320, 340]]].map((p, i) => F.dots(p, {n: 2, dur: .7, delay: i * .08})).join('') +
       F.glow(556, 130, 34, 470, {hi: .45}) + F.glow(890, 130, 34, 470, {hi: .45, delay: .3}) + F.tag(300, 150, 'circa 500 GB al secondo')},
    {t: 'La cache L2', parts: ['gpu-l2cache'],
     x: 'I dati che i core hanno bisogno di nuovo e di nuovo viene tenuto vicino, nella cache su chip **L2**, in modo da non aspettare VRAM.',
     fx: F => F.dots([[590, 513], [605, 513]], {n: 2, dur: .5}) + F.dots([[924, 513], [875, 513]], {n: 2, dur: .7}) + F.glow(605, 485, 270, 56, {hi: .55}) +
       [632, 686, 740, 794, 848].map((x, i) => F.dots([[x, 485], [x, 440]], {n: 1, dur: .7, delay: i * .12})).join('') + F.tag(300, 150, 'tenuto vicino ai nuclei')},
    {t: 'Le unità di calcolo lavorano in parallelo', parts: ['compute-units'],
     x: 'Migliaia di core nelle unità **compute** lavorano i colori di milioni di pixel, tutti allo stesso tempo.',
     fx: F => F.seq([0, 1, 2, 3, 4, 5].flatMap(r => [0, 1, 2, 3, 4].map(c => `<rect x="${608 + c * 54}" y="${132 + r * 56}" width="48" height="50" rx="4" style="fill:var(--signal);opacity:.5"/>`)), {step: .04, hold: .5}) +
       F.tag(300, 150, 'migliaia di pixel contemporaneamente')},
    {t: 'La cornice va sullo schermo', parts: ['gpu-media', 'display-outputs'],
     x: 'Il motore **display** invia ogni frame finito da un **display output** al monitor, 60 o più volte al secondo.',
     fx: F => F.glow(605, 556, 130, 54, {hi: .6}) + F.bits([[225, 320], [150, 320], [150, 217], [66, 217], [0, 217]], '1010', {n: 2, dur: 1.6}) +
       F.tag(300, 150, '60 o più cornici al secondo')}
  ]}
};

/* The sounds of each step (sfx.js), in step order. 'say:' is a real voice (the
   browser's speech voices); 'loop:' repeats until the next step; 'name@0.5'
   plays after half a second. */
(function(){
  const SOUNDS = {
    mic:      [['say:Ciao! Mi senti? Questa è una registrazione di prova.'], ['say-soft:Ciao! Mi senti?'], ['loop:tone-weak'],
               ['loop:tone-strong'], ['loop:steps'], ['loop:bits']],
    speakers: [['loop:bits'], ['loop:steps', 'loop:tone-weak'], ['loop:tone-strong'], ['loop:buzz'],
               ['say-loud:Ciao! Questo suono esce dall’altoparlante.']],
    monitor:  [['loop:bits'], ['loop:bits'], ['zap', 'loop:hum'], ['loop:hum'], []],
    keyboard: [['loop:keys'], ['clack', 'blip@0.35'], ['loop:scan'], ['blip', 'loop:bits'], ['loop:bits']],
    mouse:    [[], ['shutter', 'loop:scan'], ['loop:bits'], ['loop:clicks'], ['loop:bits']],
    joystick: [['whoosh'], ['loop:tone-weak'], ['loop:bits'], ['loop:clicks'], ['loop:bits']],
    gamepad:  [['loop:clicks'], ['loop:bits'], ['loop:radio'], ['chirp', 'loop:rumble']],
    printer:  [['loop:bits'], ['loop:roller'], ['loop:motor'], ['loop:motor', 'loop:drops'], ['loop:roller', 'loop:drops']],
    webcam:   [['whoosh'], ['whoosh'], ['shutter', 'loop:scan'], ['loop:bits'], ['loop:bits', 'ding@0.3']],
    'power-button': [['loop:hum'], ['loop:clicks'], ['click', 'blip@0.3'], ['relay', 'zap@0.5'], ['zap', 'loop:hum', 'ding@0.8'], ['click']],
    psu:      [['loop:hum'], ['loop:hum'], ['loop:buzz'], ['loop:hum'], ['zap', 'loop:hum']],
    cooling:  [['loop:hum'], [], ['loop:hum'], [], ['loop:motor', 'loop:waves'], ['loop:motor']],
    cpu:      [['loop:scan'], ['loop:bits'], ['loop:steps'], ['loop:bits-fast'], ['loop:bits'], ['blip', 'loop:bits'], ['chime']],
    ssd:      [['loop:bits'], ['loop:bits-fast'], ['loop:bits-fast'], ['loop:steps'], ['loop:bits']],
    hdd:      [['loop:bits'], ['loop:motor'], ['loop:motor', 'loop:clicks'], ['loop:motor', 'loop:scan'], ['loop:motor', 'loop:clicks']],
    board:    [['zap', 'loop:hum'], ['loop:bits-fast'], ['loop:bits-fast'], ['loop:bits'], ['beep'], ['loop:motor']],
    ram:      [['blip', 'loop:bits'], ['loop:bits-fast'], ['click'], ['loop:steps'], ['loop:scan'], ['loop:hum']],
    gpu:      [['zap', 'loop:hum'], ['loop:bits'], ['loop:bits-fast'], ['loop:bits-fast'], ['loop:scan'], ['loop:bits']]
  };
  Object.keys(SOUNDS).forEach(k => SOUNDS[k].forEach((s, i) => { if (DEVICE_ANIMS[k].steps[i]) DEVICE_ANIMS[k].steps[i].sfx = s; }));
})();

/* Spoken before step 1, while the whole diagram shows (no caption, nothing in focus). */
(function(){
  const INTROS = {
    mic: 'Questa è una visualizzazione interna semplificata di un microfono USB. Un microfono è un dispositivo di input: trasforma il suono della tua voce in numeri il computer può registrare o inviare. Vediamo come funziona.',
    speakers: 'Un altoparlante è un dispositivo di uscita: trasforma i numeri che il computer invia in un suono che si può sentire. Vediamo come funziona.',
    monitor: 'Questa è una visualizzazione semplificata interna di un monitor, con i suoi strati separati. Un monitor è un dispositivo di uscita: trasforma il segnale video del computer nell\'immagine che vedi. Vediamo come funziona.',
    keyboard: 'Questa è una sezione trasversale semplificata di una tastiera. Una tastiera è un dispositivo di input: ogni chiave che si preme diventa un codice che il computer capisce. Vediamo come funziona.',
    mouse: 'Questa è una visualizzazione interna semplificata di un mouse ottico. Un mouse è un dispositivo di input: dice al computer come si muove, e quando si fa clic. Vediamo come funziona.',
    joystick: 'Un joystick è un dispositivo di input: riporta in che modo, e quanto lontano, si inclina il bastone. Vediamo come funziona.',
    gamepad: 'Un controller di gioco è un dispositivo di input, e con i suoi motori arrugginiti, un dispositivo di uscita troppo. Vediamo come funziona.',
    printer: 'Questa è una visualizzazione semplificata all\'interno di una stampante a getto d\'inchiostro, dall\'alto. Una stampante è un dispositivo di uscita: mette le pagine del computer su carta, una linea di minuscole gocce di inchiostro alla volta.',
    webcam: 'Una webcam è un dispositivo di input: trasforma la luce dalla scena in video che il computer può mostrare o inviare. Vediamo come funziona.'
  };
  Object.keys(INTROS).forEach(k => { if (DEVICE_ANIMS[k]) DEVICE_ANIMS[k].intro = INTROS[k]; });
})();
