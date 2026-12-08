/* Checks what the narrator says: every "How it works" caption (js/scenes/device-anims.js) and every
   power-on walkthrough caption (POWER_STEPS in js/engine.js) goes through SFX.pieces() in js/sfx.js,
   exactly as the voice gets it. A decimal point ("3.3 V", "0.1 ms") or a name like "M.2" must never be
   taken for the end of a sentence, units and abbreviations must be spoken in words, and no symbols may
   be left over.
   Run: node build/test-speech.mjs */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* sfx.js with just enough of a browser around it (no audio, no voices) */
const ctx = vm.createContext({ console, setTimeout, clearTimeout,
  localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {}, querySelectorAll: () => [] }, addEventListener() {} });
ctx.window = ctx;
vm.runInContext(read('js/sfx.js'), ctx, { filename: 'js/sfx.js' });
const { SFX } = vm.runInContext('({SFX})', ctx);
const say = t => SFX.pieces(t).join(' | ');

let fails = 0;
const check = (ok, msg) => { if (!ok) { fails++; console.log('FAIL ' + msg); } };
const expect = (text, want) => { const got = say(text); check(got === want, `${JSON.stringify(text)}\n     said: ${JSON.stringify(got)}\n     want: ${JSON.stringify(want)}`); };

/* the cases that went wrong, and others like them */
expect('Arrivano le tensioni di **12 V, 5 V e 3,3 V**.', 'Arrivano le tensioni di 12 volt, 5 volt e 3,3 volt.');
expect('La lettura richiede circa **0,1 ms**. Il controller distribuisce le scritture.', 'La lettura richiede circa 0,1 millisecondi. Il controller distribuisce le scritture.');
expect('Attraverso i contatti del **connettore M.2**.', 'Attraverso i contatti del connettore M punto 2.');
expect('Il VRM converte 12 V in circa 1 V per la CPU.', 'Il VRM converte 12 volt in circa 1 volt per la CPU.');
expect('L’alimentatore fornisce **+5VSB** in standby.', 'L’alimentatore fornisce 5 volt di standby.');
expect('Il mouse si sposta lungo **dx** e **dy**.', 'Il mouse si sposta lungo D X e D Y.');
expect('La cache **DRAM** e i chip SRAM e VRAM.', 'La cache D RAM e i chip S RAM e V RAM.');
expect('La porta **PCIe**, le porte I/O, il firmware **UEFI** e il LED', 'La porta P C I Express, le porte ingresso e uscita, il firmware U E F I e il L E D');
expect('Centinaia di GB al secondo, come 0s e 1s.', 'Centinaia di gigabyte al secondo, come zeri e uno.');
expect('Apri l’**Intel 8086** o l’8088.', 'Apri l’Intel 80 86 o l’80 88.');
expect('Prima **PWR_SW#**, poi **PS_ON#** e infine **PWR_OK**.', 'Prima segnale del pulsante di accensione, poi P S on e infine alimentazione stabile.');
expect('Un jack da 3,5 mm. USB 3.0 e PCIe 4.0! Versione 1.2? Sì.', 'Un jack da 3,5 millimetri. USB 3.0 e P C I Express 4.0! Versione 1.2? Sì.');
/* a long text is still cut at the ends of sentences, never inside a number */
const long = 'The first sentence talks about 3.3 volts and 0.1 milliseconds at some length, so that it is long. '.repeat(4).trim();
const ps = SFX.pieces(long);
check(ps.length > 1 && ps.every(p => p.length <= 220 && /[.!?]$/.test(p)), 'a long text is cut into pieces at sentence ends: ' + JSON.stringify(ps));

/* every caption the site narrates */
const dctx = vm.createContext({ console });
vm.runInContext(read('js/scenes/device-anims.js'), dctx, { filename: 'js/scenes/device-anims.js' });
const { DEVICE_ANIMS } = vm.runInContext('({DEVICE_ANIMS})', dctx);
const captions = [];
for (const [k, a] of Object.entries(DEVICE_ANIMS)) a.steps.forEach((st, i) => captions.push([`${k} step ${i + 1}`, st.x]));
vm.runInContext(read('js/data/power-on.js'), dctx, { filename: 'js/data/power-on.js' });
dctx.POWER_STEPS.forEach((step, i) => captions.push([`power-on step ${i + 1}`, step.say]));
check(captions.length > 80, 'found the captions (' + captions.length + ')');
for (const [where, text] of captions) {
  const ps = SFX.pieces(text), all = ps.join(' ');
  const bad = [
    [/\d\.\s+\d/, 'a decimal number cut in two'], [/\b1 volts\b/, '"1 volts"'], [/\b(\w+) \1\b/i, 'a word said twice'],
    [/\*\*|#|_|→|×/, 'a symbol left over'], [/\bdx\b|\bdy\b/, 'dx or dy'], [/\b[DSV]RAM\b|\bPCIe\b|\bUEFI\b|\bI\/O\b|\bLED\b|\bM\.2\b|\b808[68]\b/, 'an abbreviation or a number a voice gets wrong'],
    [/\d\s?(?:V|ms|GB|MB)\b/, 'a unit not in words']
  ].filter(([re]) => re.test(all)).map(([, msg]) => msg);
  check(!bad.length, `${where}: ${bad.join(', ')}\n     said: ${JSON.stringify(all)}`);
  check(ps.every(p => p.length <= 220), `${where}: a piece longer than 220 characters`);
}
if (fails) { console.log(`${fails} speech check(s) failed.`); process.exit(1); }
console.log(`All speech checks passed (${captions.length} narrated captions).`);
