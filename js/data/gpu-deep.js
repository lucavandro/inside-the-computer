/* ==========================================================
   data/gpu-deep.js
   Going deeper inside the graphics card: the parts of the card and its chip, the inside of a
   compute unit, a shader core's multiply-add, VRAM, the memory controller and the display
   engine. Drawn by scenes/gpu-deep.js. Uses deep() from data/memory-deep.js.
   Edit the text here, then run: node build/build.mjs
   ========================================================== */

/* ---------------- More parts of the graphics card ---------------- */
deep('gpu','gpu-l2cache',3,'Cache L2','Una grande cache sul chip tra i core e la memoria',
 'Una grande cache condivisa sul chip GPU che mantiene i dati usati frequentemente vicino alle unità di calcolo.',
 'Un blocco di SRAM, diviso in fette, seduto sul chip tra le unità di calcolo e i controller di memoria. È cresciuto molto: la RTX 3090 ha 6 MB, la RTX 4090 ha 72 MB, e Radeon RX 7900 XTX di AMD ha 6 MB di L2 più 96 MB di Infinity Cache.',
 'Se i dati sono lì (un colpo), viene restituito in poche decine di cicli, senza utilizzare il VRAM molto più lento e più potente.',
 'La larghezza di banda di memoria limita molti programmi di grafica e intelligenza artificiale. Una grande cache trasforma molti accessi VRAM in quelli on-chip, quindi una scheda può fare di più con un bus di memoria più stretto.',
 [['NVIDIA RTX 4090','72 MB di cache L2'],['NVIDIA RTX 3090','6 MB di cache L2'],['AMD Radeon RX 7900 XTX','96 MB Infinity Cache + 6 MB L2'],['NVIDIA H100','50 MB di cache L2']],
 [['Size','6 a 96+ MB'],['Realizzato in','SRAM'],['Condividi da','all compute units']],
 'La cache L2 di RTX 4090 è 12 volte più grande di quella di RTX 3090, ed entrambi hanno un bus di memoria a 384 bit: la cache più grande significa che meno richieste devono uscire a VRAM.',
 [['compute-units','I suoi principali utenti'],['memory-controller','Dove si fa la signorina'],['cache','La stessa idea dentro una CPU']]);

deep('gpu','gpu-media',3,'Motori video e di visualizzazione','Circuiti fissi che codificano, decodificano e mostrano video',
 'Hardware dedicato sul chip per codifica video e decodifica, e per l\'invio di cornici sullo schermo.',
 'Separato dalle unità di calcolo, il chip ha blocchi che fanno un solo lavoro: il decoder video e l\'encoder (NVIDIA NVENC e NVDEC, AMD VCN, Intel Xe Media Engine) e il motore di visualizzazione che legge cornici finiti e li invia ai connettori.',
 'Quando si guarda un video, il decoder disacco ogni frame (H.264, HEVC, AV1) senza utilizzare le unità di calcolo. Quando si registra o si registra, l\'encoder comprime l\'immagine in tempo reale. Il motore di visualizzazione alimenta il monitor alla sua velocità di aggiornamento.',
 'Facendo questi lavori in circuiti fissi utilizza una piccola frazione della potenza di un nucleo di uso generale avrebbe bisogno, così il video gioca per ore su un computer portatile, e la registrazione di un gioco rallenta appena.',
 [['NVIDIA NVENC / NVDEC','Blocchi di encoder e decoder'],['AMD VCN','Video Core Prossimo motore'],['Intel Xe Media Engine','Blocco video di Intel Arc, con codifica AV1'],['Motore multimediale di Apple','Blocchi video in chip di serie M']],
 [['Codecs','H.264, HEVC, VP9, AV1'],['Encoders','da 1 a 3 su carte recenti'],['Indipendente','le unità di calcolo']],
 'Le schede Arc di Intel sono state le prime schede grafiche di consumo con codifica AV1 hardware, nel 2022; la serie RTX 40 di NVIDIA e la serie RX 7000 di AMD sono seguite.',
 [['display-outputs','Dove vanno le cornici finite'],['memory-controller','Legge e scrive i dati video'],['gpu-pcie','Porta il video compresso']]);

deep('gpu','gpu-pcie',3,'Interfaccia PCIe','Il collegamento tra la scheda grafica e il resto del computer',
 'I circuiti che collegano la GPU alla CPU e alla memoria di sistema tramite lo slot PCI Express.',
 'Un blocco sul chip con 16 corsie PCIe, più i motori DMA (accesso diretto alla memoria) che copiano i dati senza l\'aiuto della CPU. Un collegamento PCIe 4.0 x16 trasporta circa 32 GB/s in ogni direzione, e un collegamento PCIe 5.0 x16 su 63 GB/s.',
 'La CPU invia comandi e dati alla scheda attraverso di essa, e la scheda legge texture e modelli dalla memoria di sistema quando non si adattano in VRAM. Con “Resizable BAR”, la CPU può accedere a tutti i VRAM della scheda contemporaneamente.',
 'Il collegamento è molto più lento della memoria della carta (circa 1 TB/s su una carta veloce), quindi un buon programma mantiene i suoi dati in VRAM e utilizza lo slot il più piccolo possibile.',
 [['RTX 4090','PCIe 4.0 x16'],['Radeon RX 7900 XTX','PCIe 4.0 x16'],['RTX 5090','PCIe 5.0 x16'],['BAR ridimensionabile','Consente alla CPU di vedere tutti i VRAM subito']],
 [['Lanes','16'],['PCIe 4.0 x16','circa 32 GB/s ogni modo'],['PCIe 5.0 x16','circa 63 GB/s ogni modo']],
 'La memoria di una scheda grafica moderna è circa 30 volte più veloce del suo collegamento PCIe, motivo per cui uscire da VRAM rallenta i giochi così bruscamente.',
 [['pcie','La fessura sulla scheda madre'],['vram','Molto più veloce di questo link'],['cpu','L\'altra estremità del link']]);

