/* ==========================================================
   data/chips.js
   Level 5: real 74-series chips. Pinouts: labels[i] is pin i+1; kinds: i=input, o=output, p=power.
   Edit the text here, then run: node build/build.mjs
   ========================================================== */
/* ---------------- Level 5: physical logic ICs ---------------- */
var GATE14 = {labels:['1A','1B','1Y','2A','2B','2Y','GND','3Y','3A','3B','4Y','4A','4B','VCC'],kinds:'iioiiopoiioiip',
  units:[['Porta 1',[1,2,3]],['Porta 2',[4,5,6]],['Porta 3',[9,10,8]],['Porta 4',[12,13,11]]]};
var CHIPS = {
 'ic-7408':Object.assign({part:'74LS08',desc:'Quad 2-input E',gate:'AND'},GATE14),
 'ic-7432':Object.assign({part:'74LS32',desc:'Quad 2 ingresso O',gate:'OR'},GATE14),
 'ic-7400':Object.assign({part:'74LS00',desc:'Quad 2-input NAND',gate:'NAND'},GATE14),
 'ic-7486':Object.assign({part:'74LS86',desc:'Quad 2-input XOR',gate:'XOR'},GATE14),
 'ic-7402':{part:'74LS02',desc:'Quad NOR a 2 ingressi',gate:'NOR',labels:['1Y','1A','1B','2Y','2A','2B','GND','3A','3B','3Y','4A','4B','4Y','VCC'],kinds:'oiioiipiioiiop',
   units:[['Porta 1',[2,3,1]],['Porta 2',[5,6,4]],['Porta 3',[8,9,10]],['Porta 4',[11,12,13]]]},
 'ic-7404':{part:'74LS04',desc:'Inverter di esagonale',gate:'NOT',labels:['1A','1Y','2A','2Y','3A','3Y','GND','4Y','4A','5Y','5A','6Y','6A','VCC'],kinds:'ioioiopoioioip',
   units:[['1',[1,2]],['2',[3,4]],['3',[5,6]],['4',[9,8]],['5',[11,10]],['6',[13,12]]]},
 'ic-74283':{part:'74LS283',desc:'Scala completa binaria a 4 bit',labels:['Σ2','B2','A2','Σ1','A1','B1','C0','GND','C4','Σ4','B4','A4','Σ3','A3','B3','VCC'],kinds:'oiioiiipooiioiip',
   units:[['Bit 1',[5,6,4]],['Bit 2',[3,2,1]],['Bit 3',[14,15,13]],['Numero 4',[12,11,10]],['Riporto',[7,9]]]},
 'ic-74157':{part:'74LS157',desc:'Quad 2 a 1 multiplexer',labels:['A/B','1A','1B','1Y','2A','2B','2Y','GND','3Y','3B','3A','4Y','4B','4A','~G','VCC'],kinds:'iiioiiopoiioiiip',
   units:[['Mux 1',[2,3,4]],['Mux 2',[5,6,7]],['Mux 3',[11,10,9]],['Mux 4',[14,13,12]],['Controllo',[1,15]]]},
 'ic-7485':{part:'74LS85',desc:'comparatore di magnitudo a 4 bit',labels:['B3','A<B in','A=B in','A>B in','A>B out','A=B out','A<B out','GND','B0','A0','B1','A1','A2','B2','A3','VCC'],kinds:'iiiiooopiiiiiiip',
   units:[['Bit 3',[15,1]],['Bit 2',[13,14]],['Bit 1',[12,11]],['Bit 0',[10,9]],['Uscite',[5,6,7]],['Cascata',[2,3,4]]]},
 'ic-7474':{part:'74LS74',desc:'Dual D flip-flop',labels:['~1CLR','1D','1CLK','~1PRE','1Q','~1Q','GND','~2Q','2Q','~2PRE','2CLK','2D','~2CLR','VCC'],kinds:'iiiioopooiiiip',
   units:[['Flip-flop 1',[1,2,3,4,5,6]],['Flip-flop 2',[13,12,11,10,9,8]]]},
};
function icDef(id, parent, extra){
  const c = CHIPS[id], pins = c.labels.length, vcc = pins, gnd = pins/2;
  const lc = c.desc[0].toLowerCase()+c.desc.slice(1), what = lc;
  def(id, Object.assign({name:'Chip '+c.part,parent,level:5,scene:'ic',tip:`Chip a ${pins} pin: ${what}`,
   short:`Un vero chip ${pins}-pin: ${what}.`,
   what:`Lo ${c.part} è un circuito integrato che è possibile acquistare per alcuni centesimi e collegare un pannello di pane. Il pacchetto ${pins}-pin contiene ${extra.inside}, condividendo un alimentatore.`,
   does:`Collegare +5 V per pin ${vcc} e terra per pin ${gnd}. ${extra.does}`,
   why:'I chip logici discreti ti permettono di vedere e testare le stesse idee che si nascondono all\'interno di un processore.',
   ex:[[c.part,'Basso potere Schottky TTL, 5 V'],[c.part.replace('LS','HC'),'Versione CMOS, 2–6 V, potenza inferiore'],[c.part.replace('LS','HCT'),'CMOS con ingressi compatibili con TTL'],['Produttori','Texas Instruments, Nexperia, onsemi e altri']],
   specs:[['Famiglia','LS-TTL (Sottky a bassa potenza)'],['Fornitura','5 V (4.75–5.25 V)'],['Pacchetto',`DIP-${pins} (anche superficie-montaggio)`],['Contenuto',extra.contents],['Ritardo',extra.delay||'circa 10–20 ns']],
   fact:extra.fact, ic:true, rel:[[parent,'Il concetto che questo chip implementa']]}, extra.o||{}));
}

/* ---------------- Chips (Level 5) ---------------- */
var GATE_DOES = 'Ogni porta poi funziona da solo: mettere livelli logici sui suoi pin di ingresso e leggere il risultato sul suo pin di uscita.';
icDef('ic-7408','and-gate',{inside:'quattro porte e 2 ingresso separati',does:GATE_DOES,contents:'4 × 2 ingresso E',
  fact:'I chip della serie 7400 sono in produzione dagli anni Sessanta. Molti studenti li usano tuttora per costruire computer completi a 8 bit su breadboard.'});
icDef('ic-7432','or-gate',{inside:'quattro porte O 2 ingresso separate',does:GATE_DOES,contents:'4 × 2 ingresso O',
  fact:'Il 74LS32 ha esattamente lo stesso layout pin del 74LS08 e 74LS00, quindi un chip sbagliato nella presa destra ancora “adatta”.'});
icDef('ic-7404','not-gate',{inside:'sei inverter separati (NOT gates)',does:'Ogni inverter ha un ingresso e un\'uscita. Gli ingressi non utilizzati devono essere legati a un livello fisso piuttosto che a sinistra galleggiante.',contents:'6 × inverter',
  fact:'Poiché ha sei porte invece di quattro, il 74LS04 è chiamato un inverter “ex”.'});
icDef('ic-7400','nand-gate',{inside:'quattro porte NAND a 2 ingressi separate',does:GATE_DOES,contents:'4 × 2 ingresso NAND',
  fact:'Il 7400 ha dato il suo numero a tutta la famiglia 7400, e dal momento che NAND è universale, un mucchio di 7400 chip da solo è sufficiente per costruire qualsiasi circuito di logica.'});
icDef('ic-7402','nor-gate',{inside:'quattro porte NOR separate a 2 ingressi',does:'Si noti che il 74LS02 ha un diverso layout pin dal 74LS00: ogni uscita viene prima dei suoi ingressi.',contents:'4 × 2 input NOR',
  fact:'A differenza della maggior parte dei chip porta 14 pin, il 74LS02 mette il pin di uscita di ogni porta prima dei suoi due ingressi, una trappola classica quando si cablaggi una breadboard.'});
icDef('ic-7486','xor-gate',{inside:'quattro porte XOR separate a 2 ingressi',does:GATE_DOES,contents:'4 × 2 input XOR',
  fact:'Abbinato ad una scala 74LS283, una 74LS86 trasforma l\'adder in un subtrattore a 4 bit: le porte XOR invertiscono B quando si desidera sottrarre.'});
