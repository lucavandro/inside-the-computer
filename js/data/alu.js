/* ==========================================================
   data/alu.js
   Everything inside the ALU. The ALU drawing (js/scenes/alu.js) is a
   working 4-bit model; each block below is clickable in it.
   Edit the text here, then run: node build/build.mjs
   ========================================================== */

/* ---------------- Arithmetic unit ---------------- */
def('arithmetic-unit',{name:'Unità aritmetica',parent:'alu',level:3,tip:'Aggiungere, sottrarre e moltiplicare',
 short:'La metà dell\'LU che fa matematica: l\'aggiunta, la sottrazione, il confronto e (in un\'unità separata) la moltiplicazione.',
 what:'L\'unità aritmetica è costruita intorno a una scala binaria. Una fila di porte XOR di fronte a esso può invertire l\'operando B, quindi la stessa scala anche sottrae. La logica carry-lookahead rende la scala veloce, e una moltiplicatore separato e più grande maniglie moltiplicatore moltiplicatore moltiplicatore moltiplicatore moltiplicazione.',
 does:'Aggiunge i due operandi bit by bit, passando trasporta tra posizioni bit, e segnala se il risultato è stato zero, negativo o troppo grande (overflow) attraverso la logica della flag.',
 why:'Loops, i prezzi e la fisica sono tutti scesi in aritmetica interi, e l\'indirizzo di quasi ogni accesso alla memoria è calcolato anche qui.',
 ex:[['ADD, SUB, INC, CMP','Istruzioni aritmetiche di tutti i giorni'],['Calcolo dell\'indirizzo','base + offset per array'],['74LS283','Un chip di adder a 4 bit utilizzato nelle CPUs di hobby']],
 specs:[['Circuito di base','adders completi, uno per bit'],['Metodo di trasporto','porta-lookahead in CPU reali'],['Latenza','di solito 1 ciclo per aggiungere e sottrarre']],
 fact:'Confrontare due numeri è davvero una sottotrazione il cui risultato è stato scartato. Solo i flag sono tenute, e le istruzioni successive li controllano.',
 rel:[['logic-unit','L\'altra metà principale dell\'ALU'],['flag-logic','Trasforma il suo trasporto e il risultato in flag']]});

def('adder',{name:'Sommatore completo',parent:'arithmetic-unit',level:4,scene:'adder',tip:'Somma tre bit: A, B e il riporto in ingresso',
 short:'Somma tre bit e produce un bit di somma e un bit di riporto.',
 what:'Un sommatore completo somma i bit A e B e il riporto proveniente dalla posizione precedente. È composto da due porte XOR, due AND e una OR.',
 does:'La somma è A ⊕ B ⊕ C<sub>in</sub>. Il riporto in uscita vale 1 se almeno due dei tre ingressi valgono 1. Collegando 64 sommatori completi in cascata si possono sommare due numeri a 64 bit.',
 why:'Il sommatore completo è un elemento di base dell’aritmetica binaria. Per esempio, un moltiplicatore usa più sommatori per combinare i prodotti parziali.',
 try:'Confronta le combinazioni di A, B e C<sub>in</sub> nella tabella. Segui i segnali nello schema: la somma attraversa due porte, il riporto può attraversarne tre.',
 ex:[['Sommatore con propagazione del riporto','Collega i sommatori completi in cascata'],['Sommatore con anticipazione del riporto','Calcola in anticipo i riporti tramite logica aggiuntiva'],['74LS283','Chip con quattro sommatori completi e riporto veloce']],
 specs:[['Ingressi','A, B, riporto in ingresso'],['Uscite','somma, riporto in uscita'],['Porte','2 XOR, 2 AND, 1 OR'],['Ritardi di porta','2 per la somma, fino a 3 per il riporto'],['Transistor CMOS','circa 28 in un circuito standard']],
 fact:'In binario, 1 + 1 = 10. Il bit di somma è 0 e il riporto 1 passa alla colonna successiva, come nell’addizione decimale.',
 rel:[['xor-gate','Calcola il bit di somma'],['and-gate','Contribuisce al calcolo del riporto'],['carry-lookahead','Riduce il ritardo dei riporti']]});

