/* ==========================================================
   data/memory-deep.js
   Going deeper inside the memory parts: a DRAM chip, a memory cell, SRAM, the SPD chip,
   the CPU's caches and NAND flash. Each part here is drawn by a scene of the same
   name in scenes/memory-deep.js (the scene names are set on the parts in
   data/hardware.js, data/cpu.js). Edit the text here, then run: node build/build.mjs
   ========================================================== */
function deep(parent, id, level, name, tip, short, what, does, why, ex, specs, fact, rel){
  def(id, {name:name, parent:parent, level:level, levelLabel:'Componenti interni', tip:tip, short:short, what:what, does:does, why:why, ex:ex, specs:specs, fact:fact, rel:rel});
}

/* ---------------- Inside a DRAM chip ---------------- */
deep('dram','dram-banks',4,'Banchi di memoria','Grandi array di celle, ognuna in grado di lavorare da sola',
 'Un chip DRAM è diviso in banche: array separati di celle di memoria che possono essere lavorate allo stesso tempo.',
 'Ogni banca è una grande griglia di celle (milioni di loro su un intero chip) con il proprio decoder di fila e la sua fila di amplificatori di senso. Un chip DDR4 ha 16 banche in 4 gruppi bancari; un chip DDR5 ha 32 banche in 8 gruppi bancari.',
 'Mentre una banca è impegnata ad aprire una fila, il controller di memoria può già essere la lettura da un\'altra banca. Spreading richieste su molte banche nasconde i passi lenti e mantiene i pin di dati occupati.',
 'L\'apertura di una riga richiede decine di nanosecondi, molto più lungo che spostare i dati una volta che una riga è aperta. Le banche sono come un chip offre miliardi di trasferimenti un secondo comunque.',
 [['Micron MT40A famiglia','DDR4 chip SDRAM con 16 banche'],['Micron MT60B famiglia','DDR5 chip SDRAM con 32 banche'],['JEDEC DDR4 (JESD79-4)','Lo standard che definisce il layout della banca'],['JEDEC DDR5 (JESD79-5)','Lo standard che definisce il layout della banca']],
 [['DDR4','16 banche in 4 gruppi bancari'],['DDR5','32 banche in 8 gruppi bancari'],['Celle per chip','billions']],
 'Due letture a diversi gruppi bancari possono seguirsi più velocemente di due volte allo stesso gruppo: i circuiti condivisi del chip hanno bisogno di un breve tempo di recupero.',
 [['dram-row-decoder','Scegli la fila in una banca'],['dram-sense-amps','Leggi la riga che si apre'],['memory-cells','Che una banca è fatta']]);

deep('dram','dram-row-decoder',4,'Decodificatore di riga','Trasforma un indirizzo di riga in una riga di parola attiva',
 'Il circuito che apre esattamente una fila di una banca alzando una riga di parola.',
 'Prende l\'indirizzo di riga inviato dal controller di memoria (circa 16 bit, quindi decine di migliaia di righe) e guida una riga di parola alta. I driver di linea di parole sollevano la tensione sopra la fornitura del chip in modo che ogni transistor di accesso nella riga si apre completamente.',
 'Quando il controller invia un comando ACTIVATE, il decoder di riga seleziona una riga, e tutte le celle di quella riga (8,192 o più) si connettono alle loro linee di bit allo stesso momento.',
 'Un DRAM può solo leggere un\'intera riga alla volta, quindi il decoder di riga è il primo passo di ogni accesso. La sua velocità fa parte del ritardo chiamato tRCD.',
 [['Driver Wordline','Aumenta la tensione della linea di parole sopra la fornitura'],['Linee di parole gerarchiche','Le linee di parole locali brevi si dividono da quelle globali lunghe'],['Linea di parole bizzarra','Linea di parole sepolta nel silicio, utilizzata nel moderno DRAM'],['DDR5 chip','Indirizzo di riga di circa 16 bit']],
 [['Righe per banca','tens of thousands'],['Tensione della linea di parole','sopra la fornitura (VPP)'],['Speed','pochi nanosecondi di decodifica']],
 'La tensione di linea di parole potenziata è chiamata VPP. Il DRAM più vecchio lo ha fatto all\'interno del chip con una pompa di carica; i moduli DDR4 e DDR5 lo forniscono separatamente (2,5 V per DDR4, 1,8 V per DDR5).',
 [['dram-banks','L\'array su cui funziona il decoder'],['cell-wordline','Il filo le unità decoder'],['dram-sense-amps','Leggi la riga una volta aperta']]);