icDef('ic-74283','adder',{inside:'una scala a 4 bit completa con il trasporto veloce',does:'Mettere due numeri a 4 bit su A1–A4 e B1–B4 e un carico su C0. La somma appare su Σ1–Σ4, e il passaggio su C4.',contents:'Scala a 4 bit con trasporto veloce',
  delay:'circa 15–25 ns',fact:'Catena due 74LS283s, C4 in C0, e si dispone di una scala a 8 bit: esattamente quante CPU del panno per hobby fanno il loro aritmetico.'});
icDef('ic-74157','multiplexer',{inside:'quattro multiplexers da 2 a 1 che condividono un pin selezionato',does:'Quando il pin selezionato (A/B, pin 1) è 0, ogni uscita Y copia il suo ingresso A; quando è 1, gli ingressi B sono passati. Il pin di abilitazione (G, pin 15) deve essere tenuto basso.',contents:'4 × 2-to-1 mux, selezionare condiviso'});
N['ic-74157'].fact = 'Poiché tutti e quattro i mux condividono un pin selezionato, un singolo 74LS157 può cambiare un numero intero a 4 bit tra due sorgenti contemporaneamente.';
icDef('ic-7474','d-flip-flop',{inside:'due infradito D separati con ingressi preimpostati e chiari',does:'Su ogni bordo in aumento di CLK, le copie D. I pin PRE e CLR attivi-bassi forzano immediatamente da Q a 1 o 0.',contents:'2 × D flip-flop',
  fact:'Quattro 74LS74 chips ti danno otto infradito: sufficiente per costruire un registro a 8 bit a mano.'});
icDef('ic-7485','comparator',{inside:'un comparatore di magnitudo a 4 bit completo',does:'Mettere i due numeri su A3–A0 e B3–B0. Per un singolo chip, legare l\'ingresso di cascata “A=B in” (pin 3) alto e gli altri due ingressi di cascata bassi. La risposta appare sui pin 5, 6 e 7.',contents:'comparatore di magnitudo a 4 bit',
  delay:'circa 20–30 ns',fact:'I tre ingressi in cascata permettono di incatenare diverse 74LS85 chips: il chip che gestisce i bit inferiori passa il verdetto fino al prossimo, in modo da poter confrontare i numeri 8, 12 o 16 bit.'});

/* ==========================================================
   More real chips, with pin diagrams and internal structure.
   Fields: part, desc, labels (pin 1 first), kinds (one letter per pin:
   i input, o output, b bidirectional, p power, n not connected / other),
   units ([[name, [pins]]] for the highlight buttons), power (pins),
   pkg (package name), to220 (3-pin regulator drawing),
   inside: 'gates' (drawn automatically from the gate units) or a block
   diagram {cols:[[{id,t,s,k}]], arrows:[[from,to,'both']], left/right/bottom:
   [[label, kind, blockId(s)]], groups:[[title,[ids]]]}. "\n" breaks lines.
   Pinouts follow the classic manufacturer datasheets. Always check the
   datasheet for your exact part before wiring a circuit.
   ========================================================== */
['ic-7408','ic-7432','ic-7400','ic-7486','ic-7402','ic-7404'].forEach(id => CHIPS[id].inside = 'gates');
Object.assign(CHIPS['ic-74283'], {inside:{cols:[[{id:'a',t:'Ingressi A1–A4 e B1–B4'}],[{id:'fa',t:'4 addensatori completi',s:'uno per bit',k:'acc'},{id:'cla',t:'Logica di trasporto veloce',s:'look-ahead'}],[{id:'s',t:'Esecuzioni di Sum'},{id:'co',t:'Riporto in uscita'}]],
  arrows:[['a','fa'],['fa','s'],['a','cla'],['cla','fa'],['cla','co']], left:[['A1–A4, B1–B4','in','a']], right:[['Σ1–Σ4','out','s'],['C4','out','co']], bottom:[['C0 (carry in)','in','cla']]}});
Object.assign(CHIPS['ic-74157'], {inside:'mux157'});
Object.assign(CHIPS['ic-7474'], {inside:{cols:[[{id:'f1',t:'D flip-flop 1',s:'positive-edge triggered',k:'acc'},{id:'f2',t:'D flip-flop 2',s:'positive-edge triggered',k:'acc'}]],
  arrows:[], left:[['1D, 1CLK, 1PRE, 1CLR','in','f1'],['2D, 2CLK, 2PRE, 2CLR','in','f2']], right:[['1Q, 1Q̄','out','f1'],['2Q, 2Q̄','out','f2']]}});
Object.assign(CHIPS['ic-7485'], {inside:{cols:[[{id:'in',t:'A3–A0, B3–B0'}],[{id:'eq',t:'Paragone',s:'4 porte XNOR',k:'acc'},{id:'mag',t:'Logica della Magnitudine',s:'first differing bit wins'}],[{id:'cas',t:'La logica del Cascade'}]],
  arrows:[['in','eq'],['eq','mag'],['mag','cas']], left:[['A3–A0, B3–B0','in','in']], right:[['A>B, A=B, A<B','out','cas']], bottom:[['cascade inputs','in','cas']]}});
CHIPS['ic-7404'].units.forEach(u => u[0] = 'Inverter ' + u[0]);