deep('gpu','gpu-power',3,'Alimentazione','Trasforma la 12 V dall\'alimentazione elettrica nelle tensioni di cui il chip ha bisogno',
 'Il regolatore di tensione sulla scheda che converte 12 V a circa 1 V a centinaia di amplificatori per il chip, e le tensioni per la memoria.',
 'Una fila di stadi di potenza (una coppia MOSFET con un driver), ciascuno con un induttore e condensatori, accanto alla GPU. Una grande scheda può avere 20 o più fasi. L\'alimentazione viene dalla slot (75 W) e uno o più cavi: un connettore a 8 pin aggiunge 150 W, e il 12VHPWR a 16 pin (o 12V-2x6) fino a 600 W.',
 'Un controller attiva le fasi di alimentazione a sua volta, molte centinaia di migliaia di volte al secondo, e ognuno consegna una fetta della corrente. L\'uscita è una tensione costante vicino a 1 V, regolata molte volte al secondo come il carico cambia.',
 'Un chip GPU può disegnare oltre 300 A. Consegnarlo senza una grande caduta di tensione, e senza sprecare molta potenza come calore, prende un regolatore grande e accuratamente progettato.',
 [['DrMOS power stage','Driver e MOSFETs in un unico pacchetto'],['Induttore (coke)','Conserva l\'energia in ogni fase'],['12VHPWR / 12V-2x6','connettore a 16 pin, fino a 600 W'],['Potenza PCIe a 8 pin','150 W per connettore']],
 [['Tensione di base','da 0,8 a 1,1 V'],['Current','oltre 300 A su una carta di fascia alta'],['Potere di fessura','75 W']],
 'Il connettore a 16 pin su carte di fascia alta trasporta 600 W a 12 V, che è 50 amplificatori, attraverso una spina appena più grande di una scatola di fiammiferi.',
 [['vrm','La stessa idea sulla scheda madre'],['psu','Fornisce il 12 V'],['voltage-regulation','Come funziona la conversione']]);

/* ---------------- Inside a compute unit (streaming multiprocessor) ---------------- */
deep('compute-units','sm-scheduler',4,'Scheduler e distribuzione delle istruzioni dei warp','Picks quale gruppo di fili corre il prossimo',
 'Il controller che sceglie quale gruppo di 32 fili (una curvatura) emette un\'istruzione su ogni ciclo di clock.',
 'Una GPU gestisce i suoi fili in gruppi di 32 chiamati verruche (AMD li chiama onde). Un\'unità di calcolo NVIDIA Ada (SM) ha quattro programmatori, uno in ogni trimestre del SM, ogni tracciamento fino a una dozzina di verruche e l\'alimentazione del proprio set di core.',
 'Ogni ciclo, ogni programmatore cerca una curvatura che è pronta (i suoi dati sono arrivati), e invia la sua prossima istruzione a tutte le 32 corsie contemporaneamente. Se una curva è in attesa di memoria, il programmatore semplicemente passa a un altro, e non c\'è tempo perso.',
 'Questo switching è il modo in cui una GPU nasconde i lunghi ritardi della memoria. Una CPU utilizza grandi cache e predizione intelligente; una GPU mantiene migliaia di filetti pronti e trova sempre uno che può essere eseguito.',
 [['NVIDIA Ada SM','Quattro programmatori di curvatura per SM'],['AMD RDNA 3','Esecuzione Wave32 e wave64'],['Intel Xe-core','Motori vettoriali con il proprio controllo filettato'],['SIMT','Istruzioni singole, filetti multipli']],
 [['Dimensioni della curva','32 fili (NVIDIA)'],['Filetti per SM','fino a 1.536 (Ada)'],['Issue','un’istruzione di warp per scheduler a ogni ciclo']],
 'Un RTX 4090 mantiene fino a circa 196.000 filetti in volo contemporaneamente, in modo che alcuni di loro sono sempre pronti quando altri sono in attesa di memoria.',
 [['sm-cores','Dove vengono eseguite le istruzioni'],['sm-registers','Dove vivono i valori di ogni thread'],['control-unit','La versione della CPU di questa idea']]);

deep('compute-units','sm-cores',4,'Core shader (core CUDA)','Le unità aritmetiche che fanno i calcoli a punto variabile',
 'Molte piccole unità aritmetiche, ognuna in grado di fare un moltiplicatore-aggiunge su numeri a 32 bit per orologio.',
 'Un Ada SM ha 128 di loro (16,384 su un\'intera RTX 4090). AMD li chiama processori di flusso, e Intel li chiama corsie di motori vettoriali. Ognuno è semplice e non ha cache o predittore del proprio; le parti che lo circondano lo tengono alimentato.',
 'Quando viene rilasciato l’istruzione di una curvatura, 32 di queste unità effettuano la stessa operazione sui dati del proprio thread, ad esempio un fused moltiplica-add (a × b + c).A un orologio da 2,5 GHz, un RTX 4090 fa circa 80 trilioni di queste operazioni al secondo.',
 'La grafica e l\'intelligenza artificiale sono costituite da un gran numero di numeri identici moltiplicatori di dati diversi: l\'utilizzo di migliaia di piccole unità semplici, invece di poche unità complesse, rende una GPU molto più veloce a loro rispetto a una CPU.',
 [['NVIDIA CUDA cores','128 per Ada SM'],['Processori di flusso AMD','64 o più per unità di calcolo'],['Motori vettoriali Intel Xe','Unità di Intel Arc'],['RTX 4090','16,384 core CUDA']],
 [['Per SM (Ada)','128 FP32 corsie'],['Per orologio','una moltiplicazione con somma fusa per unità'],['RTX 4090 speed','circa 82 TFLOPS in FP32']],
 'A circa 82 trilioni di operazioni al secondo, un RTX 4090 fa in un solo secondo quello che una persona con un calcolatore che fa un secondo avrebbe bisogno di oltre due milioni e mezzo di anni per.',
 [['fma-multiplier','Che cosa un nucleo fa prima'],['sm-scheduler','Nutri i core'],['alu','La controparte della CPU']]);

deep('compute-units','sm-tensor',4,'Tensor core (unità per operazioni matriciali)','Multiply piccole griglie di numeri in un passo',
 'Unità speciali che si moltiplicano e aggiungono intere piccole matrici contemporaneamente, principalmente per AI.',
 'Un Ada SM ha quattro di loro (4th-generation Tensor Cores). Ognuno prende piccole piastrelle di numeri, per esempio 16 × 16, in formati a bassa precisione come FP16, BF16, FP8 o INT8, moltiplica due di loro, e aggiunge il risultato a un terzo. AMD ha acceleratori AI, e Intel ha motori XMX.',
 'Essi fanno in un\'unica istruzione ciò che richiederebbe centinaia di normali moltiplicatori. Essi alimentano le moltiplicazioni di matrice di reti neurali, e caratteristiche come NVIDIA DLSS, che utilizza l\'IA per scalare il quadro di un gioco.',
 'L\'intelligenza artificiale moderna è per lo più la moltiplicazione di matrice. I nuclei tensori rendono una GPU molte volte più veloce ad esso rispetto ai suoi nuclei normali, motivo per cui le GPU gestiscono i modelli AI di oggi.',
 [['Nucleo di tensione NVIDIA','4a generazione nell\'Ada SM'],['AMD AI Acceleratori','In unità di calcolo RDNA 3'],['Motori Intel XMX','In GPU d\'Arco'],['NVIDIA DLSS','AI upscaling che corre su di loro']],
 [['Per SM (Ada)','4'],['Dimensioni piastrelle','per esempio 16 × 16'],['Formats','FP16, BF16, FP8, INT8']],
 'I nuclei tensori hanno guadagnato la loro velocità utilizzando i numeri a bassa precisione: un moltiplicatore a 8 bit è una piccola frazione della dimensione di un 32-bit uno, così molti più adatta al chip.',
 [['sm-cores','Le normali unità aritmetiche'],['multiplier','Un circuito moltiplicatore si ripete molte volte all\'interno'],['adder','E una scala raccoglie i risultati']]);