deep('dram','dram-sense-amps',4,'Amplificatori di lettura','Leggi le minuscole accuse e tieni la riga aperta',
 'Un amplificatore per linea bit che rileva il piccolo cambiamento di tensione da una cella e lo trasforma in un 0 o 1.',
 'Sotto ogni banca c\'è una striscia di amplificatori di senso, uno per ogni linea di bit. Ciascuno è un piccolo circuito con due inverter accoppiati, come una cella SRAM. Insieme tengono una copia della riga aperta, chiamata buffer di riga.',
 'Quando una riga si apre, ogni cella condivide la sua carica con la sua linea bit, cambiando la tensione di solo poche decine di millivolts. L\'amplificatore del senso lo spinge a un pieno 0 o 1, che mette anche la carica di nuovo nella cella (leggendo DRAM distrugge il valore memorizzato, quindi deve essere riscritto).',
 'Senza amplificatori di senso una piccola carica della cella DRAM non poteva essere letta affatto. Il buffer di riga è anche il motivo per cui la lettura di diversi bit dalla stessa riga è molto più veloce di commutare le righe.',
 [['Colpo del buffer di riga','Una lettura alla riga che è già aperta: veloce'],['Buffer di riga','Una lettura in un\'altra riga: precaricare, quindi attivare'],['Politica di Openpage','Lascia una fila aperta, sperando di più colpi'],['Politica di chiusura','Chiude una riga subito dopo l\'utilizzo']],
 [['Count','una per linea bit, circa 8.000 per fila di banca'],['Segnale','tens of millivolts'],['Job','senso, amplificare e ripristinare la riga']],
 'Un buffer di riga letto è “distruttivo”: le celle sono drenate da essere lette, ed è gli amplificatori di senso che le riempiono.',
 [['cell-bitline','Il filo di ogni amplificatore percepisce'],['dram-column-io','Scegli i bit dal buffer di riga'],['sram-sense','Un amplificatore simile in SRAM']]);

deep('dram','dram-column-io',4,'Decodificatore di colonna e commutazione I/O','Scegliere quali bit della riga aperta andare ai pin',
 'Dopo una riga è aperta, questo circuito sceglie i pochi bit (ad esempio 8 o 16) che vengono inviati.',
 'Legge un indirizzo di colonna e collega gli amplificatori di senso selezionati al percorso dei dati interni del chip. Un chip DDR5 effettua 16 trasferimenti per ogni lettura (un “prefetch 16n”), e un chip DDR4 fetches 8.',
 'Per una lettura, porta un gruppo di bit dal buffer di riga sull\'bus dati interno. Per una scrittura, fa l\'opposto e costringe gli amplificatori di senso scelti ai nuovi valori.',
 'Consente al chip di eseguire il suo nucleo lento a una frazione della velocità dei pin: il nucleo legge molti bit contemporaneamente e i circuiti I/O li inviano uno dopo l\'altro, due volte all\'orologio.',
 [['8n prefettura','DDR3 e DDR4 leggi 8 parole per accesso'],['16n prefettura','DDR5 legge 16 parole per accesso'],['Lunghezza della bufera','8 trasferimenti in DDR4, 16 in DDR5'],['x4 / x8 / x16 chip','Quanti pin di dati un chip ha']],
 [['Prefetch','8n (DDR4), 16n (DDR5)'],['Indirizzo della colonna','circa 10 bit'],['Delay','tCL, la latenza CAS, in cicli di orologio']],
 'Il numero dopo “CL” su un modulo di memoria (come CL30) è il numero di cicli di clock che questo passaggio prende dal momento in cui la colonna viene scelta.',
 [['dram-sense-amps','Da dove vengono i bit'],['dram-io','Dove andranno i bit'],['ram','Il bastone queste patatine sono accese']]);

deep('dram','dram-control',4,'Decodificatore dei comandi e controllo del refresh','Esegue il tempismo del chip e mantiene le celle in vita',
 'La logica che decodifica comanda dal controllore di memoria, volte ogni passo, e rinfresca le celle.',
 'Una piccola macchina di stato decodifica comandi come attivare, leggere, scrivere, precaricare e aggiornare, e applica i tempi minimi tra di loro.',
 'Ogni riga deve essere letta e riscritta prima che la sua carica sfugga: circa ogni 64 ms in uso normale (32 ms quando caldo). Il chip rinfresca alcune righe ogni volta che il controller invia un comando REFRESH, circa ogni 7,8 microsecondi in DDR4 e 3,9 microsecondi in DDR5.',
 'Le cellule DRAM perdono, quindi senza rinfresco la memoria perderebbe il suo contenuto in una frazione di secondo. Refresh richiede un paio di per cento del tempo del chip, che è il prezzo della sua minuscola cella.',
 [['Auto-refresh','Il controller invia regolarmente un comando di aggiornamento'],['Self-refresh','Il chip si rinfresca in sonno o standby'],['Registrazioni di modalità','Impostare latenza CAS, la lunghezza di scoppio e altro ancora'],['Aggiornamento della riga di destinazione (TRR)','Difende contro l’attacco “Rowhammer”']],
 [['Intervallo refrigerante','circa 7,8 μs (DDR4) o 3,9 μs (DDR5)'],['Ogni riga rinfrescata','ogni 64 ms (32 ms quando caldo)'],['Commands','ACT, RD, WR, PRE, REF']],
 'L’attacco “Rowhammer” apre più volte la stessa fila, e la perturbazione elettrica può capovolgere bit nelle file vicine; i chip ora includono difese contro di essa.',
 [['memory-controller','L\'altro lato dei comandi'],['cell-capacitor','Cosa perde e ha bisogno di rinfrescare'],['spd','Indica al computer questi tempi']]);