def('subtractor',{name:'Sottrattore',parent:'arithmetic-unit',level:4,tip:'A − B con la scala e le porte XOR',
 short:'Sottrae un numero binario da un altro riuscendo la scala, con una fila di porte XOR che possono invertire B.',
 what:'Le CPU raramente hanno un sottotrattore separato. Invece, ogni bit di B passa attraverso un porta XOR controllato da un segnale SUB. Quando SUB = 1 gli XOR invertiscono B, e il port-in della scala è impostato a 1.',
 does:'Questo calcola A + (NOT B) + 1, che equivale a A − B nel complemento di due. Ad esempio, 6 − 2 in 4 bit: 0110 + 1101 + 1 = 0100, che è 4 (il porto finale è ignorato).',
 why:'Condivisione di un circuito per entrambe le operazioni salva spazio e potenza, e lo stesso trucco gestisce automaticamente i numeri negativi.',
 ex:[['SUB e CMP','x86 e ARM sottrarre e confrontare le istruzioni'],['Adder-subtractor','Un classico circuito di laboratorio digitale-logico'],['74LS283 + 74LS86','Costruisce un adder-sottotractor a 4 bit da chip reali']],
 specs:[['Metodo','complemento di due'],['Controllo','un segnale SUB guida gli XOR e il trasporto'],['Gamma firmata a 4 bit','−8 a +7']],
 fact:'In due complementi, 1111 significa −1. Aggiungi 1 e si rotola fino a 0000, proprio come un contachilometri dell\'auto.',
 rel:[['adder','Fa il lavoro reale'],['xor-gate','Invertisce B quando si sottrae'],['flag-logic','Rapporti prestiti e overflow']]});

def('carry-lookahead',{name:'Anticipazione del riporto',parent:'arithmetic-unit',level:4,tip:'Funziona tutti trasporta in una sola volta per l\'aggiunta veloce',
 short:'Logica extra che funziona tutti i portafogli in una sola volta, così le aggiunte ampie non devono aspettare.',
 what:'In una semplice scaletta increspata, ogni bit aspetta il trasporto dal bit prima di esso, quindi un componente aggiuntivo a 64 bit aspetterebbe attraverso 64 passaggi. La logica carry-lookahead calcola un segnale “generato” (A AND B) e un segnale “propagato” (A XOR B) per ogni bit, e li utilizza per prevedere ogni passaggio direttamente.',
 does:'Il riporto verso il bit successivo vale G + P·C: lo stadio genera un riporto oppure propaga quello in ingresso. Sviluppando l’espressione si può calcolare ogni riporto direttamente dagli ingressi. Combinando gruppi di 4 bit in un albero, il ritardo cresce con il log₂ della larghezza.',
 why:'Questo è ciò che consente una finitura a 64 bit di aggiunta all\'interno di un unico ciclo di orologio che dura solo poche centinaia di picosecondi.',
 ex:[['74LS182','Testa di trasporto chip generatore, utilizzato con il 74181 ALU'],['Kogge–Stone adder','Un design a prefisso parallelo molto veloce'],['Carry-select adder','Computa sia i risultati possibili e ne sceglie uno']],
 specs:[['Generazione','G = A · B'],['Propagate','P = A ⊕ B'],['Ritardo','cresce in funzione del log₂ della larghezza']],
 fact:'Una scala a 64 bit increspata passerebbe il suo trasporto attraverso 64 stadi uno dopo l\'altro; un albero di aspetto taglia che a circa 6 livelli di logica.',
 rel:[['adder','Il circuito accelera'],['and-gate','Rende i segnali generati'],['xor-gate','Rende i segnali di propagazione']]});