deep('compute-units','sm-rt',4,'Core per ray tracing','Hardware che trova dove i raggi luminosi colpiscono la scena',
 'Un\'unità dedicata che testa i raggi di luce contro gli oggetti in una scena 3D.',
 'La scena è rappresentata con un albero di scatole annidate, detto BVH (gerarchia di volumi di delimitazione). Il core RT percorre l’albero in hardware e calcola le intersezioni dei raggi con scatole e triangoli. Ogni SM di Ada ha un core RT di terza generazione. AMD usa un Ray Accelerator per unità di calcolo e Intel una Ray Tracing Unit.',
 'Per ogni raggio, il nucleo RT decide rapidamente quale triangolo colpisce prima, e restituisce il risultato ai nuclei shader. Questo è il passo costoso di tracciamento del raggio, che produce riflessi realistici, ombre e luce.',
 'Il tracciamento di Ray ha bisogno di miliardi di test di raggio al secondo, facendoli in hardware fisso li rende approssimativamente un ordine di grandezza più veloce di eseguire la stessa ricerca sui nuclei di ombreggiatura.',
 [['NVIDIA RT Nuclei','3a generazione nell\'Ada SM'],['AMD Ray Acceleratori','Uno per unità di calcolo'],['Unità di tracciamento Intel Ray','In Arc Xe-cores'],['BVH','Albero delle scatole di rilegatura nidificati']],
 [['Per SM (Ada)','1'],['Tests','ray-box e ray-triangle'],['Data','il BVH, tenuto in VRAM']],
 'I primi giochi con il tracciamento del raggio in tempo reale sono apparsi nel 2018, quando la serie RTX 20 di NVIDIA ha aggiunto i core RT alle schede grafiche di consumo.',
 [['sm-cores','Utilizzare i risultati'],['vram','Tiene l\'albero della scena'],['gpu','La carta fa parte di']]);

deep('compute-units','sm-registers',4,'Banco dei registri','Un enorme negozio privato per i valori di ogni thread',
 'Una memoria molto grande e veloce che tiene i registri di tutti i fili in esecuzione sull\'unità di calcolo.',
 'Un NVIDIA SM ha 65.536 registri a 32 bit, che è di 256 KB (per quanto un\'intera piccola cache L2 della CPU), per i thread su di esso. Ogni thread ha i propri registri, e rimangono lì per tutta la vita del thread.',
 'Quando il programmatore di curvatura emette un\'istruzione, gli operandi sono letti da questo file, e i risultati sono scritti indietro. Il file di registro è diviso in banche in modo che molte letture possono accadere in un ciclo.',
 'Tenere i valori di ogni thread sul chip è ciò che consente all’istante di passare le verruche GPU, senza salvare nulla. Limita anche quanti filetti possono essere eseguiti: più registri per thread significa meno filetti si adattano.',
 [['NVIDIA Ada SM','256 KB di registri per SM'],['AMD RDNA 3','File di registro vettoriale per SIMD'],['Pressione di registro','Utilizzando troppi registri taglia il numero di fili'],['Registrare fuoriuscire','Valori extra versano a memoria più lenta']],
 [['Size','256 KB per SM (Ada)'],['Registri','65,536 × 32 bit'],['Access','many reads per cycle']],
 'I file di registro di un\'intera RTX 4090 aggiungono fino a circa 32 MB, tanto quanto la cache L3 di molte CPU desktop.',
 [['registers','Una CPU ha solo poche dozzine'],['sm-scheduler','Decide chi legge il prossimo'],['sram-cell','Il file di registro è fatto di celle SRAM']]);

deep('compute-units','sm-shared',4,'Memoria condivisa e cache L1','Un grattacielo veloce i fili di un blocco possono condividere',
 'Una memoria rapida sul chip che un gruppo di thread può utilizzare per condividere i dati, che funziona anche come cache L1.',
 'Su Ada ci sono circa 128 KB per SM. Il programma li divide tra una memoria condivisa gestita direttamente dai thread e una cache L1 automatica. La SRAM è organizzata in più banchi per consentire a 32 thread di leggere nello stesso ciclo.',
 'Un programma carica una serie di dati da VRAM in memoria condivisa una volta, e poi i fili del blocco lo riutilizzano molte volte ad alta velocità, invece di chiedere a VRAM ogni volta.',
 'L\'uso attento della memoria condivisa è uno dei trucchi principali per rendere i programmi veloci su una GPU: si trasforma molte letture lente in una lenta lettura e molte rapide.',
 [['Memoria condivisa NVIDIA','Grattacielo programmabile, in CUDA'],['AMD LDS','Quota dei dati locali'],['Intel SLM','Memoria locale condivisa'],['Banchi di memoria','32 banche, così 32 fili possono leggere subito']],
 [['Size','circa 128 KB per SM (Ada)'],['Latenza','da 20 a 30 cicli'],['Banks','32']],
 'Se due fili cercano di leggere parole diverse dalla stessa banca in un unico ciclo, si alternano: questo “conflitto bancario” è un motivo comune per cui i programmi GPU funzionano più lentamente del previsto.',
 [['gpu-l2cache','Il livello successivo'],['sm-registers','Ancora più veloce, ma privato a un filo'],['sram','Che cosa è fatto di']]);