deep('dram','dram-io',4,'I/O dati, DLL e pin','L\'interfaccia veloce che parla al controller di memoria',
 'I pin di dati, i segnali strobo e i circuiti di temporizzazione che inviano e ricevono dati a miliardi di trasferimenti al secondo.',
 'Ogni pin di dati (DQ) ha un driver, un ricevitore e una terminazione on-die (ODT) che ferma i riflessi del segnale. Un segnale strobo (DQS) viaggia con i dati. Un loop bloccato in ritardo (DLL) linee l\'output del chip con l\'orologio, e i dati si sposta su entrambi i bordi dell\'orologio: questa è "doppia velocità di dati".',
 'Su una lettura, il chip invia i bit che ha prefetched, timed to the strobe. Su una scrittura, utilizza lo strobo dal controller per catturare ogni bit all\'istante giusto.',
 'Ottenere un segnale per arrivare in modo pulito a 4.800-8.000 megatrasferimenti al secondo, su una scheda di circuito, prende un\'attenta tempistica e corrispondenza.',
 [['Terminazione on-die (ODT)','Resistori all\'interno del chip che assorbe i riflessi'],['DQS strobo','Segnale di temporizzazione che viaggia con i dati'],['DLL / PLL','Allinea la tempistica del chip con l\'orologio'],['Equalizzatore del feedback della decisione','DDR5 chip ripulire il segnale ricevuto']],
 [['Speed','DDR5-4800 circa DDR5-8000+'],['pin di dati','4, 8 o 16 per chip'],['Dati su','entrambi i fronti del clock']],
 'DDR5 chip aggiungere un equalizzatore ad ogni pin di dati: il segnale è degradato così tanto nel momento in cui arriva che il ricevitore deve pulirlo.',
 [['dram-column-io','Fornisce i bit'],['memory-controller','L\'estremo del link'],['ram-slots','Dove il modulo si collega']]);

/* ---------------- Inside a memory cell ---------------- */
deep('memory-cells','cell-transistor',5,'Transistor di accesso','L\'interruttore che collega una cella alla sua linea bit',
 'Un piccolo transistor che collega il condensatore di archiviazione alla linea bit quando la linea di parola è attiva.',
 'Un transistor NMOS con il suo porta collegato alla linea word, un lato alla linea bit e l\'altro lato al condensatore. Il DRAM moderno lo costruisce in una trincea, con il canale sepolto nel silicio, quindi si adatta in una zona molto piccola.',
 'Quando la linea di parole va alta, il transistor si accende e la carica può scorrere tra il condensatore e la linea di bit. Quando la linea di parola è bassa, il transistor è spento e il condensatore è lasciato solo.',
 'Il transistor mantiene la carica di una cella dall\'essere disturbato dai suoi vicini. La sua piccola corrente di dispersione è anche il motivo per cui la carica lentamente si svuota, e perché è necessario rinfrescare.',
 [['Transistor a binario','Transistor di accesso in stile trincea in DRAM'],['Linea di parole bizzarra','Il porta è sepolto nel silicio'],['Transistor a bassa velocità','Progettato per perdere il meno possibile'],['cella 1T1C','Un transistor e un condensatore']],
 [['Type','NMOS'],['Per cella','1'],['Gate','collegato alla linea di parola']],
 'Una cella DRAM è uno dei circuiti più semplici in un computer: un transistor e un condensatore.',
 [['cell-capacitor','A cosa si collega'],['cell-wordline','Che cosa lo controlla'],['cell-bitline','A cosa si collega']]);

deep('memory-cells','cell-capacitor',5,'Condensatore di memoria','Un piccolo secchio di carica che tiene un po\'',
 'Il condensatore che memorizza un po \'come carica: pieno per 1, vuoto per 0.',
 'Un condensatore di circa dieci a trenta femtofarad (un femtofarad è un milionesimo di un miliardesimo di una farad), costruito come un cilindro sottile alto o pilastro nel silicio per ottenere una grande superficie in una piccola zona, con uno strato isolante molto sottile tra le sue piastre.',
 'Quando la cella è scritta, la linea del bit carica il condensatore a circa la tensione di alimentazione (a 1) o lo svuota (a 0). La carica è solo alcune decine di migliaia di elettroni, e lentamente perde via, quindi la cella deve essere rinfrescata.',
 'Tutto ciò che un DRAM ricorda è tenuto in questi piccoli condensatori, rendendoli abbastanza piccoli ma ancora in grado di tenere una carica leggibile è uno dei problemi più difficili nella progettazione della memoria.',
 [['Condensatore cilindro','Tall, condensatore a forma di tazza sottile'],['Dielettrico ad alta velocità','Isolante che detiene più carica per area'],['Condensatore accatastato','Costruito sopra il transistor'],['eDRAM','DRAM costruito in un chip di logica, utilizzato in alcune CPU']],
 [['Capacitance','circa 10-30 fF'],['Charge','tens of thousands of electrons'],['Retention','tens of milliseconds']],
 'I condensatori in un moderno DRAM sono alte tazze sottili, molte decine di volte più alte di quanto siano larghe, confezionate fianco a fianco come una foresta di grattacieli.',
 [['cell-transistor','L\'interruttore che lo riempie e lo drena'],['dram-control','Lo rinfresca nel tempo'],['dram-sense-amps','Leggi la sua piccola tensione']]);