def('multiplier',{name:'Moltiplicatore',parent:'arithmetic-unit',level:4,tip:'Moltiplicazione hardware per scorrimento e somma',
 short:'Moltiplica due numeri aggiungendo copie spostate, molti di loro allo stesso tempo.',
 what:'La moltiplicazione binaria è shift-and-add: per ogni 1 bit in B, aggiungere una copia di A spostata a quella posizione. I moltiplicatori hardware fanno tutti questi prodotti parziali contemporaneamente con le porte AND, poi li aggiungono in un albero di adders.',
 does:'Per esempio, 0110 × 0011 = 0110 + 01100 = 10010 (6 × 3 = 18). I grandi moltiplicatori usano trucchi come la codifica Booth e gli alberi di Wallace per ridurre il numero di aggiunte.',
 why:'La moltiplicazione è essenziale per la grafica, l\'audio, l\'intelligenza artificiale e i calcoli degli indirizzi. Nelle CPU moderne è di solito un\'unità di esecuzione separata accanto ai semplici ALU, perché è più grande e più lento.',
 ex:[['x86 IMUL','circa 3 cicli sui nuclei moderni'],['Albero di Wallace','Aggiunge prodotti parziali in parallelo'],['GPU tensor core','Enormi array di moltiplicatori per AI']],
 specs:[['Prodotti particolari','uno per bit di B'],['Costruito da','E porte + adders'],['Latenza','circa 3-4 cicli per interi a 64 bit']],
 fact:'I primi microprocessori come i 6502 e Z80 non avevano alcuna istruzione moltiplicata, i programmi si moltiplicavano con cicli di turni e aggiunge.',
 rel:[['adder','Molti di loro dentro'],['shifter','Lo spostamento è la metà del turno e dell\'add']]});

/* ---------------- Logic unit ---------------- */
def('logic-unit',{name:'Unità logica',parent:'alu',level:3,scene:'logic',tip:'In senso stretto E, O, XOR e NON',
 short:'La metà dell\'ALU che funziona su bit direttamente, utilizzando porte logiche.',
 what:'L\'unità logica applica un porta logica ad ogni coppia di bit nei due operandi allo stesso tempo. Un 64-bit E è semplicemente 64 E porte che lavorano fianco a fianco.',
 does:'Esegue operazioni bitwise come AND, OR, XOR e NOT. I programmi utilizzano questi per mascherare bit, impostare flag, combinare autorizzazioni, o rapidamente capovolgere o valori chiari.',
 why:'Le operazioni logiche bit a bit sono veloci e si usano nella grafica, nella crittografia, nella compressione e nel software di rete.',
 ex:[['E mascheramento','x E 0x0F mantiene il basso 4 bit'],['XOR nella crittografia','I dati sono combinati con un flusso chiave'],['NOT','Flips ogni bit']],
 specs:[['Operazioni','E, O, XOR, NON e i loro inversi'],['Larghezza','64 bit contemporaneamente in una CPU a 64 bit'],['Latenza','1 ciclo di clock']],
 fact:'I compilatori spesso scrivono XOR EAX, EAX invece di caricare zero, perché questa istruzione è più breve.',
 rel:[['arithmetic-unit','L\'altra metà principale dell\'ALU'],['multiplexer','Scegli tra i risultati']]});

/* ---------------- Shifter ---------------- */
def('shifter',{name:'Unità di scorrimento',parent:'alu',level:4,scene:'shifter',tip:'Sposta i bit a sinistra o a destra',
 short:'Sposta tutti i bit di un numero a sinistra o a destra per uno o più posti in un unico passaggio.',
 what:'Spostare a sinistra da un posto raddoppia un numero non firmato; spostarlo a destra. Un cambio barile può passare di qualsiasi quantità contemporaneamente, utilizzando strati di multiplexers.',
 does:'Ogni strato passa i bit direttamente attraverso o li sposta da 1, 2, 4, 8... posti. Un cambio barile a 8 bit ha bisogno di 3 strati (1 + 2 + 4 copertine ogni spostamento da 0 a 7), e un 64-bit uno ha bisogno di 6.',
 why:'I turni danno una rapida moltiplicazione e divisione per potenze di due, e sono utilizzati per l\'imballaggio e lo sballo di bit, crittografia, grafica e compressione.',
 try:'Scegli una direzione e somma gli spostamenti degli stadi attivi. Gli stadi spostano di 1, 2 e 4 posizioni: usati insieme permettono uno spostamento da 0 a 7 posizioni.',
 ex:[['SHL / SHR','x86 istruzioni di spostamento'],['LSL / LSR / ASR','ARM turni; ARM può spostare un operando gratuitamente in molte istruzioni'],['ROL / ROR','Ruota i bit avvolgenti invece di lasciarli cadere']],
 specs:[['Operazioni','spostare a sinistra, spostare a destra, ruotare'],['Costruito da','strati di 2 a 1 multiplexers'],['Livelli','log₂ della larghezza: 6 per 64 bit'],['Latenza','1 ciclo']],
 fact:'Spostare a sinistra di 3 posti moltiplica per 8, quindi i compilatori spesso trasformano "x * 8" in un turno, che è più economico di una vera moltiplicazione.',
 rel:[['multiplexer','Ogni strato è una fila di muxes'],['multiplier','Utilizza le copie spostate di A']]});