deep('compute-units','sm-texture',4,'Unità di texture','Prelevare e sfumare i pixel delle immagini (textures)',
 'Unità che leggono immagini di texture e mescolano i pixel vicini per ottenere un risultato liscio a qualsiasi angolo e distanza.',
 'Un Ada SM ha quattro. Un\'unità di texture prende le coordinate di texture (che possono cadere tra i pixel dell\'immagine), fetches i texels più vicini, e li fonde con filtro bilineare, trilineare o anisotropico. Ha la sua piccola cache, e può decomprimere texture compressa in volo.',
 'Quando un gioco disegna una superficie, ogni pixel chiede un colore da una texture. L\'unità di texture fa la lettura, scegliendo il giusto livello di dettaglio e mescolando in hardware, in modo che i core di ombreggiatura possono andare avanti con altri lavori.',
 'Filtrare è ciò che ferma le texture che guardano bloccate o shimmering quando sono ravvicinate o viste a uno slant. Facendolo in hardware, una volta per pixel, è essenziale per la grafica in tempo reale.',
 [['Filtro bilineare','Miscela i 4 texel più vicini'],['Filtraggio anisotropico','Texture affilate ad angoli inclinati'],['BC / ASTC compressione','Formati di texture compressi decodificato in hardware'],['Mipmaps','Copia pre-shrunk di una texture per superfici lontane']],
 [['Per SM (Ada)','4'],['Filtering','bilineare, trilineare, anisotropic'],['Cache propria','a small texture cache']],
 'Le GPU sono ancora costruite intorno alle unità di texture, perché la grafica ha cominciato con il disegno triangoli strutturati, e sono uno dei motivi “GPU” ancora significa “grafica”.',
 [['sm-shared','Condividi la memoria on-chip'],['gpu-l2cache','I dati di texture vengono memorizzati anche qui'],['vram','Dove sono memorizzate le texture']]);

/* ---------------- Inside a shader core: the fused multiply-add ---------------- */
deep('sm-cores','fma-multiplier',5,'Moltiplicatore','Moltiplica i due numeri’ mantissas',
 'Il primo passo di un fused moltiplica-add: moltiplicare le due mantissa a 24 bit e aggiungere gli esponenti.',
 'Un numero in virgola mobile a 32 bit ha un segno, un esponente a 8 bit e una frazione a 23 bit. Con l’1 iniziale implicito, la mantissa è di 24 bit. Il moltiplicatore calcola il prodotto a 48 bit delle due mantisse con un albero di sommatori, come nel moltiplicatore binario, e somma i due esponenti.',
 'Produce il prodotto completo, non arrotondato e il suo esponente, e li passa sopra. Un “fuso” moltiplicatore-add mantiene tutti i 48 bit, quindi nulla è arrotondato fino alla fine.',
 'Fusing evita di arrotondare due volte, il che rende i risultati più accurati e permette a un programma di fare un moltiplicarsi e un aggiungere in una istruzione.',
 [['IEEE 754 binary32','Il formato a 32 bit'],['Codifica cabina','Ritaglia il numero di prodotti parziali'],['Albero di Wallace','Aggiunge rapidamente i prodotti parziali'],['NVIDIA FF()','Una funzione CUDA per un moltiplicatore fuso']],
 [['Ingresso','due mantissa a 24 bit'],['Uscita','un prodotto a 48 bit'],['Exponent','i due esponenti vengono sommati']],
 'Ogni pixel di un gioco moderno ha bisogno di centinaia di queste moltiplicazioni, e una GPU veloce fa decine di trilioni di loro ogni secondo.',
 [['multiplier','Il moltiplicatore binario questo è costruito da'],['fma-align','Prossimo passo: allineare il componente aggiuntivo'],['sm-cores','Il nucleo è dentro']]);

deep('sm-cores','fma-align',5,'Unità di scorrimento per l’allineamento','Linee fino al terzo numero con il prodotto',
 'Un cambio che muove la mantissa dell\'addend in modo che il suo esponente corrisponda al prodotto.',
 'Per aggiungere due numeri a punto variabile, i loro punti binari devono essere allineati. Mentre il moltiplicatore funziona, questo circuito confronta l’esponente di addend con il prodotto, e sposta il numero più piccolo a destra per la differenza, utilizzando un cambio a botte.',
 'Funziona allo stesso tempo della moltiplicazione, in modo che non costa tempo in più. Qualsiasi bit spostato fuori sono tenuti come “guard” e “appiccicosi” bit, quindi l’arrotondamento finale è esatto.',
 'Senza allineamento, i numeri non potevano essere aggiunti, perché le loro cifre significherebbero potenze diverse di due. Facendolo in parallelo con il moltiplicatore è ciò che rende un fuso moltiplicato-aggiungere più velocemente come un semplice moltiplicarsi.',
 [['Unità di scorrimento a barilotto','Passi per qualsiasi importo in un passaggio'],['Morso di guardia','Il primo bit si è spostato, tenuto per arrotondamento'],['Un po\' appiccicosa','Registra se qualsiasi bit inferiore non era zero'],['Comparatore di Exponent','Trova quale numero è più piccolo']],
 [['Gamma di spostamento','fino alla larghezza della mantissa'],['Pezzi extra conservati','bit di guardia e sticky bit'],['Runs','in parallelo al moltiplicatore']],
 'Un numero che è molto più piccolo del prodotto si sposta completamente dalla finestra, e lascia solo il suo bit appiccicoso dietro.',
 [['shifter','Il cambio del barile utilizza questo'],['comparator','Gli esponenti sono confrontati'],['fma-adder','Aggiunge i numeri allineati']]);

deep('sm-cores','fma-adder',5,'Sommatore','Aggiunge il prodotto e il numero allineato',
 'Una vasta scala che aggiunge il prodotto a 48 bit all\'addend allineato.',
 'Un’ampia scala di trasporto-propagata (tipicamente circa 74 bit con i bit extra) costruita da un design veloce come la testina di trasporto, che gestisce anche il segno: se i segni differiscono, sottrae, utilizzando il complemento di due.',
 'Aggiunge i due numeri allineati e fornisce una somma che può essere normalizzata: potrebbe essere molto più piccola (se i numeri quasi annullati) o avere un bit in più in alto.',
 'Questo è il passo che fa l\'aggiunta reale. Deve essere molto veloce, perché si trova nel mezzo del percorso più breve di ogni operazione a punto galleggiante.',
 [['Carry-lookahead scala','Un design veloce della scala'],['Kogge–Stone adder','Molto veloce, scala più grande'],['Carry-save adder','Utilizzato all\'interno dell\'albero moltiplicatore'],['Il complemento di due','Usato per sottrarre']],
 [['Width','circa 74 bit'],['Design','carry-lookahead or similar'],['Anche lo fa','subtraction']],
 'Se due numeri quasi uguali sono sottratti, le cifre principali annullano, e la risposta ha meno cifre accurate: questa “annullamento catastrofica” è una ben nota trappola di punto galleggiante.',
 [['adder','La scala completa di base'],['carry-lookahead','Come una scala larga è fatta veloce'],['subtractor','Come si sottrae']]);

