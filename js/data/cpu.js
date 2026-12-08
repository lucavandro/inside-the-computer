/* ==========================================================
   data/cpu.js
   Level 3: what is inside the CPU core.
   Edit the text here, then run: node build/build.mjs
   ========================================================== */
/* ---------------- Level 3: inside the CPU ---------------- */
def('control-unit',{name:'Unità di controllo',parent:'cpu',level:3,scene:'control',tip:'Dirige il ciclo di esecuzione del codice fetch',
 try:'Segui la lettura, la decodifica e l’esecuzione di ogni istruzione. Osserva come il flag zero determina se l’unità di controllo esegue il salto.',
 short:'La parte della CPU che dirige tutto il resto, passo dopo passo.',
 what:'L\'unità di controllo è un grande blocco di logica che legge ogni istruzione decodificata e genera segnali di controllo che dicono al resto del nucleo cosa fare e quando.',
 does:'Per un\'istruzione come ADD R1, R2 dice ai registri di inviare i loro valori all\'ALA, dice all\'ALU di aggiungere, e dice il risultato dove andare.',
 why:'Senza l\'unità di controllo, l\'ALU e i registri sarebbero un\'orchestra senza direttore d\'orchestra. La logica di controllo moderna prevede anche rami e riordina le istruzioni per mantenere ogni unità occupata.',
 ex:[['Previsione del ramo','Indovinate in che modo un se-stato andrà'],['Microfono','Alcune complesse istruzioni x86 funzionano come piccoli programmi interni'],['Intel 4004 (1971)','Una CPU precoce con l\'intera unità di controllo su un chip']],
 specs:[['Ciclo','fetch → decode → eseguire → scrivere indietro'],['In volo','centinaia di istruzioni in core moderni'],['Uscite','attivare, selezionare e scrivere segnali']],
 fact:'I core moderni indovinano l\'esito dei rami prima che sia conosciuto, e sono ben oltre il 90% del tempo. Un\'ipotesi sbagliata significa gettare il lavoro via e ricominciare.',
 rel:[['decoder','Decodifica ogni istruzione per esso'],['alu','Esegue i calcoli che ordina'],['registers','Tenere i valori su cui funziona'],['clock','Passi avanti su ogni zecca']]});

def('decoder',{name:'Decodificatore delle istruzioni',parent:'cpu',level:3,tip:'Trasforma i bit di istruzioni in azioni',
 short:'Traduci i codici di istruzioni binari in segnali su cui la CPU può agire.',
 what:'Ogni istruzione arriva come un modello di bit. Il decoder riconosce il modello e funziona l\'operazione (opcode) e che registra o valori che utilizza (gli operandi). Ad esempio, il x86-64 bytes 48 01 D8 significa "aggiungi RBX a RAX".',
 does:'Si divide ogni istruzione nelle sue parti e li passa all\'unità di controllo. Molte CPU x86 prima traducono istruzioni complesse in microoperazioni interne più semplici.',
 why:'Il decoder è dove il software incontra l\'hardware: definisce quale set di istruzioni (x86, ARM o RISC-V) un chip può essere eseguito.',
 ex:[['x86-64','I PC Intel e AMD; le istruzioni sono lunghe 1-15 byte'],['ARM64','Apple M-serie e telefoni; istruzioni fisse a 4 byte'],['RISC-V','Standard aperto utilizzato in microcontrollori e ricerca']],
 specs:[['Larghezza di decodifica','circa 4–8 istruzioni per ciclo'],['Uscita','opcode, numeri di registro, valori costanti'],['Costruito da','circuiti decoder realizzati con porte logiche']],
 fact:'Un semplice decoder da 2 a 4 è solo quattro porte AND e due porte NOT: trasforma un codice a 2 bit in una delle quattro linee di controllo.',
 rel:[['control-unit','La mano l\'istruzione decodificata'],['registers','Seleziona quali registri vengono utilizzati']]});