/* ---------------- Comparator ---------------- */
def('comparator',{name:'Comparatore',parent:'alu',level:4,scene:'comparator',tip:'A è uguale, maggiore o inferiore a B?',
 short:'Indica se un numero è uguale, maggiore o meno di un altro.',
 what:'Un comparatore di magnitudo esamina due numeri binari bit per bit, a partire dal bit più significativo. XNOR gates controlla quali bit sono uguali; AND and OR gates trovare il primo posto dove differiscono.',
 does:'Emette tre segnali: A = B, A > B e A < B. Esattamente uno di loro è 1 alla volta.',
 why:'Confronti guidano ogni se-stato, loop e sorta. Le CPU generali di solito si confrontano sottraendo e leggendo i flag, ma i comparatori dedicati appaiono in cache, unità di ramo e controller semplici.',
 try:'Confronta A e B da sinistra, a partire dal bit più significativo. Il primo bit diverso stabilisce quale dei due numeri è maggiore. Se tutti i bit coincidono, i numeri sono uguali.',
 ex:[['74LS85','Chip comparatore di magnitudo a 4 bit'],['Controllare il tag Cache','Comparatori di qualità su ogni lookup'],['Regolatore termostato','La temperatura è sopra il punto impostato?']],
 specs:[['Ingressi','A3–A0 e B3–B0'],['Uscite','A>B, A=B, A<B'],['Controllo di qualità','4 porte XNOR + 1 e porta'],['Numeri di Wider','chip possono essere incatenati (cascaded)']],
 fact:'Comparare i numeri binari funziona come confrontare le parole in un dizionario: la prima posizione differente da sinistra decide la risposta, e tutto dopo che è ignorato.',
 rel:[['xnor-gate','Controlla ogni coppia di bit per l\'uguaglianza'],['flag-logic','Il modo abituale della CPU per confrontare']]});

/* ---------------- Result multiplexer ---------------- */
def('multiplexer',{name:'Multiplexer',parent:'alu',level:4,scene:'mux',tip:'Picks quale risultato dell\'unità lascia l\'ALU',
 short:'Un interruttore digitale: sceglie uno dei diversi input e lo passa all\'output.',
 what:'Un multiplexer (mux) ha ingressi dati, ingressi di selezione e un’uscita. Di solito si rappresenta con un trapezio. I bit di selezione scelgono l’ingresso da collegare all’uscita. Un mux 2 a 1 si costruisce con due porte AND, una OR e una NOT. Il mux 4 a 1 del diagramma usa tre mux 2 a 1 disposti ad albero: due selezionano un ingresso con il bit a, il terzo sceglie uno dei due risultati con il bit b.',
 does:'Nella ALU, ogni unità calcola la sua risposta allo stesso tempo. Il mux del risultato passa solo quello richiesto dall\'operazione, in base a linee selezionate dal decoder dell\'operazione.',
 why:'Muxes lascia che un insieme di fili porti molti valori possibili. Essi appaiono ovunque l\'hardware deve fare una scelta.',
 ex:[['Selezionare il risultato ALU','Scelga aggiungere, E, spostare ... da opcode'],['74LS157','Chip multiplo Quad da 2 a 1'],['74LS151','Chip multiplo da 8 a 1']],
 specs:[['2 a 1','1 linea di selezione, 2 ingressi di dati'],['Da 4 a 1','2 linee selezionate, 4 ingressi di dati, costruiti qui da tre mux 2 a 1'],['Espressione',`Y = D<sub>S1S0</sub>`]],
 fact:'Un mux 4-to-1 i cui ingressi sono cablati a 0 fissi e 1s agisce come un piccolo tavolo di ricerca che può copiare qualsiasi porta a 2 ingressi. FPGA sono costruiti su questa idea.',
 rel:[['alu-control','Guida le sue linee selezionate'],['and-gate','Due di loro dentro'],['not-gate','Rende la linea di selezione invertita'],['alu86-mux','La versione più ampia di 8086 ALU']]});