const GATE_INSIDE = 'gates';
Object.assign(CHIPS, {
 'ic-74266':{part:'74LS266',desc:'Quad 2-input XNOR, collettore aperto',gate:'XNOR',labels:['1A','1B','1Y','2Y','2A','2B','GND','3A','3B','3Y','4Y','4A','4B','VCC'],kinds:'iiooiipiiooiip',
   units:[['Porta 1',[1,2,3]],['Porta 2',[5,6,4]],['Porta 3',[8,9,10]],['Porta 4',[12,13,11]]],inside:GATE_INSIDE},
 'ic-8086':{part:'8086',desc:'Microprocessore a 16 bit',labels:['GND','AD14','AD13','AD12','AD11','AD10','AD9','AD8','AD7','AD6','AD5','AD4','AD3','AD2','AD1','AD0','NMI','INTR','CLK','GND',
   'RESET','READY','~TEST','~INTA','ALE','~DEN','DT/~R','M/~IO','~WR','HLDA','HOLD','~RD','MN/~MX','~BHE/S7','A19/S6','A18/S5','A17/S4','A16/S3','AD15','VCC'],
   kinds:'pbbbbbbbbbbbbbbbiiipiiioooooooioiooooobp', power:[1,20,40], pkg:'DIP-40',
   units:[['Indirizzi e dati',[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,39]],['Indirizzi e stato',[34,35,36,37,38]],['Controllo del bus',[24,25,26,27,28,29,32]],['Interruzioni',[17,18,23]],['Clock e reset',[19,21,22]],['Richiesta e rilascio del bus',[30,31]],['Modalità',[33]]],
   inside:{groups:[['Interfaccia del bus (BIU)',['bus','sum','seg','ip','q']],['Unità di esecuzione (EU)',['ctl','alu','flags','regs']]],
     cols:[[{id:'bus',t:'Controllo del bus',s:'bus multiplexato',k:'acc'},{id:'sum',t:'Sommatore di indirizzi',s:'segmento × 16 + offset'}],
           [{id:'seg',t:'Registri di segmento',s:'CS DS SS ES'},{id:'ip',t:'IP'},{id:'q',t:'La coda d\'istruzione',s:'6 byte'}],
           [{id:'ctl',t:'Controllo dell\'UE',s:'decodifica istruzioni'},{id:'alu',t:'ALU',s:'16-bit',k:'acc'},{id:'flags',t:'Flag',s:'O D I T S Z A P C'}],
           [{id:'regs',t:'Registri generali',s:'AX BX CX DX\nSP BP SI DI'}]],
     arrows:[['sum','bus'],['seg','sum'],['ip','sum'],['bus','q'],['q','ctl'],['ctl','alu'],['alu','regs','both'],['alu','flags']],
     left:[['AD0–AD15','bi','bus'],['A16–A19, BHE','out','bus'],['RD, WR, M/IO, ALE','out','bus']], bottom:[['CLK, RESET, READY','in','ctl'],['NMI, INTR','in','ctl']]}},
 'ic-8088':{part:'8088',desc:'CPU a 16 bit, bus a 8 bit',labels:['GND','A14','A13','A12','A11','A10','A9','A8','AD7','AD6','AD5','AD4','AD3','AD2','AD1','AD0','NMI','INTR','CLK','GND',
   'RESET','READY','~TEST','~INTA','ALE','~DEN','DT/~R','IO/~M','~WR','HLDA','HOLD','~RD','MN/~MX','~SS0','A19/S6','A18/S5','A17/S4','A16/S3','A15','VCC'],
   kinds:'pooooooobbbbbbbbiiipiiioooooooioioooooop', power:[1,20,40], pkg:'DIP-40',
   units:[['Indirizzi e dati',[9,10,11,12,13,14,15,16]],['Indirizzo',[2,3,4,5,6,7,8,39,35,36,37,38]],['Controllo del bus',[24,25,26,27,28,29,32,34]],['Interruzioni',[17,18,23]],['Clock e reset',[19,21,22]],['Richiesta e rilascio del bus',[30,31]],['Modalità',[33]]],
   inside:{groups:[['Interfaccia del bus (BIU)',['bus','sum','seg','ip','q']],['Unità di esecuzione (EU)',['ctl','alu','flags','regs']]],
     cols:[[{id:'bus',t:'Controllo del bus',s:'bus dati a 8 bit',k:'acc'},{id:'sum',t:'Sommatore di indirizzi',s:'segmento × 16 + offset'}],
           [{id:'seg',t:'Registri di segmento',s:'CS DS SS ES'},{id:'ip',t:'IP'},{id:'q',t:'La coda d\'istruzione',s:'4 byte'}],
           [{id:'ctl',t:'Controllo dell\'UE',s:'decodifica istruzioni'},{id:'alu',t:'ALU',s:'16-bit',k:'acc'},{id:'flags',t:'Flag',s:'O D I T S Z A P C'}],
           [{id:'regs',t:'Registri generali',s:'AX BX CX DX\nSP BP SI DI'}]],
     arrows:[['sum','bus'],['seg','sum'],['ip','sum'],['bus','q'],['q','ctl'],['ctl','alu'],['alu','regs','both'],['alu','flags']],
     left:[['AD0–AD7','bi','bus'],['A8–A19','out','bus'],['RD, WR, IO/M, ALE','out','bus']], bottom:[['CLK, RESET, READY','in','ctl'],['NMI, INTR','in','ctl']]}},
 'ic-z80':{part:'Z80',desc:'Microprocessore a 8 bit',labels:['A11','A12','A13','A14','A15','CLK','D4','D3','D5','D6','+5V','D2','D7','D0','D1','~INT','~NMI','~HALT','~MREQ','~IORQ',
   '~RD','~WR','~BUSACK','~WAIT','~BUSREQ','~RESET','~M1','~RFSH','GND','A0','A1','A2','A3','A4','A5','A6','A7','A8','A9','A10'],
   kinds:'oooooibbbbpbbbbiiooooooiiioopooooooooooo', power:[11,29], pkg:'DIP-40',
   units:[['Indirizzo bus',[30,31,32,33,34,35,36,37,38,39,40,1,2,3,4,5]],['Data bus',[14,15,12,8,7,9,10,13]],['Memoria / I/O',[19,20,21,22,27,28]],['Interruzioni',[16,17]],['Controllo della CPU',[18,24,26]],['Condivisione degli bus',[23,25]],['Clock',[6]]],
   inside:{cols:[[{id:'dbi',t:'Interfaccia dell\'bus dati',k:'acc'}],[{id:'ir',t:'Registro istruzioni'},{id:'dec',t:'Decoder e controllo'}],[{id:'alu',t:'ALU',s:'8-bit',k:'acc'},{id:'regs',t:'Registri',s:'A F B C D E H L + un secondo set, IX, IY, SP'}],[{id:'addr',t:'Buffer di indirizzi',s:'PC, SP'}]],
     arrows:[['dbi','ir'],['ir','dec'],['dec','alu'],['alu','regs','both'],['regs','addr'],['dbi','alu','both']],
     left:[['D0–D7','bi','dbi']], right:[['A0–A15','out','addr']], bottom:[['RD, WR, MREQ, IORQ, M1','out','dec'],['INT, NMI, WAIT, RESET','in','dec']]}},
 'ic-6502':{part:'6502',desc:'Microprocessore a 8 bit',labels:['VSS','RDY','Φ1','~IRQ','NC','~NMI','SYNC','VCC','A0','A1','A2','A3','A4','A5','A6','A7','A8','A9','A10','A11',
   'VSS','A12','A13','A14','A15','D7','D6','D5','D4','D3','D2','D1','D0','R/~W','NC','NC','Φ0','SO','Φ2','~RES'],
   kinds:'pioiniopoooooooooooopoooobbbbbbbbonniioi', power:[1,8,21], pkg:'DIP-40',
   units:[['Indirizzo bus',[9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25]],['Data bus',[26,27,28,29,30,31,32,33]],['Interruzioni',[4,6]],['Controllo',[2,7,34,38,40]],['Clock',[3,37,39]],['Non collegato',[5,35,36]]],
   inside:{cols:[[{id:'dbb',t:'Buffer bus dati',k:'acc'}],[{id:'ir',t:'Registro istruzioni'},{id:'pla',t:'Decode (PLA) e tempistiche'}],[{id:'alu',t:'ALU',s:'8-bit',k:'acc'},{id:'regs',t:'Registri',s:'A  X  Y  S  P'}],[{id:'pc',t:'Contatore del programma',s:'16-bit'},{id:'ab',t:'Buffer di indirizzi'}]],
     arrows:[['dbb','ir'],['ir','pla'],['pla','alu'],['alu','regs','both'],['pc','ab'],['dbb','alu','both']],
     left:[['D0–D7','bi','dbb']], right:[['A0–A15','out','ab']], bottom:[['IRQ, NMI, RES, RDY','in','pla'],['R/W, SYNC','out','pla']]}},
 'ic-6116':{part:'6116',desc:'2K × 8 RAM statica',labels:['A7','A6','A5','A4','A3','A2','A1','A0','D0','D1','D2','GND','D3','D4','D5','D6','D7','~CS','A10','~OE','~WE','A9','A8','VCC'],
   kinds:'iiiiiiiibbbpbbbbbiiiiiip', pkg:'DIP-24', units:[['Indirizzo',[8,7,6,5,4,3,2,1,23,22,19]],['Dati',[9,10,11,13,14,15,16,17]],['Controllo',[18,20,21]]],
   inside:{cols:[[{id:'row',t:'Decodificatore di riga'},{id:'cd',t:'Decodificatore di colonna'}],[{id:'arr',t:'Array di memoria',s:'16,384 cellule SRAM',k:'acc'},{id:'col',t:'Colonna I/O',s:'amplificatori di lettura'}],[{id:'io',t:'Buffer di dati'},{id:'ctl',t:'Logica di controllo',s:'lettura / scrittura'}]],
     arrows:[['row','arr'],['cd','col'],['arr','col','both'],['col','io','both'],['ctl','io']], left:[['A0–A10','in',['row','cd']]], right:[['D0–D7','bi','io']], bottom:[['CS, OE, WE','in','ctl']]}},
 'ic-62256':{part:'62256',desc:'32K × 8 RAM statica',labels:['A14','A12','A7','A6','A5','A4','A3','A2','A1','A0','D0','D1','D2','GND','D3','D4','D5','D6','D7','~CS','A10','~OE','A11','A9','A8','A13','~WE','VCC'],
   kinds:'iiiiiiiiiibbbpbbbbbiiiiiiiip', pkg:'DIP-28', units:[['Indirizzo',[10,9,8,7,6,5,4,3,25,24,21,23,2,26,1]],['Dati',[11,12,13,15,16,17,18,19]],['Controllo',[20,22,27]]],
   inside:{cols:[[{id:'row',t:'Decodificatore di riga'},{id:'cd',t:'Decodificatore di colonna'}],[{id:'arr',t:'Array di memoria',s:'262,144 cellule SRAM',k:'acc'},{id:'col',t:'Colonna I/O',s:'amplificatori di lettura'}],[{id:'io',t:'Buffer di dati'},{id:'ctl',t:'Logica di controllo',s:'lettura / scrittura'}]],
     arrows:[['row','arr'],['cd','col'],['arr','col','both'],['col','io','both'],['ctl','io']], left:[['A0–A14','in',['row','cd']]], right:[['D0–D7','bi','io']], bottom:[['CS, OE, WE','in','ctl']]}},
 'ic-4164':{part:'4164',desc:'64K × 1 RAM dinamica',labels:['NC','D','~W','~RAS','A0','A2','A1','VCC','A7','A5','A4','A3','A6','Q','~CAS','VSS'],
   kinds:'niiiiiipiiiiioip', power:[8,16], pkg:'DIP-16', units:[['Riga / colonna',[5,7,6,12,11,10,13,9]],['Dati in / out',[2,14]],['Strobi',[4,15,3]]],
   inside:{cols:[[{id:'ral',t:'Latch di riga',s:'catturato da RAS'},{id:'cal',t:'Latch di colonna',s:'catturato da CAS'}],[{id:'rd',t:'Decodificatore di riga'},{id:'cd',t:'Decoder a colonna'}],[{id:'arr',t:'Array di memoria',s:'65,536 celle: transistor + condensatore',k:'acc'},{id:'sa',t:'Amplificatori e rinfresco'}],[{id:'io',t:'Dati in / out'}]],
     arrows:[['ral','rd'],['cal','cd'],['rd','arr'],['cd','sa'],['arr','sa','both'],['sa','io','both']], left:[['A0–A7','in',['ral','cal']],['RAS','in','ral'],['CAS','in','cal']], right:[['D in, Q out','bi','io']], bottom:[['W (scrivi)','in','io']]}},
 'ic-27c256':{part:'27C256',desc:'32K × 8 EPROM',labels:['VPP','A12','A7','A6','A5','A4','A3','A2','A1','A0','O0','O1','O2','GND','O3','O4','O5','O6','O7','~CE','A10','~OE','A11','A9','A8','A13','A14','VCC'],
   kinds:'piiiiiiiiiooopoooooiiiiiiiip', power:[1,14,28], pkg:'DIP-28', units:[['Indirizzo',[10,9,8,7,6,5,4,3,25,24,21,23,2,26,27]],['Data out',[11,12,13,15,16,17,18,19]],['Controllo',[20,22]]],
   inside:{cols:[[{id:'row',t:'Decodificatore di riga'},{id:'cd',t:'Decodificatore di colonna'}],[{id:'arr',t:'Matrice EPROM',s:'262.144 celle a gate flottante',k:'acc'},{id:'col',t:'Seleziona colonna',s:'e programmazione'}],[{id:'out',t:'Buffer di uscita'},{id:'ctl',t:'Chip e output abilitano'}]],
     arrows:[['row','arr'],['cd','col'],['arr','col'],['col','out'],['ctl','out']], left:[['A0–A14','in',['row','cd']]], right:[['O0–O7','out','out']], bottom:[['VPP (programma)','pwr','col'],['CE, OE','in','ctl']]}},
 'ic-w25q128':{part:'W25Q128',desc:'128 Mbit SPI flash',labels:['~CS','DO','~WP','GND','DI','CLK','~HOLD','VCC'],kinds:'ioipiiip', pkg:'SOIC-8',
   units:[['Bus SPI',[1,2,5,6]],['Proteggere / tenere',[3,7]]],
   inside:{cols:[[{id:'spi',t:'Interfaccia e controllo SPI',k:'acc'}],[{id:'st',t:'Registrazioni di stato'},{id:'adr',t:'Contatore di indirizzo'}],[{id:'buf',t:'Buffer di pagina',s:'256 byte'},{id:'hv',t:'Generatore ad alta tensione'}],[{id:'arr',t:'Array flash',s:'16 MB',k:'acc'}]],
     arrows:[['spi','st','both'],['spi','adr'],['adr','buf'],['buf','arr','both'],['hv','arr']], left:[['CS, CLK, DI','in','spi'],['DO','out','spi']], bottom:[['WP, HOLD','in','spi']]}},
 'ic-24c02':{part:'24C02',desc:'EEPROM I²C da 2 kbit',labels:['A0','A1','A2','GND','SDA','SCL','WP','VCC'],kinds:'iiipbiip', pkg:'DIP-8 / SOIC-8',
   units:[['Indirizzo del chip',[1,2,3]],['Bus I²C',[5,6]],['Scrivere proteggere',[7]]],
   inside:{cols:[[{id:'i2c',t:'Interfaccia I²C',s:'inizio / arresto, riconoscimento',k:'acc'}],[{id:'cnt',t:'Contatore dell\'indirizzo di Word'},{id:'cmp',t:'Indirizzo del dispositivo'}],[{id:'arr',t:'Array di EEPROM',s:'256 × 8',k:'acc'},{id:'wp',t:'Controllo di scrittura',s:'pompa di carica'}]],
     arrows:[['i2c','cnt','both'],['i2c','cmp'],['cnt','arr','both'],['wp','arr']], left:[['SDA','bi','i2c'],['SCL','in','i2c']], bottom:[['A0–A2','in','cmp'],['WP','in','wp']]}},
 'ic-555':{part:'NE555',desc:'Timer',labels:['GND','TRIG','OUT','~RESET','CTRL','THR','DIS','VCC'],kinds:'pioiiiop', power:[1,8], pkg:'DIP-8',
   units:[['Ingressi di temporizzazione',[2,6]],['Uscita',[3]],['Scarico',[7]],['Ripristino, controllo',[4,5]]],
   inside:{cols:[[{id:'div',t:'Divisore di tensione',s:'tre resistori da 5 kΩ:\n⅓ e ⅔ di VCC'}],[{id:'c1',t:'Comparatore 1',s:'THR supera\n⅔ di VCC?'},{id:'c2',t:'Comparatore 2',s:'TRIG sotto\n⅓ di VCC?'}],[{id:'ff',t:'Flip-flop',s:'set / reset',k:'acc'}],[{id:'out',t:'Fase di uscita'},{id:'dis',t:'Trasmettitore di scarico'}]],
     arrows:[['div','c1'],['div','c2'],['c1','ff'],['c2','ff'],['ff','out'],['ff','dis']], left:[['CTRL','in','div']], right:[['OUT','out','out'],['DIS','out','dis']], bottom:[['THR','in','c1'],['TRIG','in','c2'],['RESET','in','ff']]}},
 'ic-74161':{part:'74LS161',desc:'Contatore binario a 4 bit',labels:['~CLR','CLK','A','B','C','D','ENP','GND','~LOAD','ENT','QD','QC','QB','QA','RCO','VCC'],kinds:'iiiiiiipiiooooop',
   units:[['Ingressi di carico',[3,4,5,6]],['Uscite',[14,13,12,11]],['Controllo del conteggio',[2,7,10,15]],['Carico, chiaro',[1,9]]],
   inside:{cols:[[{id:'in',t:'Ingressi di carico',s:'A B C D'}],[{id:'nx',t:'La logica del prossimo stato',s:'conteggio o caricamento'},{id:'ca',t:'Logica di trasporto'}],[{id:'ff',t:'4 flip-flop',k:'acc'}]],
     arrows:[['in','nx'],['nx','ff'],['ff','nx'],['ff','ca']], left:[['A–D','in','in']], right:[['QA–QD','out','ff'],['RCO','out','ca']], bottom:[['CLK, CLR, LOAD','in','ff'],['ENP, ENT','in','nx']]}},
 'ic-74138':{part:'74LS138',desc:'decodificatore da 3 a 8 linee',labels:['A','B','C','~G2A','~G2B','G1','~Y7','GND','~Y6','~Y5','~Y4','~Y3','~Y2','~Y1','~Y0','VCC'],kinds:'iiiiiiopooooooop',
   units:[['Selezionare gli ingressi',[1,2,3]],['Abilita',[6,4,5]],['Uscite',[15,14,13,12,11,10,9,7]]],
   inside:{cols:[[{id:'buf',t:'Buffer di input',s:'A, B, C e i loro inversi'}],[{id:'dec',t:'8 porte NAND',s:'una per uscita',k:'acc'},{id:'en',t:'Abilitare la logica',s:'G1 · G2A̅ · G2B̅'}],[{id:'y',t:'Uscite',s:'attivo a livello basso'}]],
     arrows:[['buf','dec'],['en','dec'],['dec','y']], left:[['A, B, C','in','buf']], right:[['Y0–Y7','out','y']], bottom:[['G1, G2A, G2B','in','en']]}},
 'ic-74245':{part:'74LS245',desc:'Trasmettitore di bus Octal',labels:['DIR','A1','A2','A3','A4','A5','A6','A7','A8','GND','B8','B7','B6','B5','B4','B3','B2','B1','~OE','VCC'],kinds:'ibbbbbbbbpbbbbbbbbip',
   units:[['Un lato',[2,3,4,5,6,7,8,9]],['Lato B',[18,17,16,15,14,13,12,11]],['Controllo',[1,19]]],
   inside:{cols:[[{id:'a',t:'A1–A8'}],[{id:'ab',t:'8 buffer A → B',k:'acc'},{id:'ba',t:'8 buffer B → A',k:'acc'},{id:'ctl',t:'Direzione e abilitare la logica'}],[{id:'b',t:'B1–B8'}]],
     arrows:[['a','ab'],['ab','b'],['b','ba'],['ba','a'],['ctl','ba']], left:[['A1–A8','bi','a']], right:[['B1–B8','bi','b']], bottom:[['DIR, OE','in','ctl']]}},
 'ic-74373':{part:'74LS373',desc:'Tacco di ottale, 3-stato',labels:['~OC','1Q','1D','2D','2Q','3Q','3D','4D','4Q','GND','LE','5Q','5D','6D','6Q','7Q','7D','8D','8Q','VCC'],kinds:'ioiiooiiopioiiooiiop',
   units:[['Ingressi D',[3,4,7,8,13,14,17,18]],['Uscite Q',[2,5,6,9,12,15,16,19]],['Controllo',[1,11]]],
   inside:{cols:[[{id:'d',t:'Ingressi D'}],[{id:'lat',t:'8 lattine D',s:'trasparente mentre LE = 1',k:'acc'},{id:'ctl',t:'Attaccare la serratura'}],[{id:'buf',t:'buffer di uscita a 3 stati'}]],
     arrows:[['d','lat'],['lat','buf'],['ctl','lat']], left:[['1D–8D','in','d']], right:[['1Q–8Q','out','buf']], bottom:[['LE','in','ctl'],['OC (controllo di uscita)','in','buf']]}},
 'ic-74273':{part:'74LS273',desc:'Flip-flop Octal D con chiaro',labels:['~CLR','1Q','1D','2D','2Q','3Q','3D','4D','4Q','GND','CLK','5Q','5D','6D','6Q','7Q','7D','8D','8Q','VCC'],kinds:'ioiiooiiopioiiooiiop',
   units:[['Ingressi D',[3,4,7,8,13,14,17,18]],['Uscite Q',[2,5,6,9,12,15,16,19]],['Clock e azzeramento',[11,1]]],
   inside:{cols:[[{id:'d',t:'Ingressi D'}],[{id:'ff',t:'8 flip-flop D',s:'rising-edge triggered',k:'acc'}],[{id:'q',t:'Uscite Q'}]],
     arrows:[['d','ff'],['ff','q']], left:[['1D–8D','in','d']], right:[['1Q–8Q','out','q']], bottom:[['CLK, CLR','in','ff']]}},
 'ic-74181':{part:'74LS181',desc:'ALU a 4 bit, 32 funzioni',labels:['B0','A0','S3','S2','S1','S0','Cn','M','F0','F1','F2','GND','F3','A=B','P','Cn+4','G','B3','A3','B2','A2','B1','A1','VCC'],kinds:'iiiiiiiiooopoooooiiiiiip',
   units:[['Ingressi',[2,23,21,19]],['Ingressi B',[1,22,20,18]],['Selezionare la funzione',[6,5,4,3,8]],['Riporto in ingresso',[7]],['Uscite F',[9,10,11,13]],['Guarda, A=B',[15,16,17,14]]],
   inside:{cols:[[{id:'in',t:'A0–A3, B0–B3'}],[{id:'fn',t:'Generatore di funzione',s:'16 logica o 16 aritmetica',k:'acc'},{id:'sel',t:'Selezionare il codice',s:'S0–S3, M'}],[{id:'cla',t:'Carry look-ahead'},{id:'out',t:'Uscite'}]],
     arrows:[['in','fn'],['sel','fn'],['fn','cla'],['fn','out'],['cla','out']], left:[['A0–A3, B0–B3','in','in']], right:[['F0–F3, A=B','out','out'],['P, G, Cn+4','out','cla']], bottom:[['S0–S3, M','in','sel'],['Cn','in','cla']]}},
 'ic-74194':{part:'74LS194',desc:'registro di spostamento universale a 4 bit',labels:['~CLR','SR','A','B','C','D','SL','GND','S0','S1','CLK','QD','QC','QB','QA','VCC'],kinds:'iiiiiiipiiioooop',
   units:[['Parallelamente',[3,4,5,6]],['Ingressi seriali',[2,7]],['Modalità',[9,10]],['Uscite',[15,14,13,12]],['Clock e azzeramento',[11,1]]],
   inside:{cols:[[{id:'in',t:'Ingressi',s:'A-D, SR, SL'}],[{id:'mux',t:'4 × 4 a 1 mx',s:'tenere, destra, sinistra, carico',k:'acc'},{id:'mode',t:'Controllo della modalità'}],[{id:'ff',t:'4 flip-flop',k:'acc'}]],
     arrows:[['in','mux'],['mode','mux'],['mux','ff'],['ff','mux']], left:[['A-D, SR, SL','in','in']], right:[['QA–QD','out','ff']], bottom:[['S0, S1','in','mode'],['CLK, CLR','in','ff']]}},
 'ic-74151':{part:'74LS151',desc:'Selettore di dati 8 a 1',labels:['D3','D2','D1','D0','Y','~W','~G','GND','C','B','A','D7','D6','D5','D4','VCC'],kinds:'iiiiooipiiiiiiip',
   units:[['Ingressi dati',[4,3,2,1,15,14,13,12]],['Seleziona',[11,10,9]],['Uscite',[5,6]],['Abilitare',[7]]],
   inside:'mux151'},
 'ic-7805':{part:'7805',desc:'Regolatore di tensione 5 V',labels:['IN','GND','OUT'],kinds:'ipo',power:[],pkg:'TO-220',to220:true,
   units:[['Ingresso',[1]],['Campo di applicazione',[2]],['Uscita',[3]]],
   inside:{cols:[[{id:'ref',t:'Riferimento di tensione',s:'band-gap'}],[{id:'amp',t:'Amplificatore di errore',k:'acc'},{id:'prot',t:'Protection',s:'limite di corrente, spegnimento termico'}],[{id:'pass',t:'Passaggio transistor',k:'acc'}]],
     arrows:[['ref','amp'],['amp','pass'],['prot','pass'],['pass','amp']], left:[['IN (7–25 V)','in','pass']], right:[['Fuori (5 V)','out','pass']], bottom:[['GND','pwr','ref']]}},
 'ic-lm317':{part:'LM317',desc:'Regolatore regolabile',labels:['ADJ','OUT','IN'],kinds:'ioi',power:[],pkg:'TO-220',to220:true,
   units:[['Regolare',[1]],['Uscita',[2]],['Ingresso',[3]]],
   inside:{cols:[[{id:'ref',t:'1.25 V riferimento'}],[{id:'amp',t:'Amplificatore di errore',k:'acc'},{id:'prot',t:'Protection',s:'limite di corrente, spegnimento termico'}],[{id:'pass',t:'Passaggio transistor',k:'acc'}]],
     arrows:[['ref','amp'],['amp','pass'],['prot','pass'],['pass','amp']], left:[['IN','in','pass']], right:[['OUT','out','pass']], bottom:[['ADJ (per resistere al divisore)','in','ref']]}},
 'ic-lm386':{part:'LM386',desc:'Amplificatore audio a bassa tensione',labels:['GAIN','−IN','+IN','GND','VOUT','VS','BYPASS','GAIN'],kinds:'iiipopii',power:[4,6],pkg:'DIP-8',
   units:[['Ingressi',[2,3]],['Uscita',[5]],['Set di Gain',[1,8]],['Bypass',[7]]],
   inside:{cols:[[{id:'in',t:'Fase di ingresso differenziale',k:'acc'}],[{id:'gain',t:'Fase di guadagno',s:'20 × (fino a 200 ×)'}],[{id:'out',t:'Fase di uscita push-pull',k:'acc'}]],
     arrows:[['in','gain'],['gain','out']], left:[['+IN, −IN','in','in']], right:[['VOUT','out','out']], bottom:[['GAIN (1, 8)','in','gain'],['BYPASS','in','in']]}},
 'ic-max232':{part:'MAX232',desc:'RS-232 driver / ricevitore',labels:['C1+','V+','C1−','C2+','C2−','V−','T2OUT','R2IN','R2OUT','T2IN','T1IN','R1OUT','R1IN','T1OUT','GND','VCC'],kinds:'nonnnooioiioiopp',power:[15,16],pkg:'DIP-16',
   units:[['Pompa di carica',[1,2,3,4,5,6]],['Driver 1',[11,14]],['Driver 2',[10,7]],['Ricevitore 1',[13,12]],['Ricevitore 2',[8,9]]],
   inside:{cols:[[{id:'ttl',t:'Lato TTL',s:'0 V / 5 V'}],[{id:'drv',t:'2 driver',s:'TTL → RS-232',k:'acc'},{id:'rcv',t:'2 ricevitori',s:'RS-232 → TTL',k:'acc'},{id:'cp',t:'Pompa di carica',s:'rende +10 V e −10 V'}],[{id:'rs',t:'RS-232 lato',s:'±10 V'}]],
     arrows:[['ttl','drv'],['drv','rs'],['rs','rcv'],['rcv','ttl'],['cp','drv']], left:[['T1IN, T2IN','in','ttl'],['R1OUT, R2OUT','out','ttl']], right:[['T1OUT, T2OUT','out','rs'],['R1IN, R2IN','in','rs']], bottom:[['C1±, C2± capacitors','n','cp']]}},
});