def('alu',{name:'ALU',parent:'cpu',level:3,scene:'alu',tip:'Unità logica aritmetica: fa i calcoli',
 try:'L’ALU a 4 bit riceve A e B. Le unità calcolano in parallelo e il multiplexer manda in uscita il risultato dell’operazione selezionata.',
 try8086:' <b>8086 ALU</b>: 8-bit o 16-bit A e B, e schede a sinistra con tutte le 59 operazioni che l\'8086 esegue sui suoi operandi, tra cui moltiplicare, dividere, regolare decimale, istruzioni di flag e tutte le 16 condizioni di salto. È inoltre possibile impostare i flag in corso, vedere quali flag cambiano, e vedere quanti cicli orologio il vero chip ha bisogno. La modalità 8086 nasconde questo pannello per dare al diagramma la larghezza piena; premere <b>Mostra dettagli</b> per vedere questo stesso ALU al lavoro all\'interno dell\'intero chip, con i suoi registri, unità di interfaccia bus e coda di istruzioni, aprire il <b>Intel 8086</b> pagina.',
 short:'L\'unità logica aritmetica: la calcolatrice all\'interno di ogni nucleo della CPU.',
 what:'L\'ALU è un circuito che esegue operazioni aritmetiche (add, sottratto) e logiche (AND, OR, XOR, NOT) su numeri binari.',
 does:'Ci vogliono due numeri (operandi) dai registri più un codice di funzionamento dall\'unità di controllo, calcola il risultato, di solito all\'interno di un ciclo di orologio, e imposta i flag come zero o trasportare.',
 why:'Quasi tutte le istruzioni, dall\'aggiunta di prezzi al confronto delle password per spostare un personaggio di gioco, alla fine diventa semplici operazioni ALU.',
 ex:[['74181 (1970)','Un classico ALU a 4 bit su un singolo chip'],['Unità di esecuzione Integer','Diversi per core nelle CPU desktop attuali'],['Calcolo della tasca','Il suo chip contiene anche un piccolo ALU']],
 specs:[['Larghezza','64 bit nelle CPU PC moderne'],['Operazioni','Somma, sottrazione, AND, OR, XOR, NOT, scorrimento e confronto'],['Modalità 8086','Parole da 16 bit e 59 operazioni nel simulatore'],['Velocità','la maggior parte delle operazioni richiedono 1 ciclo di clock'],['Uscite','risultato + flag (zero, portare, negativo, overflow)']],
 fact:'I computer sottraggono aggiungendo: per calcolare A − B, l\'ALU invertisce i bit di B, aggiunge 1, e aggiunge il risultato a A. Questo è chiamato complemento di due.',
 rel:[['registers','Fornire i suoi input e memorizzare i suoi risultati'],['control-unit','Scegli l\'operazione'],['cache','Mantiene i suoi dati vicini'],['i8086','Prova ogni 8086 istruzioni aritmetiche e logiche']]});

def('registers',{name:'Registri',parent:'cpu',level:3,scene:'registers',tip:'Piatti di archiviazione piccoli e ultra-veloci',
 try:'Imposta i quattro ingressi D e osserva le uscite al fronte di clock. I quattro flip-flop copiano gli ingressi nello stesso istante e mantengono il valore fino al fronte successivo, anche se gli ingressi cambiano.',
 short:'Piccole slot di archiviazione ultra-veloci proprio accanto all\'ALU.',
 what:'I registri sono la memoria più piccola e più veloce del computer. Ciascuno detiene un valore, per esempio un numero a 64 bit, ed è costruito da infradito: uno per bit.',
 does:'Le istruzioni funzionano sui registri: i valori di carico dalla memoria ai registri, calcolano con loro nell\'ALU e memorizzano i risultati. I registri speciali tracciano le istruzioni successive (contro di programma) e i flag ALU.',
 why:'Un registro può essere letto all\'interno di un singolo ciclo di clock, più veloce di quanto anche la cache L1. Mantenere i valori nei registri è un grande motivo codice viene eseguito velocemente.',
 ex:[['x86-64','16 registri a 64 bit generali (RAX, RBX ...)'],['ARM64','31 registri a 64 bit generali'],['Contatore del programma','Tiene l\'indirizzo della prossima istruzione'],['flag registro','Zero, trasportare, firmare e overflow bit']],
 specs:[['Dimensione','di solito 64 bit ciascuno'],['Tempo di accesso','circa un ciclo di orologio'],['Costruito da','infradito (uno per bit)']],
 fact:'I core moderni tengono centinaia di registri fisici nascosti e li rinominano sul mosca, così diverse istruzioni possono usare “RAX” allo stesso tempo senza scontri.',
 rel:[['alu','Nutrisce esso operandi'],['cache','Il prossimo, più grande livello di memoria'],['clock','Carica nuovi valori su ogni zecca']]});

