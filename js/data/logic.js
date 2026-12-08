/* Modifica i testi qui, poi esegui node build/build.mjs. */

def('and-gate',{name:'Porta AND',parent:'logic-unit',level:4,scene:'gate',gate:'AND',chip:'ic-7408',tip:'1 solo se entrambi gli ingressi sono 1',
 short:'Restituisce 1 solo quando tutti gli ingressi valgono 1.', expr:'Y = A · B',
 what:'Il simbolo ha un lato piatto verso gli ingressi e un lato arrotondato verso l’uscita. In tecnologia CMOS, una NAND seguita da un invertitore realizza una AND con 6 transistor.',
 does:'L’uscita vale 1 solo se A e B valgono entrambi 1. È come una lampadina collegata a due interruttori in serie: si accende solo quando entrambi sono chiusi.',
 why:'Le porte AND servono quando più condizioni devono verificarsi insieme. Si usano per calcolare il riporto nei sommatori e per applicare maschere di bit nell’ALU.',
 ex:[['Sommatori','Calcolano il riporto'],['Maschere di bit','Mantengono solo i bit selezionati'],['Segnali di abilitazione','Lasciano passare i dati quando il circuito è abilitato'],['Interblocco di sicurezza','La macchina funziona se la porta è chiusa e il pulsante è premuto']],
 specs:[['Espressione','Y = A · B'],['Transistor CMOS','6'],['Chip reale','74LS08 (quattro porte AND a due ingressi)']],
 fact:'Nel 1886 il logico Charles Peirce suggerì che circuiti elettrici a interruttori potessero eseguire operazioni logiche.',
 rel:[['nand-gate','Equivale a una AND seguita da una NOT'],['adder','Usa porte AND per calcolare il riporto']]});

def('or-gate',{name:'Porta OR',parent:'logic-unit',level:4,scene:'gate',gate:'OR',chip:'ic-7432',tip:'1 se almeno un ingresso è 1',
 short:'Restituisce 1 se almeno un ingresso vale 1.', expr:'Y = A + B',
 what:'Il simbolo ha una curva verso gli ingressi e una punta verso l’uscita. In tecnologia CMOS, una NOR seguita da un invertitore realizza una OR con 6 transistor.',
 does:'L’uscita vale 0 solo se entrambi gli ingressi valgono 0. È come una lampadina con due interruttori in parallelo: basta chiuderne uno per accenderla.',
 why:'Una porta OR combina condizioni alternative. Per esempio, può interrompere la CPU quando il timer o la tastiera richiedono attenzione. In un sommatore completo combina i due contributi al riporto.',
 ex:[['Sommatore completo','Combina i percorsi del riporto'],['Richieste di interrupt','Una qualsiasi sorgente può inviare la richiesta'],['Impostazione dei bit','x OR 0x80 imposta il bit più significativo di un byte']],
 specs:[['Espressione','Y = A + B'],['Transistor CMOS','6'],['Chip reale','74LS32 (quattro porte OR a due ingressi)']],
 fact:'In algebra booleana il simbolo + indica OR e vale 1 + 1 = 1. Nella somma binaria, la stessa scrittura dà 10.',
 rel:[['nor-gate','Equivale a una OR seguita da una NOT'],['xor-gate','Restituisce 0 anche quando entrambi gli ingressi valgono 1']]});

def('not-gate',{name:'Porta NOT',parent:'logic-unit',level:4,scene:'gate',gate:'NOT',chip:'ic-7404',tip:'Invertitore: scambia 0 e 1',
 short:'Inverte il valore dell’unico ingresso: 0 diventa 1 e 1 diventa 0.', expr:`Y = ${OL('A')}`,
 what:'La porta NOT, detta anche invertitore, ha un ingresso e un’uscita. Il simbolo è un triangolo con un piccolo cerchio che indica l’inversione. In CMOS bastano 2 transistor.',
 does:'L’uscita è il complemento dell’ingresso.',
 why:'Gli invertitori trasformano una NAND in una AND, generano segnali di selezione complementari e, collegati in un anello, formano oscillatori.',
 ex:[['Oscillatore ad anello','Un numero dispari di invertitori collegati in anello'],['Selezione nel multiplexer','Genera il complemento del segnale di selezione'],['Sottrazione','Inverte i bit di B']],
 specs:[['Espressione',`Y = ${OL('A')}`],['Ingressi','1'],['Transistor CMOS','2 (un PMOS e un NMOS)'],['Chip reale','74LS04 (sei invertitori)']],
 fact:'Un anello con un numero dispari di invertitori oscilla perché il circuito non può stabilizzarsi. I produttori usano questi oscillatori per misurare la velocità dei transistor.',
 rel:[['nand-gate','Una AND seguita da una NOT'],['sram','Due invertitori incrociati memorizzano un bit']]});