/* ---------------- part pages for the new chips ---------------- */
function chipDef(id, parent, o){
  const c = CHIPS[id];
  def(id, Object.assign({name: 'Chip ' + c.part, parent, level:5, scene:'ic', ic:true, tip:`Chip reale: ${c.desc}`,
    rel:[[parent, 'Dove questo tipo di chip viene utilizzato']]}, o));
}
/* 74-series logic (text generated by icDef) */
icDef('ic-74266','xnor-gate',{inside:'quattro porte XNOR a 2 ingressi con uscite open-collector',does:'Ogni uscita ha bisogno di un resistore pull-up (ad esempio 4.7 kΩ a +5 V) per produrre una logica 1.',contents:'4 × 2-input XNOR (collettore aperto)',
  fact:'Le uscite open-collector possono essere cablate insieme: qualsiasi porta che tira le vincite basse. Questo trucco “wired-AND” era comune prima di bus a 3 stati.'});
N['xnor-gate'].chip = 'ic-74266'; delete N['xnor-gate'].chipNote;
icDef('ic-74161','control-unit',{inside:'un contatore binario sincronizzato a 4 bit che può anche essere caricato con qualsiasi valore',does:'Su ogni fronte di clock conta fino quando ENP e ENT sono alti, o carichi A-D quando LOAD è basso. RCO va alto a 15 in modo che i contatori possono essere incatenati.',contents:'Contatore a 4 bit con carico parallelo',
  fact:'Le CPU del pannello spesso usano un 74LS161 come contatore del programma: conta attraverso le istruzioni e carica un nuovo indirizzo per i salti.'});