deep('memory-cells','cell-wordline',5,'Linea di parola','Il filo che passa su un\'intera fila di celle',
 'Un filo che scorre lungo una fila e si collega al porta di ogni transistor di accesso in esso.',
 'Una lunga linea di metallo o polisilicio, guidata dal decoder di fila. Ogni fila DRAM è larga migliaia di celle (8,192 o più), quindi una linea di parole è un carico elettrico pesante e deve essere guidata con forza.',
 'Quando il decoder di riga solleva una linea di parole, ogni transistor lungo si accende in una volta, e tutte le celle di quella riga si collegano alle loro linee di bit.',
 'La linea di parole è ciò che rende una memoria “accesso casuale”: può accendere qualsiasi riga direttamente, senza passare attraverso le righe prima di esso.',
 [['Linee di parole globali e locali','Una gerarchia che tiene ogni filo corto'],['Driver Wordline','Aumenta la tensione sopra l\'alimentazione'],['Martello di fila','Ripetitamente cambiare una linea di parole disturba i suoi vicini'],['Driver per il dispositivo','Un piccolo autista per una breve sezione']],
 [['Celle per fila','8,192 o più'],['Voltage','superiore alla tensione di alimentazione'],['Guidato da','il decodificatore di riga']],
 'Una fila di una banca DRAM è chiamata una “pagina”, perché una singola fila di 8.192 bit (1 KB) viene letta alla volta, sia che tu ne abbia bisogno o meno.',
 [['dram-row-decoder','Lo spinge'],['cell-transistor','I porte che controlla'],['cell-bitline','Lo attraversa ad ogni cella']]);

deep('memory-cells','cell-bitline',5,'Linea di bit','Il filo che trasporta la carica di una cella all\'amplificatore del senso',
 'Un filo che scorre lungo una colonna e collega molte celle ad un amplificatore di senso.',
 'Un filo lungo e sottile che incrocia tutte le linee di parola di una colonna di un banco, tipicamente da 512 o 1.024 celle. La sua capacità elettrica è molte volte quella di una singola cella.',
 'Prima di leggere, la linea bit è precaricata a metà della tensione di alimentazione. Quando una cella si connette, la sua carica è condivisa con la linea bit e cambia la tensione molto leggermente. L\'amplificatore del senso lo confronta con un riferimento e amplifica la differenza.',
 'La dimensione della capacità della linea del bit rispetto alla cella decide quanto è grande il segnale. Ecco perché il numero di celle su una linea bit è limitato: troppi e il segnale scompare nel rumore.',
 [['Linea bit piegata','Ogni amplificatore confronta due linee di bit vicine'],['Linea di punta aperta','Confronta le linee da due array separati'],['Precharge','Imposta la linea a metà della fornitura prima di una lettura'],['Coppia bit-line','Due linee utilizzate insieme da un amplificatore di senso']],
 [['Celle per linea bit','circa 512 a 1,024'],['Precharge','metà della tensione di alimentazione'],['Signal','tens of millivolts']],
 'La linea bit è precaricata esattamente a metà dell\'alimentazione, in modo che un memorizzato 1 lo spinge un po \'e un 0 memorizzato tira giù un po \', e l\'amplificatore deve solo decidere quale modo.',
 [['dram-sense-amps','Leggi questo filo'],['cell-transistor','Collega una cella ad essa'],['cell-wordline','Seleziona quale cella si collega']]);

/* ---------------- Inside SRAM ---------------- */
deep('sram','sram-cell',4,'Cella a sei transistor','Due inverter che si tengono un po\' tenendosi l\'un l\'altro',
 'Una cella di memoria composta da sei transistor: due inverter che si tengono l’uno dell’altro e due transistor di accesso.',
 'Due inverter sono collegati in un loop, quindi l\'uscita di ciascuno è l\'ingresso dell\'altro. Quel loop ha due stati stabili, che memorizzano uno 0 o un 1. Altri due transistor collegano il loop ad un paio di linee di bit (BL e BL̄) quando la riga di parola è in onda.',
 'Per leggere, la linea di parole apre i transistor di accesso e la cella tira una linea di bit leggermente inferiore all\'altra. Per scrivere, le linee di bit forzano il loop nel nuovo stato.',
 'SRAM è molto più veloce di DRAM, perché non c\'è condensatore da caricare, e nessun aggiornamento.Costa sei transistor per bit, quindi viene utilizzato dove la velocità conta di più: all\'interno dei processori, come la cache.',
 [['6T cella SRAM','La cella standard'],['8T cella SRAM','Aggiunge una porta di lettura separata'],['Cella bit TSMC N5 SRAM','Circa 0,021 micrometri quadrati'],['Cypress CY62256','Un chip SRAM 32K × 8 realizzato in queste celle']],
 [['Transistors','6 per bit'],['Refresh','not needed'],['Speed','about a nanosecond inside a processor']],
 'Una cella 6T su un moderno processo di 5 nm-class è di circa 0,02 micrometri quadrati, quindi una cache di 32 MB detiene oltre un quarto di un miliardo di loro.',
 [['sram-decoder','Seleziona la sua riga'],['sram-sense','Lo legge'],['not-gate','Una cella è due di questi in un loop']]);