def('nand-gate',{name:'Porta NAND',parent:'logic-unit',level:4,scene:'gate',gate:'NAND',chip:'ic-7400',tip:'0 solo se entrambi gli ingressi sono 1',
 short:'Restituisce 0 solo se tutti gli ingressi valgono 1. Equivale a una AND seguita da una NOT.', expr:`Y = ${OL('A · B')}`,
 what:'Il simbolo è quello della AND con un cerchio sull’uscita, a indicare l’inversione. In CMOS bastano 4 transistor.',
 does:'L’uscita vale 1 se almeno un ingresso vale 0.',
 why:'La NAND è una porta universale: si può realizzare qualsiasi circuito logico, persino una CPU, usando solo porte NAND. La memoria flash NAND prende il nome dal modo in cui sono collegate le sue celle.',
 ex:[['Porta universale','Realizza NOT, AND e OR usando solo NAND'],['Memoria flash NAND','Usata in SSD e chiavette USB'],['Latch SR','Due NAND incrociate memorizzano un bit']],
 specs:[['Espressione',`Y = ${OL('A · B')}`],['Transistor CMOS','4'],['Chip reale','74LS00 (quattro porte NAND a due ingressi)']],
 fact:'Nel corso «From NAND to Tetris» gli studenti costruiscono un computer funzionante a partire da porte NAND.',
 rel:[['and-gate','Ha l’uscita complementare'],['d-flip-flop','Si può realizzare con porte NAND'],['ssd','Usa memoria flash NAND']]});

def('nor-gate',{name:'Porta NOR',parent:'logic-unit',level:4,scene:'gate',gate:'NOR',chip:'ic-7402',tip:'1 solo se entrambi gli ingressi sono 0',
 short:'Restituisce 1 solo se tutti gli ingressi valgono 0. Equivale a una OR seguita da una NOT.', expr:`Y = ${OL('A + B')}`,
 what:'Il simbolo è quello della OR con un cerchio sull’uscita. Come la NAND, è una porta universale e in CMOS bastano 4 transistor.',
 does:'L’uscita vale 1 solo quando entrambi gli ingressi valgono 0.',
 why:'Con la NOR si può costruire qualsiasi altra porta. Due porte NOR incrociate formano un latch SR, un circuito in grado di memorizzare un bit.',
 ex:[['Latch SR','Un elemento di memoria di base'],['Computer di guida Apollo','Logica costruita con porte NOR'],['Rilevamento dello zero','L’uscita vale 1 solo se tutti i bit valgono 0']],
 specs:[['Espressione',`Y = ${OL('A + B')}`],['Transistor CMOS','4'],['Chip reale','74LS02 (quattro porte NOR a due ingressi)']],
 fact:'Il computer di guida Apollo usava circa 2.800 circuiti integrati, ciascuno con due porte NOR a tre ingressi.',
 rel:[['or-gate','Ha l’uscita complementare'],['d-flip-flop','Si può realizzare con porte NOR']]});