icDef('ic-74138','decoder',{inside:'un decoder di linea 3-to-8 con tre ingressi di abilitazione',does:'Metta un numero a 3 bit su A, B e C. Con G1 alto e G2A, G2B basso, esattamente un output (Y0–Y7) va basso.',contents:'decodificatore 3-to-8',
  fact:'I computer utilizzano 74LS138 come decodificatori di indirizzi: i bit dell\'indirizzo superiore scelgono quale memoria o chip I/O è acceso.'});
icDef('ic-74245','bus-interface',{inside:'otto buffer bidirezionali dell\'bus',does:'DIR sceglie la direzione, A a B o B a A. Tirando OE alta si disconnette entrambi i lati.',contents:'8 × buffer bidirezionale',
  fact:'8086 e 8088 sistemi comunemente utilizzati 74LS245 chip per tamponare il bus di dati tra il processore e il resto della macchina.'});
icDef('ic-74373','bus-interface',{inside:'otto latches D trasparenti con uscite a 3 stati',does:'Mentre LE è alta le uscite seguono gli ingressi; quando LE va a basso tengono il valore. In sistemi 8086 il pin ALE guida LE per catturare l\'indirizzo dai pin AD condivisi.',contents:'8 × Tacco D, 3-stato',
  fact:'Sono necessari tre latches 74LS373 per contenere l\'indirizzo a 20 bit completo di un 8086.'});