deep('sram','sram-decoder',4,'Decodificatori di riga e colonna','Scegli una cella dall\'array',
 'Circuiti che utilizzano un indirizzo per selezionare quale riga dell\'array è su e quale colonna viene letta.',
 'Un decoder di riga trasforma un indirizzo in una riga di parola, utilizzando strati di porte in stile E. Un multiplexer di colonna, controllato dal resto dell\'indirizzo, sceglie quali linee di bit sono collegati agli amplificatori di senso.',
 'Data un indirizzo, il decoder di riga solleva esattamente una riga di parola, e ogni cella su quella riga si collega alle sue linee di bit. La colonna multiplexer quindi sceglie quale di quelle linee di bit da leggere.',
 'I decodificatori sono ciò che consente di raggiungere qualsiasi indirizzo nello stesso momento: trasformano un numero binario in una riga selezionata.',
 [['74LS138','Un vero chip decoder da 3 a 8'],['Predecoder','Prima fase che divide l\'indirizzo in gruppi'],['Colonna multiplexer','Scegli tra molte linee di bit'],['Driver Wordline','Potenziare la riga selezionata']],
 [['Indirizzo bits','per esempio 10 per 1,024 righe'],['Uscite','una sola linea di parola attiva alla volta'],['Delay','a few gate delays']],
 'Un decodificatore per 1.024 righe è costruito in più stadi, così ogni porta logica richiede solo pochi ingressi.',
 [['dram-row-decoder','Lo stesso lavoro in DRAM'],['ic-74138','Un vero chip decoder'],['decoder','Un decoder di istruzioni della CPU è un\'idea correlata']]);

deep('sram','sram-sense',4,'Amplificatore di lettura e driver di scrittura','Leggi la piccola differenza e forza nuovi valori in',
 'Circuiti nella parte inferiore di ogni colonna che leggono la piccola differenza di tensione da una cella e guidano nuovi valori in esso.',
 'Un amplificatore di senso confronta le due linee di bit di una colonna. Un driver di scrittura, sulla stessa colonna, può tirare una riga di bit difficile da terra per sovrascrivere la cella.',
 'Quando una riga è selezionata, la cella tira solo un bit di linea giù un po \'. L\'amplificatore di senso rileva che la piccola differenza precoce e lo amplifica a un pieno 0 o 1, quindi la lettura è finita rapidamente.',
 'Riconoscere rapidamente una piccola differenza è ciò che permette SRAM essere veloce: l\'amplificatore non deve aspettare che la linea bit oscillare fino alla strada.',
 [['Amplificatore di senso differenziale','Confronta le linee a due bit'],['Scrivere il driver','Tira un po \'di linea a terra per scrivere'],['Circuito di ricarica','Reimposta le linee di bit prima di ogni accesso'],['Amplificatore per senso di chiusura','Un design veloce e a bassa potenza']],
 [['Segnale','tens of millivolts'],['Uscita','full logic levels'],['Per colonna','un amplificatore e un driver']],
 'Utilizzando una coppia differenziale, una lettura SRAM può essere terminata quando le linee bit si sono spostate solo un decimo della strada, risparmiando tempo e potenza.',
 [['dram-sense-amps','La versione DRAM'],['sram-cell','Cosa legge'],['comparator','Un\'idea correlata: confrontare due segnali']]);

/* ---------------- Inside the SPD chip ---------------- */
deep('spd','spd-eeprom',4,'Memoria SPD','Una piccola tavola di fatti sulla memory stick',
 'Una piccola memoria non volatile che memorizza le dimensioni, i tempi e i profili di velocità del modulo.',
 'La tabella occupa 512 byte nei moduli DDR4 e 1.024 byte nei DDR5. Contiene il tipo di memoria, la capacità, il numero di rank, le temporizzazioni come la latenza CAS, le tensioni, il produttore, il numero di serie ed eventuali profili di overclock (Intel XMP o AMD EXPO).',
 'In ogni start-up, il BIOS legge questa tabella e imposta il controller di memoria da abbinare. Se un profilo come XMP è acceso, il BIOS utilizza i suoi tempi più veloci invece di quelli standard sicuri.',
 'È così che qualsiasi modulo di memoria funziona in qualsiasi scheda madre: la scheda non ha bisogno di conoscere il modulo in anticipo, si legge solo ciò che il bastone dice su se stesso.',
 [['DDR4 SPD','512 byte, tipo EE1004'],['DDR5 SPD','1,024 byte nel mozzo SPD'],['Intel XMP 3.0','Fino a cinque profili su DDR5'],['AMD EXPO','Formato del profilo di overclocking di AMD']],
 [['Dimensione DDR4','512 byte'],['Dimensioni DDR5','1,024 byte'],['Leggi di','il BIOS all\'avvio']],
 'La tabella SPD include un checksum, quindi il BIOS può dire se i dati sono stati danneggiati o modificati male.',
 [['spd-bus','Come si legge'],['bios','Il firmware che lo legge'],['ic-24c02','Un vero EEPROM di questo tipo']]);

deep('spd','spd-sensor',4,'Sensore di temperatura','Segnala quanto caldo la memoria è',
 'Un piccolo sensore che segnala la temperatura del modulo di memoria.',
 'I moduli DDR5 hanno un sensore di temperatura all\'interno del chip hub SPD, e i moduli DDR4 potrebbero avere uno nel chip SPD, dando una lettura con una risoluzione di una frazione di grado, che il sistema può leggere in qualsiasi momento.',
 'Il computer può leggere la temperatura per rallentare la memoria o aumentare la sua frequenza di aggiornamento quando il modulo diventa caldo.',
 'DRAM perde più velocemente quando è caldo, quindi un modulo caldo ha bisogno di rinfreschi più frequenti.',
 [['Renesas SPD5118','Mozzo DDR5 SPD con sensore di temperatura'],['Microchip AT30TSE004A','DDR4 SPD con sensore di temperatura'],['HWiNFO','Uno strumento che mostra il valore del sensore'],['Gamma di temperatura estesa','Alcuni ricordi si rinfrescano due volte come spesso quando caldo']],
 [['Accuracy','circa ±1 °C'],['Interface','SMBUS o I3C'],['Usato per','limitazione termica e frequenza di refresh']],
 'Sopra circa 85 °C, DRAM standard deve aggiornare le sue cellule due volte più spesso, che costa alcune prestazioni.',
 [['spd-bus','Come viene inviata la lettura'],['dram-control','Utilizza il tasso di aggiornamento'],['cooling','I ventilatori e i dissipatori che lo tengono fresco']]);