def('alu86-mux',{name:'Multiplexer del risultato dell’8086',parent:'alu',level:4,scene:'mux8',tip:'Picks che delle 8 unità di 8086 ALU guida il risultato a 16 bit',
 short:'Un multiplexer da 8 a 1: la versione di 8086 ALU, che raccoglie uno degli otto risultati dell\'unità a 16 bit.',
 what:'L’ALU dell’8086 comprende otto unità: sommatore, unità logica, unità di scorrimento, moltiplicazione e divisione, correzione decimale, trasferimento dati, verifica delle condizioni di salto e logica dei flag. Tutte lavorano in parallelo a ogni istruzione. Questo mux riprende lo schema del mux 4 a 1, con uno stadio in più di mux 2 a 1 per raggiungere 8 ingressi. Ogni percorso è largo 16 bit, perché l’8086 lavora su parole a 16 bit.',
 does:'Tre bit selezionati, impostati dal decoder dell\'operazione dal opcode, scelgono 1 delle 8 unità. Solo la risposta a 16 bit dell\'unità raggiunge il registro dei risultati; gli altri sette sono stati calcolati per niente.',
 why:'Un ALU reale fa molti tipi di lavoro diversi, ma può solo scrivere un risultato indietro ogni ciclo. Ampliamento della stessa idea mux a 8 ingressi e 16 bit è ciò che permette un registro di uscita servire tutti loro.',
 ex:[['8086 ALU risultato selezionare','Scelga la scala, l\'unità logica, il cambio... da opcode'],['74LS151','Chip multiplo da 8 a 1'],['74LS257','Quad 2-to-1 multiplexer, uscita tri-stato']],
 specs:[['8 a 1','3 linee selezionate, 8 ingressi di dati'],['Larghezza','16 bit per input, corrispondenti alla dimensione della parola di 8086'],['Espressione','Y = D<sub>S2S1S0</sub>']],
 fact:'Ampliare un mux da 1 bit a 16 significa semplicemente eseguire 16 di loro fianco a fianco, condividendo le stesse linee di selezione — la logica selezionata stessa non ottiene più grande.',
 rel:[['multiplexer','La versione più semplice 4-to-1, 1-bit'],['alu-control','Guida le sue linee selezionate'],['ic-74151','Un vero chip multiplo da 8 a 1']]});

/* ---------------- Operation decoder ---------------- */
def('alu-control',{name:'Decodificatore delle operazioni',parent:'alu',level:4,tip:'Trasforma l\'opcode in segnali di controllo ALU',
 short:'Trasforma il codice di funzionamento dell\'istruzione nei segnali di controllo che impostano l\'ALU.',
 what:'Un piccolo decoder prende il codice di funzionamento dall\'unità di controllo e guida una manciata di linee di controllo.',
 does:'Per SUB imposta “invertire B” e “carry-in = 1” e seleziona il risultato aritmetico. Per E seleziona l’unità logica e le porte. Per SHL seleziona il cambio e imposta la direzione.',
 why:'Questo è il motivo per cui un pezzo di hardware può eseguire molte istruzioni: la stessa scala, porte e shifter sono riutilizzati, e solo i segnali di controllo cambiano.',
 ex:[['74181','5 pin di controllo (S0–S3, M) scegliere tra 32 funzioni'],['RISC-V funct3 / funct7','I bit nell\'istruzione selezionano l\'operazione ALU'],['CPU microcodificato','Le parole di controllo guidano direttamente l\'ALU']],
 specs:[['Ingresso','bit opcode dall\'unità di controllo'],['Uscite','risultato selezionare, invertire B, port-in, gate select, direzione di spostamento'],['Costruito da','un decoder di E e NON porte']],
 fact:'Nel 1970 il chip 74181 poteva eseguire 32 operazioni su numeri a 4 bit, selezionate con soli cinque pin di controllo. Era l’unità aritmetica di molti minicomputer degli anni Settanta.',
 rel:[['control-unit','Lo manda l\'opcode'],['multiplexer','Riceve i suoi segnali selezionati'],['decoder','Il decoder di istruzioni a livello CPU']]});