icDef('ic-74273','registers',{inside:'otto flip-flop D con clock e azzeramento condivisi',does:'Su ogni fronte di clock in aumento tutte le otto uscite Q copiano i loro ingressi D. CLR bassa li resetta tutti a 0.',contents:'8 × D flip-flop',
  fact:'One 74LS273 è un registro a 8 bit completo: lo stesso lavoro di una fila di otto infradito separati.'});
icDef('ic-74181','alu',{inside:'aLU a 4 bit completo',does:'I quattro pin di selezione (S0–S3) e il pin di modalità M scelgono una delle 16 funzioni logiche o delle 16 funzioni aritmetiche. P e G si possono collegare a un 74182 per anticipare il riporto nelle ALU più larghe.',contents:'ALU a 4 bit, 32 funzioni',
  fact:'Il 74181 è stato utilizzato nell\'Xerox Alto, il computer del 1973 che ha pionierizzato il desktop grafico a punta del mouse.', o:{ex:[['74LS181','Schottky TTL a bassa potenza'],['74F181','Più veloce “FAST” versione TTL'],['74182','Generatore di trasporto a testa d\'aspetto composto']]}});
icDef('ic-74194','shifter',{inside:'un registro di spostamento universale bidirezionale a 4 bit',does:'S0 e S1 scelgono la modalità: mantenimento, scorrimento a destra o a sinistra oppure caricamento parallelo. I bit vengono aggiornati a ogni fronte di clock.',contents:'Registro dei turni a 4 bit',
  fact:'Un chip può tenere, spostare a sinistra, spostare a destra o caricare: una piccola versione del cambio ALU.'});
icDef('ic-74151','multiplexer',{inside:'un selettore di dati da 8 a 1',does:'A, B e C scelgono quale di D0–D7 appare su Y; W dà il valore opposto. G deve essere basso per abilitarlo.',contents:'Multisala da 8 a 1',
  fact:'Con i pin selezionati come ingressi e D0–D7 cablati a 0 o 1, un 74LS151 può agire come qualsiasi funzione logica a 3 ingressi.'});

/* processors */
chipDef('ic-8086','i8086',{short:'Il chip 40 pin che ha lanciato la famiglia x86 nel 1978.',
 what:'L\'8086 è un microprocessore a 16 bit con circa 29.000 transistor. All\'interno, due parti funzionano allo stesso tempo: l\'unità di interfaccia bus effettua le istruzioni in una coda di 6 byte, e l\'unità di esecuzione li gestisce.',
 does:'Per salvare i pin, le linee di indirizzi inferiori di 16 condividono i pin con le 16 linee di dati (AD0–AD15).ALE dice lancette esterne, come il 74LS373, quando questi pin portano un indirizzo. Con 20 linee di indirizzo può raggiungere 1 MB di memoria.',
 why:'I processori x86 successivi, compresi gli attuali Core e Ryzen, possono ancora eseguire le istruzioni dell’8086. Da qui deriva il nome «x86».',
 ex:[['Intel 8086','versioni 5, 8 e 10 MHz'],['Intel 8088','Stessi interni, bus a 8 bit'],['NEC V30','Versione più veloce compatibile con pin'],['Disponibilità','A lungo termine; venduto come eccedenza per progetti retrò']],
 specs:[['Data bus','16 bit'],['Indirizzo bus','20 bit (1 MB)'],['Trasmettitori','circa 29.000'],['Clock','5-10 MHz'],['Pacchetto','DIP-40'],['Modalità','minimo (single CPU) o massimo (con coprocessore)']],
 fact:'Pin 33 (MN/MX) commuta la personalità del chip. In modalità massima, i pin 24–31 cambiano il loro lavoro in modo che l\'8086 possa lavorare con un coprocessore di matematica 8087 e un chip del controller dell\'bus.'});