deep('spd','spd-bus',4,'Interfaccia del bus','Come la scheda madre parla al chip SPD',
 'Il bus seriale a bassa velocità (SMBus, I²C o I3C) usato dalla scheda madre per leggere il chip SPD.',
 'I moduli DDR4 usano SMBus, un bus a due fili derivato da I²C, con un indirizzo che dipende dallo slot. I moduli DDR5 usano un hub SPD su un bus I3C a due fili, più veloce. L’hub fa anche da tramite verso gli altri chip del modulo.',
 'Il controller della scheda madre invia l\'indirizzo del modulo e legge il byte della tabella SPD, che avviene prima che il bus principale della memoria funzioni, quindi utilizza il bus lento che ha bisogno di solo due fili.',
 'Un bus lento separato permette al computer di scoprire che cosa la memoria è installata prima che possa utilizzarla. La memoria stessa non può essere utilizzata fino a quando non sono noti i tempi.',
 [['SMBus / I²C','Due fili, fino a 400 kHz'],['MIPI I3C','Successore più veloce utilizzato da DDR5'],['Mozzo SPD','Chip sui moduli DDR5 che gestisce i piccoli chip'],['Indirizzo di fessura','Scelto da pin su ogni slot di memoria']],
 [['Wires','2 (orario e dati)'],['Speed','da 100 a 400 kHz (SMBus), fino a 12,5 MHz (I3C)'],['Address','determinato dallo slot']],
 'Strumenti che leggono e scrivono chip SPD utilizzano questo bus, che è anche il modo in cui l\'illuminazione di memoria RGB è a volte controllata.',
 [['spd-eeprom','Cosa legge'],['io','Un bus della stessa famiglia trasporta altri piccoli dispositivi'],['bios','Lo usa al boot']]);

/* ---------------- The CPU caches ---------------- */
deep('cache','cache-l1',4,'Cache L1','La cache più piccola e veloce, privata ad ogni core',
 'Una cache molto piccola, molto veloce all\'interno di ogni core, divisa in una parte per le istruzioni e una per i dati.',
 'Tipicamente da 32 a 64 KB per ogni metà. Un nucleo Golden Cove ha 32 KB per istruzioni e 48 KB per i dati; un nucleo Apple Firestorm ha 192 KB per istruzioni e 128 KB per i dati.',
 'Risponde alla maggior parte dei carichi del nucleo e delle fetches di istruzioni all\'interno di circa 4 o 5 cicli di clock.',
 'L1 è ciò che rende possibile per i dati che si sta utilizzando in questo momento.',
 [['Intel Golden Cove','32 KB istruzione + 48 KB dati per core'],['AMD Zen 4','32 KB istruzione + 32 KB dati per core'],['Mele Firestorm','192 KB istruzione + 128 KB dati'],['ARM Cortex-A78','32 o 64 KB per metà']],
 [['Size','da 32 a 192 KB per metà'],['Latenza','circa 4 a 5 cicli'],['Condividi da','un core']],
 'Nei nanosecondi 0,8 un colpo L1 assume un nucleo di 5 GHz, la luce viaggia solo circa 24 centimetri.',
 [['cache-l2','Il prossimo livello giù'],['sram-cell','Che cosa è fatto di'],['registers','Ancora più vicino al nucleo']]);

deep('cache','cache-l2',4,'Cache L2','Una cache più grande che supporta l\'L1',
 'Una cache più grande, leggermente più lenta per ogni core (o piccolo gruppo di core).',
 'Tipicamente 256 KB a 2 MB per core: AMD Zen 4 ha 1 MB per core, Intel Golden Cove 1.25 MB (2 MB su chip server), e la serie M di Apple condivide 12 MB o più tra i core in un cluster.',
 'Prende ciò che manca l\'L1, a un costo di circa 12-15 cicli di clock. I dati espulsi dalla L1 vanno qui, e i dati recuperati da lontano passano attraverso di esso.',
 'Il divario tra L1 e la memoria principale è enorme. L2 riempie parte di quel divario in modo da una mancanza in L1 raramente significa un viaggio a RAM.',
 [['AMD Zen 4','1 MB per nucleo'],['Intel Golden Cove','1.25 MB per core (desktop)'],['Serie M Apple','Grande L2 condiviso da un cluster di core'],['ARM Cortex-X4','Fino a 2 MB per core']],
 [['Size','256 KB a pochi MB'],['Latenza','circa 12 a 15 cicli'],['Condividi da','un nucleo, o un piccolo cluster']],
 'Quando AMD ha raddoppiato la cache L2 per core da Zen 3 a Zen 4 (512 KB a 1 MB), molti programmi sono stati più veloci solo perché hanno perso meno.',
 [['cache-l1','Il livello sopra'],['cache-l3','Il livello qui sotto'],['cache-tags','Come si trova una linea']]);