deep('sm-cores','fma-normalise',5,'Normalizzazione e arrotondamento','Tidies up il risultato in un numero valido',
 'L\'ultimo passo: spostare il risultato in modo da iniziare con un 1, regolare l\'esponente, e arrotondarlo a 24 bit.',
 'Un contatore leader-zero trova quanti posti la somma deve essere spostata a sinistra per iniziare con un 1. Un cambio lo fa, l\'esponente è regolato, e poi il risultato è arrotondato al valore rappresentabile più vicino (con legami che vanno al prossimo), e imballato nel formato 32-bit.',
 'Rileva anche casi speciali: overflow (troppo grande, dando infinito), underflow (troppo piccolo), e non-un-numero di risultati, e imposta i flag corrispondenti.',
 'Arrotondamento una volta, alla fine, è il motivo per cui un fuso moltiplicatore-add dà una risposta più accurata di un separato moltiplicarsi e aggiungere, ciascuno dei quali giri.',
 [['Anticipatore Leading-zero','Predige il turno mentre l\'aggiunta corre'],['Giro a più vicino anche','Arrotondamento predefinito di IEEE 754'],['Numeri denormali','Numeri molto piccoli che colmano il divario vicino a zero'],['EIE 754 eccezioni','Overflow, underflow, non valido, inesatto']],
 [['Rounding','a più vicino, legami a pari'],['Uscita','32-bit numero di galleggiamento'],['Valori speciali','infinity, NaN, zero']],
 'Lo standard IEEE 754 è stato pubblicato nel 1985 e nella sua revisione del 2008 è stato aggiunto un moltiplicatore fuso.',
 [['shifter','Cambia il risultato in atto'],['fma-adder','Fornisce la somma grezza'],['flag-logic','Imposta i flag come ALU di una CPU']]);

/* ---------------- Inside VRAM ---------------- */
deep('vram','vram-chip',4,'Chip di memoria GDDR','I chip saldati intorno alla GPU',
 'Un chip GDDR: un DRAM molto veloce progettato per la grafica, con un\'interfaccia a 32 bit, posizionato vicino alla GPU.',
 'Le schede moderne utilizzano GDDR6, GDDR6X e ora chip GDDR7, ciascuno da 1 a 3 GB con connessione a 32 bit. Sono pacchetti BGA saldati proprio intorno alla GPU, quindi le connessioni sono brevi. All\'interno, sono DRAM, come i chip su una memory stick, ma sintonizzati per velocità.',
 'Un chip GDDR6 trasferisce da 14 a 24 miliardi di bit al secondo per pin, fino a circa 96 GB/s per chip. Collegandone da 8 a 12 in parallelo, una scheda raggiunge centinaia di GB/s.',
 'La velocità di memoria della scheda decide quanto velocemente può spostare texture, cornici e dati. GDDR commercia una certa latenza e potenza per una grande quantità di larghezza di banda rispetto alla normale memoria DDR.',
 [['Micron GDDR6X','21 Gbit/s per pin, su RTX 30 e 40 carte'],['Samsung GDDR6','Fino a 24 Gbit/s per pin'],['SK hynix GDDR6','Usato su molte carte di Radeon'],['GDDR7','Nuova generazione, serie RTX 50']],
 [['Interface','32 bit per chip'],['Velocità per pin','da 14 a 24+ Gbit/s'],['Per chip','fino a circa 96 GB/s (GDDR6)']],
 'GDDR sta per “grafica doppia velocità di dati”, e anche se condivide il suo nome con la memoria sul vostro modulo di memoria, è stato un design separato da GDDR3.',
 [['dram','La stessa tecnologia in un design diverso'],['vram-bus','Come collegare i chip'],['memory-controller','Parla con loro']]);

deep('vram','vram-bus',4,'Bus di memoria e PHY','L\'ampia serie di fili dalla GPU ai chip di memoria',
 'I numerosi collegamenti tra i controller di memoria della GPU e i chip di memoria.',
 'Ogni chip GDDR aggiunge 32 bit, quindi la larghezza dell\'bus è 32 volte il numero di chip: 192 bit (6 chip), 256 bit (8 chip), o 384 bit (12 chip). Le tracce sono disegnate con lunghezze abbinate in modo che tutti i bit di un gruppo arrivino insieme, e la loro velocità è impostata da un\'interfaccia ad alta velocità (PHY) sul chip.',
 'La larghezza di banda si ottiene moltiplicando la larghezza del bus per la velocità di ciascun pin. Il bus a 384 bit della RTX 4090, a 21 Gbit/s per pin, raggiunge 384 × 21 ÷ 8 = 1.008 GB/s. Alla stessa velocità per pin, il bus a 192 bit della RTX 4070 raggiunge 504 GB/s.',
 'La larghezza di banda è ciò che molti carichi di lavoro grafici hanno bisogno di più. Un ampio bus ha bisogno di molti pin, molte tracce e un grande chip, che è un motivo per cui le carte high-end sono così grandi e costosi.',
 [['RTX 4090','384-bit bus, circa 1,008 GB/s'],['RTX 4070','bus a 192 bit, circa 504 GB/s'],['Radeon RX 7900 XTX','384-bit bus, circa 960 GB/s'],['Tracce in corrispondenza di lunghezza','Fili di uguale lunghezza in modo che i bit arrivino insieme']],
 [['Width','32 bit per chip'],['Bandwidth','larghezza × velocità ÷ 8'],['Layers','many-layer circuit board']],
 'I fili tra la GPU e ogni chip di memoria sono lunghi meno di pochi centimetri, e sono progettati per essere esattamente la stessa lunghezza, all\'interno di una frazione di un millimetro.',
 [['vram-chip','Cosa si collega'],['mc-phy','Il circuito della GPU'],['pcie','Un link diverso e più lento sulla stessa carta']]);