chipDef('ic-8088','i8086',{short:'L\'8086 sibling con un data bus a 8 bit, utilizzato nel PC IBM originale.',
 what:'L\'8088 ha gli stessi registri e le stesse istruzioni dell\'8086, ma un bus dati esterno a 8 bit e una coda di istruzioni a 4 byte invece di 6 byte.',
 does:'Ogni valore a 16 bit ha bisogno di due viaggi in bus, quindi è più lento, ma potrebbe utilizzare chip di memoria e supporto a 8 bit più economici.',
 why:'IBM ha scelto l\'8088 per il suo Personal Computer del 1981, motivo per cui il mondo del PC è cresciuto su x86.',
 ex:[['IBM PC (5150)','8088 a 4,77 MHz'],['IBM PC/XT','Anche 8088'],['NEC V20','Versione più veloce compatibile con pin']],
 specs:[['Data bus','8 bit (outside), 16 bit registri all\'interno'],['Indirizzo bus','20 bit (1 MB)'],['La coda d\'istruzione','4 byte'],['Pacchetto','DIP-40']],
 fact:'Il primo PC IBM ha funzionato a 4.77 MHz: un cristallo 14.318 MHz, diviso da 3 per il processore e da 4 per il segnale TV a colori (3.58 MHz).'});
chipDef('ic-z80','cpu',{short:'Un processore a 8 bit del 1976 che ha alimentato innumerevoli computer e calcolatrici casalinghe.',
 what:'La Z80 gestisce tutte le istruzioni di Intel 8080 più molti altri. Il suo bus di indirizzo (A0–A15) e il databus (D0–D7) hanno i propri pin, quindi non è necessario alcun fermo esterno.',
 does:'Può indirizzare 64 KB di memoria e 256 porte I/O, e ha un secondo insieme di registri in grado di scambiare istantaneamente quando si tratta di interruzioni.',
 why:'Il suo pinout semplice e completo lo ha reso un favorito per hobby, insegnare e computer incorporati per decenni.',
 ex:[['ZX Spectrum','Computer di casa Sinclair (1982)'],['CPC Amstrad, MSX','Home computer'],['TI-83 / TI-84','Calcolatrici di grafico'],['Disponibilità','Zilog annunciò nel 2024 che il standalone Z84C00 sarebbe stato interrotto']],
 specs:[['Data bus','8 bit'],['Indirizzo bus','16 bit (64 KB)'],['Clock','2.5–20 MHz (versione CMOS)'],['Pacchetto','DIP-40, anche PLCC-44']],
 fact:'Lo Z80 ha un contatore di aggiornamento integrato (il registro R e il pin RFSH), quindi i primi computer potrebbero utilizzare RAM dinamica a buon mercato senza circuiti di aggiornamento extra.'});
chipDef('ic-6502','cpu',{short:'Il processore a 8 bit a basso costo all\'interno della Apple II, il Commodore 64 e il NES.',
 what:'Il 6502 ha pochissimi registri: un accumulatore A, indice registra X e Y, uno stack pointer S, un registro di stato P e il contatore del programma.',
 does:'Usa un bus di indirizzo a 16 bit (64 KB) e un data bus a 8 bit. Molte istruzioni funzionano sui primi 256 byte di memoria, la “pagina zero”, che agisce come registri extra.',
 why:'Ha lanciato a $25 nel 1975, molto più economico di rivali come il Motorola 6800, e ha aiutato a iniziare il boom home-computer.',
 ex:[['Apple II, BBC Micro','Home computer'],['Commodore 64','Utilizza la variante 6510'],['Nintendo NES','Utilizza la variante Ricoh 2A03'],['WDC W65C02S','Versione CMOS moderna, ancora in produzione']],
 specs:[['Data bus','8 bit'],['Indirizzo bus','16 bit (64 KB)'],['Trasmettitori','circa 3.500'],['Pacchetto','DIP-40']],
 fact:'Tre dei suoi 40 pin non sono collegati a nulla (pin 5, 35 e 36).'});

/* memory and firmware */
chipDef('ic-6116','sram',{short:'Un classico chip RAM statico da 2 KB (2,048 × 8 bit).',
 what:'Il 6116 memorizza 16.384 bit, organizzati in 2.048 byte, in celle SRAM. Conserva i dati finché riceve alimentazione, senza bisogno di refresh.',
 does:'Mettere un indirizzo a 11 bit su A0–A10 e tirare CS basso per selezionare il chip. Quindi tirare OE basso per leggere, o WE basso per scrivere, il byte su D0–D7.',
 why:'Un indirizzo in, un byte out: è l\'esempio della cartella di testo di come la memoria si collega agli bus di un processore.',
 ex:[['6116','2K × 8 SRAM (ora obsoleto)'],['62256','32K × 8, ancora realizzato'],['Cache della CPU','La stessa idea SRAM sul processore muore']],
 specs:[['Organizzazione','2,048 × 8 bit'],['Tempo di accesso','circa 100–200 ns'],['Pacchetto','DIP-24']],
 fact:'Ha 11 pin di indirizzo per selezionare 2.048 posizioni e 8 pin dati, perché ogni posizione contiene un byte.'});
chipDef('ic-62256','sram',{short:'A 32 KB RAM statica (32.768 × 8), ancora utilizzata nei computer per hobby.',
 what:'Il 62256 è un membro più grande della stessa famiglia, con 15 pin di indirizzo (A0–A14) che scelgono uno dei 32.768 byte.',
 does:'Funziona come il 6116: selezionare con CS, leggere con OE, scrivere con le versioni WE. CMOS utilizzare così poco potere quando inattivo che una piccola batteria può mantenere i loro dati per anni.',
 why:'È il solito chip RAM in cartoncino e computer retrò single-board.',
 ex:[['Alleanza AS6C62256','In produzione attuale'],['RAM a batteria','Cartucce di gioco vecchie conservate salva in questo modo'],['6502 e progetti Z80','Memoria principale tipica']],
 specs:[['Organizzazione','32,768 × 8 bit'],['Tempo di accesso','circa 55–70 ns'],['Pacchetto','DIP-28, anche SOP-28']],
 fact:'I suoi pin seguono lo standard JEDEC, quindi si allineano con ROM da 28 pin come il 27C256, e molte tavole accettano sia chip.'});
chipDef('ic-4164','dram',{short:'Un classico chip RAM dinamico a 64 Kbit che mostra come funzionano gli indirizzi DRAM.',
 what:'Il 4164 memorizza 65.536 bit, uno per indirizzo. Per risparmiare pin, l’indirizzo a 16 bit viene inviato in due parti sugli stessi otto pin (A0–A7): prima la riga e poi la colonna.',
 does:'L\'indirizzo di riga viene catturato quando RAS (lo strobo di indirizzo di freccia) va basso, e l\'indirizzo della colonna quando CAS va basso. I dati entrano in D e escono su Q. Ogni riga deve essere rinfrescata ogni pochi millisecondi.',
 why:'La memoria DDR moderna funziona ancora in questo modo, con i comandi di riga (attivazione) e colonna (lettura o scrittura).',
 ex:[['4164','Usato in molti computer dei primi anni Ottanta'],['41256','Versione a 256 Kbit'],['DDR5','Utilizza ancora la riga e l\'indirizzo della colonna']],
 specs:[['Organizzazione','65,536 × 1 bit'],['Rifiuti','ogni fila ogni pochi millisecondi'],['Pacchetto','DIP-16']],
 fact:'I primi computer hanno bisogno di otto chip 4164 fianco a fianco per memorizzare 64 KB: un chip per ogni bit di ogni byte.'});
chipDef('ic-27c256','bios',{short:'Una ROM programmabile cancellabile da 32 KB, la classica casa del codice BIOS.',
 what:'Un EPROM memorizza i bit come carica intrappolata su porte galleggianti. Versioni con una finestra di quarzo sono cancellate da luce ultravioletta brillante attraverso di esso per circa 20 minuti.',
 does:'La lettura funziona come RAM: un indirizzo su A0–A14, CE e OE basso, e il byte appare su O0–O7. La programmazione utilizza una tensione più alta su VPP.',
 why:'Il firmware del PC ha vissuto su chip come questo per anni. Oggi si trova sul flash SPI, ma l\'idea di un chip non volatile che tiene il codice di avvio è la stessa.',
 ex:[['27C256','32K × 8 EPROM'],['27C512','Versione 64K × 8'],['AT28C256','Cugina elettricamente cancellabile (EEPROM)']],
 specs:[['Organizzazione','32,768 × 8 bit'],['Tensione di programmazione','circa 12.5–13 V su VPP'],['Pacchetto','DIP-28']],
 fact:'Gli EPROM finestrati di solito sono stati coperti con un adesivo, perché la luce del sole può lentamente cancellarli.'});