deep('cache','cache-l3',4,'Cache L3','Una grande cache condivisa da tutti i core',
 'Una grande cache condivisa da tutti i core, che li aiuta anche a condividere i dati tra loro.',
 'Tipicamente 16 a 128 MB su chip desktop (36 MB su un Core i9-14900K, 64 MB su un Ryzen 9 7950X, e 128 MB su un 7950X3D con 3D V-Cache), e più di 1 GB su alcuni chip del server.',
 'Prende ciò che le cache L2 mancano, in circa 40 a 50 cicli di clock, ancora molto più veloce della memoria principale. Quando un core scrive i dati di cui un altro nucleo ha bisogno, di solito passa attraverso il L3.',
 'La cache L3 è l’ultimo livello prima della più lenta memoria principale. Permette a più core di lavorare sugli stessi dati evitando di accedere alla RAM ogni volta.',
 [['Intel Smart Cache','L3 condiviso sui processori core'],['AMD 3D V-Cache','Un ulteriore strato di L3 impilato sul chip'],['AMD Infinity Cache','L3-style cache on Radeon graphics cards'],['AMD EPYC 9684X','Circa 1,1 GB di cache L3']],
 [['Size','16 a 128+ MB'],['Latenza','da 40 a 50 cicli'],['Condividi da','tutti i core']],
 'Il V-Cache 3D di AMD impila un secondo strato di cache sulla parte superiore della CPU muore, come una torta, per triplicare il L3 senza rendere il chip più ampio.',
 [['cache-l2','Il livello sopra'],['memory-controller','La prossima tappa è la memoria principale'],['bus-interface','La rete che collega le fette']]);

deep('cache','cache-tags',4,'Tag e linee di cache','Come una cache sa cosa tiene',
 'Le piccole etichette che raccontano una cache quale pezzo di memoria ciascuno dei suoi blocchi memorizzati detiene.',
 'Una cache memorizza i dati in blocchi di 64 byte chiamate righe. Accanto ad ogni riga è un tag: i bit superiori del suo indirizzo, più bit di stato. La cache è divisa in set, e ogni set contiene alcune linee (le sue “viaggi”, tipicamente 8 o 12).',
 'Su un carico, la cache utilizza una parte dell\'indirizzo per selezionare un set, quindi confronta i tag di tutte le righe in quel set con il resto dell\'indirizzo. Una partita è un "hit" e restituisce i dati; nessuna corrispondenza è un "miss", e la linea è presa dal livello successivo, sostituendo una vecchia.',
 'Il design dei set e dei modi decide quanto spesso gli indirizzi sfortunati si spingono l\'un l\'altro.',
 [['Set 8 vie associative','Progettazione comune L1 e L2'],['Protocollo MESI','Mantiene le cache di diversi core coerenti'],['Sostituzione LRU','Evicts la linea utilizzata meno recentemente'],['64-byte cache line','L\'unità di trasferimento su x86']],
 [['Dimensione della linea','64 byte'],['Ways','da 8 a 16 per set'],['Bit di stato','valido, sporco, stato di condivisione']],
 'Un “miss” costa così tanto che i programmi che camminano attraverso la memoria in ordine sono molto più veloci di quelli che saltano intorno: intere linee di 64 byte sono catturati alla volta.',
 [['cache-l1','Una cache che utilizza i tag'],['sram-cell','I tag sono memorizzati anche in SRAM'],['comparator','I tag sono confrontati da comparatori']]);

/* ---------------- Inside NAND flash ---------------- */
deep('nand-flash','nand-plane',5,'Die e piani','Le parti di un chip flash che funzionano in parallelo',
 'Un flash chip ha diversi morti, ciascuno diviso in piani che possono essere letti o scritti allo stesso tempo.',
 'Un pacchetto NAND contiene una pila di stampi (2, 4, 8 o più), ciascuno ha 2 a 4 piani, e ogni piano ha migliaia di blocchi, il proprio buffer di pagina e il proprio decoder di riga, in modo che i piani funzionano indipendentemente.',
 'Il controller invia comandi a diversi piani e decessi in una sola volta, in modo che mentre uno sta lentamente programmando le sue celle, altri sono in fase di lettura.',
 'Un\'unica operazione flash è lenta (da decine a centinaia di microsecondi) Un SSD è veloce perché corre un gran numero di loro in parallelo.',
 [['Micron 232 strato NAND','3D flash con 232 strati'],['Kioxia BiCS8','flash 3D a 218 strati'],['SK hynix 238 strato NAND','flash 3D a 238 strati'],['Samsung V-NAND','Flash accatastato verticalmente']],
 [['Dies per pacchetto','Da 2 a 16'],['Piani per morire','Da 2 a 6'],['Blocchi per aereo','thousands']],
 'Un unico pacchetto NAND può contenere 16 stampi impilati sopra l\'uno dell\'altro, ciascuno solo poche decine di micrometri di spessore, in un chip più piccolo di un timbro di spedizione.',
 [['nand-block','Che aereo è fatto di'],['ssd-controller','Pianifica il lavoro parallelo'],['nand-buffer','Ogni aereo ha il suo']]);