deep('vram','vram-hbm',4,'Stack HBM','I chip di memoria impilati l\'uno sopra l\'altro, accanto alla GPU',
 'Memoria ad alta larghezza di banda: strati di DRAM impilati in una torre, collegati alla GPU attraverso una scheda di silicio.',
 'Uno stack HBM comprende 8 o 12 die DRAM impilati su un die di base e collegati verticalmente da migliaia di connessioni passanti nel silicio (TSV). Si trova accanto alla GPU su un interposer di silicio e dispone di un’interfaccia a 1.024 bit, rispetto ai 32 di un chip GDDR. Le schede per l’IA usano da 4 a 8 stack.',
 'Ogni pin è più lento di GDDR, ma ci sono 32 volte come molti di loro, quindi uno stack HBM3 offre circa 819 GB / s. La NVIDIA H100 (80 GB, 5 pile attive) raggiunge i 3,35 TB / s, e l\'ADM Instinct MI300X (192 GB) 5.3 TB / s.',
 'Stacking dà un sacco di larghezza di banda in poco spazio e con poca energia per bit. È costoso da costruire, quindi è utilizzato su acceleratori AI data-centre piuttosto che su schede di gioco.',
 [['NVIDIA H100','80 GB di HBM3, 3.35 TB/s'],['AMD Instinct MI300X','192 GB di HBM3, 5.3 TB/s'],['SK hynix HBM3E','Una generazione più nuova e più veloce'],['Samsung HBM3','Un altro creatore di memoria impilata']],
 [['Interface','1,024 bit per stack'],['HBM3','circa 819 GB/s per stack'],['Height','8 o 12 morti']],
 'Un chip di HBM ha migliaia di piccoli fori perforati a destra attraverso di esso, ciascuno riempito di metallo, per inviare segnali fino allo strato sopra.',
 [['vram-chip','L\'altro tipo di memoria grafica'],['dram','Ogni strato è un chip DRAM'],['memory-controller','Gestisce i molti canali']]);

/* ---------------- Inside a GDDR chip ---------------- */
deep('vram-chip','gddr-channels',5,'Canali','Due chip di memoria separati in un unico pacchetto',
 'Un chip GDDR6 è davvero due canali di memoria indipendenti a 16 bit che funzionano allo stesso tempo.',
 'Ogni canale ha il proprio indirizzo e segnali di comando, le proprie banche e i suoi 16 pin di dati. I due non devono lavorare sulla stessa cosa, in modo che il chip possa gestire due diverse richieste contemporaneamente.',
 'Poiché i trasferimenti del chip sono più piccoli (16 bit per canale, 32 byte alla volta), spreca meno quando un programma chiede piccoli pezzi di dati sparsi.',
 'Piccoli canali indipendenti sono più adatti alla grafica, in cui molti nuclei diversi chiedono piccole quantità di dati, che un singolo ampio.',
 [['GDDR6','2 canali di 16 bit per chip'],['LPDDR5','Utilizza anche canali stretti'],['DDR5 DIMM','Due sottocanali a 32 bit per modulo'],['Canali Pseudo in HBM','Una divisione simile all\'interno di uno stack']],
 [['Canali','2 per chip GDDR6'],['Width','16 bit ciascuno'],['Dimensione dell\'accesso','32 byte per scoppio']],
 'I bastoncini di memoria DDR5 usano la stessa idea: ogni stick è diviso in due canali a 32 bit indipendenti.',
 [['gddr-banks','Ogni canale ha le proprie banche'],['mc-scheduler','Pianifica le richieste ai canali'],['dram-banks','La stessa idea in un normale chip DRAM']]);

deep('vram-chip','gddr-banks',5,'Banchi e gruppi di banchi','Molti array che possono essere aperti in parallelo',
 'Ogni canale è diviso in 16 banche, disposti in gruppi bancari.',
 'Le banche sono come quelle del DRAM ordinario: array separati con i propri decodificatori di fila e amplificatori di senso. Il controller può aprire una fila in una banca mentre legge da un\'altra. I gruppi bancari permettono di interleave accessi senza aspettare che i circuiti condivisi si riprendano.',
 'Mentre una riga in una banca viene aperta o chiusa, il chip può essere il trasferimento di dati da un altro, in modo che i pin di dati rimangano occupati. Un buon controller diffonde indirizzi consecutivi sulle banche per rendere possibile questo.',
 'Il parallelismo a livello bancario è il motivo per cui una memoria può tenere il passo con i suoi pin: ogni singolo passo è lento, ma molti di loro si sovrappongono.',
 [['GDDR6','16 banche per canale'],['Gruppi di banche','Gruppi che condividono alcuni circuiti'],['Buffer di riga','La fila aperta in ogni banca'],['Interleaving degli indirizzi','Diffondi gli indirizzi attraverso le banche']],
 [['Banks','16 per canale'],['Groups','4 gruppi bancari'],['Dimensione della riga','da 1 a 2 KB']],
 'Accedere alla stessa banca due volte di fila è molte volte più lento che alternarsi tra banche, quindi i controllori di memoria provano difficile non farlo mai.',
 [['dram-banks','La stessa idea in DRAM'],['dram-sense-amps','Ogni banca ha una propria'],['mc-scheduler','Picks banche per mantenere occupato']]);

deep('vram-chip','gddr-signalling',5,'Interfaccia ad alta velocità','Come i pin inviano miliardi di bit al secondo',
 'I circuiti che inviano e ricevono dati a 14 a 32 miliardi di bit al secondo su ogni pin.',
 'GDDR6X utilizza PAM4 (quattro livelli di tensione, quindi 2 bit per ogni cambiamento di segnale), e GDDR7 utilizza PAM3 (tre livelli).',
 'Ogni pin di dati invia simboli ad una velocità di diversi gigahertz, e il ricevitore li campiona nel mezzo di ogni simbolo. Prima dell\'uso, il chip e la GPU eseguire una sequenza di allenamento per trovare la migliore tempistica e tensione per ogni pin.',
 'pin più veloci significano più larghezza di banda dallo stesso numero di fili. Utilizzando più livelli di tensione raddoppia i dati su ogni filo, ma rende il segnale più sensibile al rumore.',
 [['GDDR6','da 14 a 24 Gbit/s per pin, 2 livelli'],['GDDR6X','PAM4: 4 livelli, circa 21 Gbit/s per pin'],['GDDR7','PAM3: 3 livelli, da 28 a 32+ Gbit/s per pin'],['Orologio WCK','Un orologio veloce che trasporta la tempistica dei dati']],
 [['GDDR6','fino a circa 24 Gbit/s per pin'],['GDDR6X','PAM4 segnalazione'],['GDDR7','PAM3 segnalazione']],
 'I quattro livelli di tensione di GDDR6X sono più vicini rispetto ai due livelli di segnalazione ordinaria, quindi il circuito ricevente deve distinguerli più precisamente e il segnale è più sensibile al rumore.',
 [['dram-io','La normale versione DRAM'],['mc-phy','La fine della GPU del link'],['vram-bus','I fili che i segnali viaggiano']]);