chipDef('ic-w25q128','bios',{short:'Il chip flash a 8 pin che tiene il firmware su molte schede madri moderne.',
 what:'Il W25Q128 memorizza 128 Mbit (16 MB) di memoria flash e parla su SPI: un bus seriale con un orologio, una selezione di chip e linee di dati.',
 does:'Il chipset invia un comando di lettura e un indirizzo a 24 bit un bit alla volta su DI, e i flussi di dati di nuovo su DO. In modalità quad, quattro pin trasportano i dati contemporaneamente.',
 why:'Il flash seriale ha bisogno solo di alcuni pin, motivo per cui ha sostituito ampie ROM parallele come il 27C256.',
 ex:[['Winbond W25Q128','BIOS comune / flash UEFI'],['Serie Macronix MX25L','Simili flash SPI'],['BIOS Flashback','Alcune schede riprogrammano questo chip da una chiavetta USB']],
 specs:[['Capacità','128 Mbit (16 MB)'],['Interfaccia','SPI, doppia e quad SPI'],['Pacchetto','SOIC-8, anche WSON-8']],
 fact:'Flash può cambiare solo i bit da 1 a 0 quando si scrive, trasformandoli in 1 ha bisogno di un intero blocco, almeno 4 KB, da cancellare subito.'});
chipDef('ic-24c02','spd',{short:'Una piccola EEPROM I²C da 2 kbit, dello stesso tipo di quelle che conservano i dati SPD nei moduli di memoria.',
 what:'Il 24C02 conserva 256 byte anche senza alimentazione. Comunica via I²C, un bus a due fili con un segnale di clock (SCL) e una linea dati condivisa (SDA).',
 does:'pin A0–A2 impostate che fino a otto chip sulle risposte dell\'bus. Tenere alto WP protegge il contenuto da essere cambiato.',
 why:'Il bus I²C permette a più chip di condividere due fili. Per esempio, il firmware può leggere le caratteristiche di ciascun modulo di memoria.',
 ex:[['AT24C02','Microchip (ex Atmel)'],['DDR4 SPD','Utilizza un EEPROM di tipo EE1004 da 512 byte'],['DDR5 SPD hub','Aggiunge un sensore di temperatura']],
 specs:[['Capacità','2 Kbit (256 × 8)'],['Bus','I²C, 100 o 400 kHz'],['Pacchetto','DIP-8, SOIC-8']],
 fact:'Philips inventò I²C nel 1982 per collegare i chip all’interno dei televisori.'});

/* timing, power, audio, serial */
chipDef('ic-555','clock',{short:'Uno dei chip più popolari mai fatto, spesso usato come un orologio lento per i computer di breadboard.',
 what:'Il 555 contiene due comparatori, un flip-flop, un transistor di scarico e tre resistenze che impostano i livelli di riferimento ad un terzo e due terzi della tensione di alimentazione.',
 does:'Con due resistenze e un condensatore diventa un oscillatore che produce un orologio a onda quadrata costante.',
 why:'Un orologio lento e visibile ti permette di fare una CPU fatta in casa e guardare ogni cambiamento di segnale.',
 ex:[['NE555','Versione bipolare originale'],['TLC555','Versione CMOS a bassa potenza'],['556','Due 555 timer in un chip']],
 specs:[['Fornitura','4.5–16 V (NE555)'],['Frequenza','sotto 1 Hz a circa 100 kHz'],['Pacchetto','DIP-8, SOIC-8']],
 fact:'Progettato da Hans Camenzind nel 1971, il 555 è spesso considerato il circuito integrato più venduto di tutti i tempi.'});
chipDef('ic-7805','voltage-regulation',{short:'Un regolatore a tre pin che trasforma una tensione DC superiore in una costante 5 V.',
 what:'Il 7805 è un regolatore di tensione lineare in un pacchetto TO-220, con una scheda metallica che si blocca a un dissipatore.',
 does:'Nutrire circa 7–25 V in IN, collegare GND, e una costante 5 V esce da OUT, fino a circa 1 A. La tensione extra viene trasformata in calore.',
 why:'È il modo classico per alimentare la logica 5 V su una breadboard. I PC utilizzano regolatori di commutazione molto più efficienti (il VRM) invece.',
 ex:[['7805','Fisso 5 V'],['7812','Fisso 12 V'],['LM1117-3.3','Regolatore a bassa goccia 3.3 V']],
 specs:[['Uscita','5 V, fino a circa 1–1,5 A'],['Ingresso','circa 7–25 V'],['Pacchetto','TO-220']],
 fact:'La caduta da 12 V a 5 V a 1 A trasforma 7 W in calore. Ecco perché ha bisogno di un dissipatore, e perché i computer utilizzano regolatori di commutazione.'});
chipDef('ic-lm317','voltage-regulation',{short:'Un regolatore regolabile: due resistenze impostano qualsiasi uscita da 1.25 V a circa 37 V.',
 what:'L\'LM317 mantiene sempre 1,25 V tra i suoi pin OUT e ADJ.',
 does:'Con un divisore di resistenza (R1 da OUT a ADJ, R2 da ADJ a terra) l\'uscita è di circa 1.25 V × (1 + R2 ÷ R1).',
 why:'Un chip copre quasi tutte le tensioni di cui hai bisogno, il che lo rende popolare in alimentatori da banco.',
 ex:[['LM317','Regolatore positivo regolabile'],['LM337','Regolatore negativo regolabile'],['Rifornimenti del banco','Spesso costruito intorno a uno']],
 specs:[['Uscita','1.25–37 V, fino a 1,5 A'],['Riferimento','1.25 V'],['Pacchetto','TO-220']],
 fact:'Il suo pin (ADJ, OUT, IN) differisce dal 7805 (IN, GND, OUT). Swapping uno per l\'altro senza controllare è un errore classico.'});
chipDef('ic-lm386','speakers',{short:'Un piccolo amplificatore audio che può guidare un piccolo altoparlante direttamente.',
 what:'LM386 è un amplificatore audio a bassa tensione con un guadagno incorporato di 20.',
 does:'Un condensatore tra i pin 1 e 8 solleva il guadagno fino a 200. L\'uscita guida un altoparlante di 8 Ω con poche centinaia di milliwatt.',
 why:'Mostra l\'ultimo passo del suono del computer: dopo che il DAC fa un segnale analogico, un amplificatore lo rende abbastanza forte da spostare un altoparlante.',
 ex:[['LM386','Amplificatore audio a bassa tensione'],['PAM8403','Piccolo amplificatore stereo di classe D'],['Altoparlanti potenti','Contiene i propri chip di amplificatore']],
 specs:[['Fornitura','4–12 V'],['Gain','Da 20 a 200'],['Uscita','circa 0.3–1 W'],['Pacchetto','DIP-8, SOIC-8']],
 fact:'Il LM386 è stato utilizzato per decenni in radio di hobby, mini amplificatori di chitarra e giocattoli di conversazione.'});
chipDef('ic-max232','io',{short:'Converte la logica 5 V ai livelli di ±10 V di una porta seriale RS-232 e posteriore.',
 what:'Il MAX232 ha una pompa di carica che fa circa +10 V e −10 V da un singolo alimentatore 5 V, più due driver di linea e due ricevitori.',
 does:'Quattro condensatori su C1± e C2± consentono il funzionamento della pompa di carica. I segnali logici su T1IN e T2IN lasciano come livelli RS-232 su T1OUT e T2OUT, e RS-232 segnali su R1IN e R2IN arrivano come livelli logici su R1OUT e R2OUT.',
 why:'Porte seriali collegate modem, topi e terminali per decenni, e RS-232 è ancora comune in attrezzature industriali.',
 ex:[['MAX232','Maxim / Texas Instruments'],['MAX3232','3.3 V versione'],['Chip USB-to-serial','FTDI FT232 o CH340 su PC moderni']],
 specs:[['Fornitura','5 V'],['Canali','2 driver, 2 ricevitori'],['Pacchetto','DIP-16, SOIC-16']],
 fact:'RS-232 utilizza una tensione negativa per la logica 1 e una tensione positiva per la logica 0, l\'opposto di quello che ci si potrebbe aspettare.'});