deep('nand-flash','nand-block',5,'Blocco','La parte più piccola del flash che può essere cancellata',
 'Un gruppo di pagine che devono essere cancellate insieme prima che qualcuno di loro possa essere scritto di nuovo.',
 'Un blocco è una grande matrice di celle. Contiene diversi megabyte, suddivisi in un numero di pagine che va da 256 a 2.000 e oltre. In ogni stringa verticale, molte celle sono collegate in serie fra due transistor di selezione. Nella NAND 3D ogni stringa è una colonna con una cella per strato.',
 'Per cancellare un blocco, il controller applica un\'alta tensione all\'intero blocco, che cancella ogni cella in esso subito. I blocchi usurano: dopo alcune migliaia di cicli di cancellazione (fewer per QLC) smettono di tenere carica in modo affidabile.',
 'Flash non può sovrascrivere i dati in atto: può solo scrivere a una pagina cancellata. Ecco perché un SSD ha un controller che sposta i dati intorno e cancella i blocchi in background (la raccolta dei bagagli).',
 [['Stringa NAND','Celle collegate in serie tra porte selezionati'],['3D NAND','Strings costruito come colonne verticali'],['Ciclo di cancellazione','Circa 3.000 per TLC, meno per QLC'],['Livelli di usura','Spreads cancella uniformemente attraverso i blocchi']],
 [['Size','diversi MB (centri di pagine)'],['Cancellare i cicli','circa 1.000 a 100.000, a seconda del tipo'],['Tempo di cancellazione','a few milliseconds']],
 'Cancellare un file su un SSD normalmente non cancella nulla: l\'unità viene solo detto che i dati non sono più necessari, e cancella il blocco più tardi.',
 [['nand-page','Che blocco è fatto di'],['ssd-controller','Gestisce l\'eliminazione'],['memory-cells','Il tipo di cella dentro di esso']]);

deep('nand-flash','nand-page',5,'Pagina','La parte più piccola del flash che può essere letto o scritto',
 'Una fila di celle, tipicamente 16 KB, lette e scritte come un\'unità.',
 'Una pagina è tutte le celle lungo una riga di parola di un blocco, tipicamente 16 KB di dati più alcuni byte extra per i codici di correzione degli errori. In flash multi-livello, ogni cella memorizza 2, 3 o 4 bit (MLC, TLC, QLC), distribuito su diverse pagine logiche.',
 'Le letture e le scritture (“programmi”) avvengono una pagina alla volta. Una pagina deve essere cancellata prima che sia scritta, e le pagine all’interno di un blocco sono scritte in ordine.',
 'La dimensione della pagina è il motivo per cui le piccole scritture sono costose su un SSD: cambiare un byte significa che il controller deve scrivere un\'intera nuova pagina da qualche altra parte.',
 [['16 KB pagina','Dimensione pagina tipica della corrente NAND'],['Area di spa','Extra byte per la correzione degli errori'],['Set di pagine TLC','3 bit per cella su 3 pagine'],['Set di pagine QLC','4 bit per cella su 4 pagine']],
 [['Size','circa 16 KB più byte di ricambio'],['Tempo di lettura','tens of microseconds'],['Tempo del programma','hundreds of microseconds']],
 'Leggere una pagina TLC significa controllare la carica della cella contro diversi livelli di tensione di riferimento a sua volta, quindi alcune pagine sono più veloci da leggere rispetto ad altri.',
 [['nand-block','Contiene molte pagine'],['nand-buffer','Mantiene la pagina mentre viene lavorato'],['ssd-controller','Aggiunge la correzione di errore a ogni pagina']]);

deep('nand-flash','nand-buffer',5,'Buffer di pagina e circuiti di lettura','Tenere la pagina e leggere le spese delle celle',
 'Latches al bordo di ogni piano che tiene una pagina in transito e rileva lo stato di ogni cella.',
 'Sotto l\'array c\'è una fila di circuiti di pagina-buffer, uno per ogni riga di bit. Ognuno ha un amplificatore di senso che può dire se una cella conduce a una certa tensione di riferimento, e alcuni latches che tengono i bit.',
 'Per leggere, il chip applica una tensione di riferimento alla linea di parole selezionata e ogni circuito di senso registra se la sua cella ha condotto. Per una cella a più bit lo ripete con diverse tensioni. Per scrivere, le latches tengono i dati mentre gli impulsi di tensione spostano la carica nelle celle.',
 'Il buffer di pagina è la connessione tra il mondo lento e analogico di carica intrappolata e il bus digitale veloce.',
 [['Amplificatore di senso','Rileva se la cella conduce'],['Latches di dati','Tenere le parti in essere lette o scritte'],['Leggi il testo','Ripete la lettura con tensioni regolate'],['Interfaccia ONFI / Toggle','bus che trasportano pagine dentro e fuori']],
 [['Per la linea del bit','un circuito di lettura e più latch'],['Livelli di riferimento','1 (SLC) a 15 (QLC)'],['Interface','ONFI o Toggle, fino a diversi Gbit/s']],
 'Molte unità rileggere una pagina di errore con tensioni di riferimento leggermente spostate fino a quando i dati possono essere decodificati.',
 [['nand-page','I dati che detiene'],['nand-plane','Ogni aereo ha il suo'],['sram-sense','Un amplificatore di senso di un tipo diverso']]);