/* ---------------- Inside the GPU's memory controller ---------------- */
deep('memory-controller','mc-scheduler',4,'Scheduler delle richieste','Decide l\'ordine delle richieste di memoria',
 'Il circuito che riordina le richieste ai chip di memoria per tenerli occupati e tagliare in attesa.',
 'Le richieste arrivano dalla cache L2 in code, una per ogni canale di memoria. Il programmatore non li serve in ordine: una politica comune, “primo, primo arrivato”, preferisce le richieste a una riga che è già aperta, poi la più antica.',
 'Raggruppando legge insieme, batching scrive per evitare di cambiare direzione troppo spesso, e diffondendo le richieste attraverso le banche, ottiene molto più dati dalle stesse chip di una semplice coda sarebbe.',
 'La larghezza di banda di un chip di memoria è raggiunta solo se le richieste sono predisposte per soddisfare esso. Il programmatore è la parte che lo fa, e una buona può valere tanto quanto un chip più veloce.',
 [['FR-FCFS','Politica di primo livello, di primo livello e di primo livello'],['Lettura/scrittura in batch','Gruppi legge e scrive per evitare di commutare'],['Schedulazione dei conti bancari','Spreads accessi su banche'],['Gestione dei rifiuti','Slot rinfresco comandi in']],
 [['Queues','un insieme per canale'],['Policy','prima fila-hit, poi più vecchio'],['Goal','massimizzare la larghezza di banda, legato il ritardo']],
 'Girando l\'bus in giro dalla lettura alla scrittura rifiuti decine di cicli, quindi un controller raccoglie molti scritti e li invia insieme.',
 [['dram-control','Rafforzare le regole di tempistica del chip'],['gddr-banks','Cosa c\'è da fare'],['gpu-l2cache','Da dove provengono le richieste']]);

deep('memory-controller','mc-interleave',4,'Interleaving degli indirizzi','Spreads memoria in tutti i canali',
 'La mappatura che diffonde indirizzi consecutivi su tutti i canali di memoria, in modo da poter lavorare in parallelo.',
 'Lo spazio di indirizzamento della GPU è diviso in piccoli blocchi, per esempio da 256 byte. Una funzione di hash applicata ai bit dell’indirizzo li distribuisce fra i controller di memoria. La RTX 4090 dispone di 12 controller, uno per ciascun chip a 32 bit.',
 'Quando un programma legge un grande blocco di dati, ciascuno dei controllori fornisce una parte di esso allo stesso tempo, e la larghezza di banda totale è la somma di tutti loro. L\'hash arresta anche schemi sfortunati di indirizzi da tutto l\'atterraggio su un canale.',
 'Se gli indirizzi sono stati disposti semplicemente, la GPU potrebbe finire utilizzando solo uno dei 12 canali a volte. Interleaving rende l\'intero bus di memoria disponibile per ogni tipo di programma.',
 [['RTX 4090','12 controller di memoria di 32 bit'],['Indirizzo hashing','Miscelare bit di indirizzo per evitare macchie calde'],['Canale interleader','Uccelli alternativi tra i canali'],['Partizioni di memoria','Ogni controller ha una propria fetta L2']],
 [['Dimensione del manubrio','per esempio 256 byte'],['Controllers','da 6 a 12 o più'],['Effect','all channels used in parallel']],
 'Su molte GPU, ogni controller di memoria è abbinato con la propria fetta della cache L2, quindi la cache di un pezzo e la sua memoria sono sulla stessa parte del chip.',
 [['vram-bus','I fili si diffonde il carico sopra'],['gpu-l2cache','Ogni fetta è accoppiata con un controller'],['mc-scheduler','Funziona su ogni canale']]);

deep('memory-controller','mc-phy',4,'PHY e calibrazione del collegamento','Il circuito analogico che parla ai chip di memoria',
 'I circuiti di interfaccia ad alta velocità che guidano i fili alla memoria, e sintonizzarli per il miglior tempismo.',
 'Per ogni pin di dati, il PHY ha un driver, un ricevitore, linee di ritardo e equalizzazione. Ogni controller di memoria ha uno, al bordo del chip, accanto ai pin che portano ai chip di memoria.',
 'Quando la scheda si alimenta, e di tanto in tanto dopo, il PHY esegue una routine di allenamento, invia modelli di prova e regola il ritardo e la tensione di ogni pin fino a quando i dati sono affidabili, tenendo conto delle lunghezze delle tracce, della temperatura e del chip.',
 'A decine di gigabit al secondo, ogni pin si comporta in modo diverso. L\'allenamento rende centinaia di pin d\'accordo su dove ogni bit inizia, ed è per questo che una memoria overclock può essere instabile.',
 [['Scrivere livellamento','Allinea i dati con l\'orologio al chip'],['Leggi la formazione','Trova il momento migliore per provare ogni bit'],['Equalization','Pulisce il segnale degradato'],['Terminazione on-die','Interrompe i riflessi del segnale']],
 [['Per pin','driver, ricevitore, ritardo e equalizzatore'],['Training','all’avvio e a intervalli regolari'],['Tunes','temporizzazione e tensione di ciascun pin']],
 'Quella pausa quando una scheda grafica gira per la prima volta sullo schermo è in parte il PHY allenare le connessioni di memoria, in modo che miliardi di bit al secondo arrivino intatti.',
 [['dram-io','La fine del chip del link'],['vram-bus','I fili che guida'],['gddr-signalling','I segnali che gestisce']]);

deep('memory-controller','mc-ecc',4,'Protezione degli errori','Rileva e corregge gli errori nei dati memorizzati e trasferiti',
 'I circuiti che aggiungono i bit di controllo ai dati, in modo che gli errori sui fili o nei chip possono essere rilevati e fissati.',
 'GDDR6 aggiunge un CRC (codice di rilevamento dell\'error) ai dati sull\'bus; se un trasferimento è danneggiato, il controller semplicemente lo invia di nuovo. HBM e GPU data-centre utilizzano anche ECC (codice di correzione dell\'error) sui dati memorizzati, con alcuni bit extra per parola.',
 'Quando il controller scrive i dati, calcola e memorizza i bit di controllo. Quando legge, li ricompute. Un errore significa un errore: un singolo bit ribaltato può essere corretto sul posto, e uno più grande è segnalato.',
 'A queste velocità e densità, un piccolo numero di bit è sbagliato di tanto in tanto, proteggendo i dati rende affidabili i calcoli lunghi e la formazione AI.',
 [['GDDR6 EDC','Rilevamento di errori CRC sul link'],['HBM ECC','Correzione di errore sui dati memorizzati'],['GPU del centro dati NVIDIA','Memoria ECC su per impostazione predefinita'],['SECDED','Rilevamento del doppio-errore']],
 [['Collegamento GDDR6','CRC-8 con riprovazione'],['ECC','singolo bit corretto, rilevamento a doppio bit'],['Cost','a few extra bits per word']],
 'I raggi cosmici possono capovolgere un po\' di memoria: su un grande ammasso di GPU, un tal capo accade spesso che l\'ECC valga il suo costo.',
 [['dram-io','L\'estremità del chip del link'],['vram-hbm','Utilizza ECC'],['dram','ECC viene utilizzato anche sul server DRAM']]);