def('cache',{scene:'cache',name:'Cache',parent:'cpu',level:3,tip:'On-chip SRAM che detiene i dati recentemente utilizzati',
 short:'Piccolo, memoria molto veloce sul chip CPU che mantiene copie di dati recentemente utilizzati.',
 what:'Cache è SRAM integrato nel processore, organizzato in livelli: una piccola, molto veloce cache L1 in ogni core, una L2, più grande e una grande L3 condivisa dai core.',
 does:'Quando la CPU ha bisogno di dati, controlla L1, poi L2, poi L3, e solo allora va a RAM. Poiché i programmi riutilizzano i dati vicini, la maggior parte delle richieste si trovano nella cache (un “hit”).',
 why:'L\'arresto da RAM richiede circa 70–100 ns, centinaia di cicli di clock. Un colpo L1 richiede circa 1 ns. Senza cache, la CPU passerebbe la maggior parte del suo tempo in attesa.',
 ex:[['AMD 3D V-Cache','Extra L3 impilato sul chip (Ryzen X3D)'],['Intel Smart Cache','L3 shared across cores'],['Serie M Apple','Grande cache L2 condivisa e di sistema']],
 specs:[['L1','32–64 KB per core, circa 1 ns'],['L2','0.5–3 MB per core, circa 3–5 ns'],['L3','8–100+ MB condivisi, circa 10–20 ns'],['Costruito da','SRAM, 6 transistor per bit']],
 fact:'Il Ryzen 7 7800X3D impila un extra 64 MB di cache in cima alla sua CPU morire, dandogli 96 MB di L3 e una grande spinta in molti giochi.',
 rel:[['sram','La cache del tipo di memoria è costruita da'],['ram','Dove i dati vengono da una miss'],['registers','Il livello più veloce sopra di esso']]});

def('clock',{name:'Clock',parent:'cpu',level:3,tip:'Il segnale di temporizzazione che mantiene tutto in passo',
 short:'Il battito cardiaco della CPU: un segnale preciso che mantiene ogni parte in fase.',
 what:'L\'orologio è un segnale che passa tra 0 e 1 miliardo di volte al secondo. Un cristallo di quarzo sulla scheda madre fornisce un riferimento costante, e un ciclo di chiusura a fase (PLL) all\'interno della CPU lo moltiplica.',
 does:'Ogni zecca permette alle infradito di catturare nuovi valori, così ogni parte si muove avanti insieme. Ad esempio, un orologio base da 100 MHz moltiplicato per 50 dà 5.0 GHz.',
 why:'Gli orologi più veloci significano più passi al secondo, ma anche più calore. Le CPU cambiano la loro velocità di clock molte volte al secondo per bilanciare la velocità e la potenza.',
 ex:[['Orologio di base (BCLK)','100 MHz di riferimento su PC'],['Boost orologio','fino a 5.7 GHz su un Ryzen 9 9950X'],['Cristallo di quarzo','La stessa idea di un orologio da polso']],
 specs:[['Velocità tipica','3–6 GHz'],['Un ciclo a 5 GHz','0.2 ns'],['Controllo','ridimensionamento della frequenza dinamica']],
 fact:'Il cristallo di un orologio da polso vibra 32.768 volte al secondo, cioè 2¹⁵. Una cascata di 15 flip-flop divide la frequenza fino a ottenere un impulso al secondo.',
 rel:[['d-flip-flop','Cattura i dati su ogni zecca'],['control-unit','Passi attraverso le istruzioni nel tempo con esso']]});

def('bus-interface',{name:'Interfaccia del bus',parent:'cpu',level:3,tip:'Collega il nucleo alla memoria e al sistema',
 short:'La porta del nucleo della CPU per cache, memoria e il resto del sistema.',
 what:'L\'interfaccia bus collega il core alle parti condivise del chip e al mondo esterno. I chip moderni utilizzano reti on-chip (ring bus, mesh o tessuti) oltre ai controller di memoria e ai link PCIe.',
 does:'Porta indirizzi e dati tra il core, la cache L3 condivisa, il controller di memoria (a RAM) e le corsie PCIe (a GPU e SSD), e mantiene copie di dati coerenti tra core.',
 why:'Un nucleo veloce è inutile se non può ottenere i dati. La larghezza e la velocità di queste connessioni sono una grande parte delle prestazioni del mondo reale.',
 ex:[['AMD Infinity Fabric','Links chiplets in Ryzen e EPYC'],['Intel ring bus / mesh','Collega i core e le fette di cache'],['Controller di memoria integrato','Nella CPU (AMD dal 2003, Intel dal 2008)']],
 specs:[['Canali di memoria','2 in desktop tipici'],['Le corsie PCIe','circa 20–28 da una CPU desktop'],['Indirizzo','Indirizzi virtuali a 48 o 57 bit (x86-64)']],
 fact:'I primi PC hanno collegato la CPU a tutto attraverso un “front-side bus” condiviso. Oggi il controller di memoria e molte lane PCIe sono costruite nella CPU stessa.',
 rel:[['ram','Raggiungibile attraverso il controller di memoria'],['cache','L3 condiviso si trova sulla stessa rete'],['pcie','Lane alla GPU e SSD']]});