def('xor-gate',{name:'Porta XOR',parent:'logic-unit',level:4,scene:'gate',gate:'XOR',chip:'ic-7486',tip:'1 se gli ingressi sono diversi',
 short:'Restituisce 1 se i due ingressi sono diversi.', expr:'Y = A ⊕ B',
 what:'XOR significa OR esclusivo. Il simbolo riprende quello della OR con una curva in più sul lato degli ingressi. Una XOR in tecnologia CMOS usa tipicamente da 8 a 12 transistor.',
 does:'L’uscita vale 1 se uno solo dei due ingressi vale 1. Se gli ingressi sono uguali, vale 0.',
 why:'La XOR calcola il bit di somma nell’addizione binaria. Si usa anche nei controlli di parità, nel rilevamento degli errori e nella crittografia.',
 ex:[['Bit di somma','Somma = A ⊕ B ⊕ Cin'],['Parità e RAID','Rileva o ricostruisce i dati persi'],['Crittografia','Applica XOR ai dati e al flusso di chiave'],['Invertitore controllato','Inverte B durante la sottrazione']],
 specs:[['Espressione','Y = A ⊕ B'],['Transistor CMOS','circa 8–12'],['Chip reale','74LS86 (quattro porte XOR a due ingressi)']],
 fact:'Applicare due volte XOR con la stessa chiave restituisce il dato iniziale: (A XOR K) XOR K = A.',
 rel:[['adder','Calcola il bit di somma'],['subtractor','Inverte B quando serve'],['xnor-gate','Ha l’uscita complementare']]});

def('xnor-gate',{name:'Porta XNOR',parent:'logic-unit',level:4,scene:'gate',gate:'XNOR',tip:'1 se gli ingressi sono uguali',
 short:'Restituisce 1 se i due ingressi sono uguali.', expr:`Y = ${OL('A ⊕ B')}`,
 what:'La XNOR è il complemento della XOR. Il simbolo è quello di una XOR con un cerchio sull’uscita.',
 does:'L’uscita vale 1 se A e B valgono entrambi 0 o entrambi 1.',
 why:'I comparatori combinano più uscite XNOR per verificare se due numeri sono uguali.',
 ex:[['Confronto di uguaglianza','Verifica se A è uguale a B'],['Verifica dei tag della cache','Confronta gli indirizzi memorizzati e quelli richiesti'],['Reti neurali binarie','XNOR sostituisce la moltiplicazione']],
 specs:[['Espressione',`Y = ${OL('A ⊕ B')}`],['Transistor CMOS','circa 8–12'],['Chip reale','74LS266 (uscite a collettore aperto)']],
 fact:'Per confrontare due numeri a 8 bit, si collegano 8 porte XNOR a una AND a 8 ingressi.',
 chipNote:'Il 74LS266 contiene quattro porte XNOR a due ingressi. Ogni uscita a collettore aperto richiede una resistenza di pull-up per ottenere un livello logico 1. Il chip è meno comune degli altri e la piedinatura è omessa qui.',
 rel:[['xor-gate','Ha l’uscita complementare'],['comparator','Usa porte XNOR per verificare l’uguaglianza'],['cache','Usa la logica XNOR per confrontare i tag']]});

def('d-flip-flop',{name:'Flip-flop D',parent:'registers',level:4,tip:'Memoria a 1 bit che acquisisce il dato sul fronte di clock',
 short:'Una cella di memoria a 1 bit che acquisisce il dato sul fronte di salita del clock.',
 what:'Un flip-flop D può essere realizzato con circa sei porte logiche NAND o NOR. I collegamenti in retroazione consentono di conservare un valore.',
 does:'Quando il clock passa da 0 a 1, Q copia il valore di D. Fino al fronte successivo, Q mantiene quel valore anche se D cambia.',
 why:'I flip-flop conservano lo stato del computer tra un ciclo di clock e l’altro. Registri, contatori e pipeline ne usano gruppi interi.',
 ex:[['Registri della CPU','Un flip-flop per bit'],['Contatori','Usano più flip-flop collegati'],['74LS74','Chip con due flip-flop D']],
 specs:[['Ingressi','D e clock, con eventuali ingressi di preset e azzeramento'],['Uscite',`Q e ${OL('Q')}`],['Attivazione','Fronte di salita del clock'],['Porte','Circa 6 NAND nello schema classico']],
 fact:'La retroazione permette al circuito di conservare lo stato finché un segnale non lo modifica.',
 rel:[['registers','Raggruppano più flip-flop'],['clock','Determina quando acquisire il valore'],['nand-gate','È una delle porte usate per realizzarlo']]});