/* ---------------- Inside the display outputs ---------------- */
deep('display-outputs','disp-scanout',4,'Motore di scansione video','Legge l\'immagine finita e lo alimenta allo schermo',
 'Il circuito che legge il frame da VRAM, linea per linea, e lo trasforma in un flusso di pixel.',
 'Il motore di visualizzazione legge il buffer di cornice esattamente la velocità di aggiornamento dello schermo (ad esempio 144 volte al secondo), riga per riga. Sul modo in cui può scalare l\'immagine, applicare la correzione del colore e gamma, e mescolare sovrapposizioni come il puntatore del mouse.',
 'Per ogni fotogramma, si ritaglia milioni di pixel in ordine e aggiunge gli intervalli di sbiancamento che lo schermo si aspetta. Con frequenza di aggiornamento variabile (G-SYNC, FreeSync), attende che il nuovo frame sia pronto, invece di attaccare a un tempo fisso.',
 'Lo schermo ha bisogno di un flusso continuo di pixel a ritmo fisso. Un motore separato, con un piccolo buffer, continua a funzionare anche mentre le unità di calcolo sono occupate.',
 [['NVIDIA G-SYNC','Tasso di aggiornamento variabile'],['AMD FreeSync','Tasso di aggiornamento variabile'],['VESA Adaptive-Sync','Lo standard aperto dietro di loro'],['Cursore hardware','Un overlay disegnato dal motore di visualizzazione']],
 [['Reads','il frame buffer in VRAM'],['Rate','il tasso di aggiornamento (da 60 a 360 Hz)'],['Data','per 4K a 144 Hz, circa 30 Gbit/s']],
 'Uno schermo 4K a 144 Hz ha bisogno del motore di visualizzazione per leggere circa 1,2 miliardi di pixel ogni secondo, senza mai mancare uno.',
 [['vram','Dove il telaio è memorizzato'],['disp-encoder','Dove i pixel vanno avanti'],['monitor-controller','La fine dello schermo della catena']]);

deep('display-outputs','disp-encoder',4,'Codificatore e PHY del collegamento','Imballa i pixel per il cavo e li invia ad alta velocità',
 'Il circuito che trasforma il pixel stream nel segnale HDMI o DisplayPort.',
 'Per HDMI 2.1 si imballano pixel in pacchetti FRL inviati su quattro corsie fino a 12 Gbit/s ciascuno (48 Gbit/s in tutti). Per DisplayPort si formano pacchetti su 4 corsie a 8.1 Gbit/s (HBR3) o fino a 20 Gbit/s (UHBR20), 80 Gbit/s in tutti. Può applicare la compressione Display Stream (DSC) per adattarsi ad alte risoluzioni nel link.',
 'Aggiunge la protezione degli errori, codifica i bit per il filo (così il ricevitore può recuperare l\'orologio), e guida le coppie differenziali. Con DSC, compressa ogni frame circa 3 a 1 senza perdita visibile.',
 'Un\'immagine 4K 240 Hz avrebbe bisogno di più larghezza di banda di qualsiasi cavo offre non compresso. Il lavoro dell\'encoder è quello di adattarlo, in modo che il cavo e lo schermo supportano i limiti dell\'altro.',
 [['HDMI 2.1 FRL','Fino a 48 Gbit/s'],['DisplayPort 1.4 (HBR3)','Circa 32 Gbit/s'],['DisplayPort 2.1 (UHBR20)','80 Gbit/s'],['VESA DSC','Circa 3:1 compressione visivamente senza perdita']],
 [['HDMI 2.1','48 Gbit/s'],['DP 1.4','32.4 Gbit/s'],['DP 2.1','80 Gbit/s']],
 'Display Stream Compression funziona su piccoli gruppi di linee, con solo una linea o due di ritardo, quindi non aggiunge ritardo notevole.',
 [['disp-scanout','Fornisce i pixel'],['disp-ports','I connettori e cosa segnalano'],['display-outputs','Le uscite nel suo insieme']]);

deep('display-outputs','disp-ports',4,'Connettori, EDID e hot-plug','Le prese, e come la carta impara ciò che è collegato',
 'I connettori, più il piccolo canale laterale che la scheda utilizza per chiedere allo schermo ciò che può mostrare.',
 'Oltre ai dati principali, ogni cavo ha un piccolo canale laterale (DDC su HDMI, AUX su DisplayPort) e un cavo hot-plug.',
 'Quando si collega un monitor, il filo hot-plug segnala la scheda. La scheda legge EDID dello schermo (una piccola tabella che elenca le sue risoluzioni, i tassi di aggiornamento e i formati di colore) attraverso il canale laterale, e sceglie una modalità che entrambi i lati supportano.',
 'Questo è il motivo per cui un nuovo monitor funziona di solito nel momento in cui è collegato: dice alla scheda ciò che può fare, in modo che nessuno deve digitare le impostazioni.',
 [['EDID','Una tabella nel monitor che descrive le sue modalità'],['HDCP','Copia protezione negoziata sul link'],['Canale DDC / AUX','I canali laterali utilizzati per leggere EDID'],['DisplayID','Un formato più nuovo e flessibile di EDID']],
 [['Dimensioni EDID','128 byte più estensioni'],['Canale laterale','I²C (HDMI) o AUX (DisplayPort)'],['Hot-plug','detected by a voltage on a pin']],
 'L\'EDID di un monitor è solo un tavolo da 128 byte, ed è il motivo per cui un EDID sbagliato o danneggiato può fare uno schermo mostrare solo un\'immagine a bassa risoluzione.',
 [['display-outputs','Le uscite nel suo insieme'],['monitor-ports','L\'altra estremità del cavo'],['spd-bus','Un\'idea simile: leggere un tavolino su un bus lento']]);

/* the two parts here that are themselves drawn as scenes */
N['sm-cores'].scene = 'fma';
N['vram-chip'].scene = 'gddr';