/* ---------------- Flag logic ---------------- */
def('flag-logic',{name:'Logica dei flag',parent:'alu',level:4,tip:'flag zero, portanti, negative e overflow',
 short:'Circuiti che descrivono ogni risultato con bit di stato: zero, trasportare, negativo e troppo pieno.',
 what:'Un ampio porta NOR verifica se ogni bit di risultato è 0 (Z), il bit superiore dà il segno (N), il trasporto finale della scala dà C, e un XOR degli ultimi due porta rileva traboccamento firmato (V).',
 does:'Ogni operazione aggiorna queste flag, che vengono memorizzate nel registro delle flag.',
 why:'Le flag sono come un se-stato diventa hardware: il ALU confronta, i flag registrano il risultato, e l\'unità di controllo sceglie le istruzioni successive.',
 ex:[['x86 RFLAGS','ZF, CF, SF (segno) e OF (trabocco)'],['ARM NZCV','Negativo, Zero, Carry, oVerflow'],['Registrazione di stato 6502','N, V, Z, C e altro ancora nel classico chip 1975']],
 specs:[['Z','1 quando ogni bit di risultato è 0'],['N','copia della parte superiore (segno) bit'],['C','eseguire il bit superiore'],['V','traboccamento firmato: portare nella parte superiore del bit']],
 fact:'Dopo una sottotrazione, ARM imposta C = 1 quando non c\'era alcun prestito, mentre x86 imposta la sua flag di trasporto quando c\'era un prestito. Stesso hardware, convenzioni opposte. Il modello in questo diagramma mostra il trasporto crudo della scala, come ARM fa.',
 rel:[['alu-registers','Le flag sono memorizzate accanto al risultato'],['control-unit','Li legge per i rami'],['comparator','Un\'alternativa dedicata ai confronti']]});

/* ---------------- Operand & result registers ---------------- */
def('alu-registers',{name:'Registri degli operandi',parent:'alu',level:4,tip:'Tenere gli ingressi A e B e il risultato',
 short:'Tenere i due ingressi (A e B) e il risultato di ogni operazione.',
 what:'All’ingresso dell’ALU siedono le latches per l’operando A e l’operando B, riempite dal file di registro. L’output va a un punto di risultato e viene poi riscritto.',
 does:'Tengono i valori costanti per l\'intero ciclo di clock mentre l\'ALU funziona, quindi catturare il nuovo risultato sul fronte di clock.',
 why:'Senza queste latches, gli input che cambiano il mid-calculation si increspano attraverso il circuito e producono spazzatura.',
 ex:[['Registrare le porte dei file','Leggi 2 valori e scrivi 1 per operazione'],['Rete di bypass','Feeds un risultato dritto nella prossima operazione'],['Pipeline lattine','Separare ogni fase della pipeline della CPU']],
 specs:[['Larghezza','64 bit in CPU moderne (4 bit in questo modello)'],['Costruito da','flip-flop D'],['Timing','aggiornato su ogni fronte di clock']],
 fact:'Le CPU moderne spesso non aspettano che un risultato sia scritto indietro: una rete di bypass (in avanti) lo invia direttamente agli input delle istruzioni successive, risparmiando tempo.',
 rel:[['registers','Il file principale del registro'],['d-flip-flop','Ogni bit è un flip-flop'],['flag-logic','Le flag siedono accanto al risultato']]});
