/* ==========================================================
   data/devices-inside.js
   The parts inside each input and output device (level 3). Each device in
   data/devices.js has a scene of the same name in scenes/devices.js that draws
   these parts. Edit the text here, then run: node build/build.mjs
   ========================================================== */
function inside(parent, id, name, tip, short, what, does, why, ex, specs, fact, rel){
  def(id, {name:name, parent:parent, level:3, levelLabel:'Componenti interni', tip:tip, short:short, what:what, does:does, why:why, ex:ex, specs:specs, fact:fact, rel:rel});
}

/* ---------------- Inside the microphone (a USB condenser mic) ---------------- */
inside('mic','mic-capsule','Capsula','Una sottile membrana che vibra con il suono',
 'Una membrana molto sottile (il diaframma) di fronte a una piastra metallica fissa.',
 'In un microfono condensatore la capsula è un piccolo condensatore. Un piatto è il diaframma, una membrana più sottile di un capello, rivestito di metallo. L\'altro è una piastra rigida una frazione di un millimetro dietro di esso. Una piccola tensione mantiene le due piastre caricate.',
 'Il suono è un\'onda di pressione dell\'aria che cambia, spinge il diaframma avanti e indietro, che cambia il divario nella piastra posteriore. Un divario più piccolo significa più capacità, quindi la tensione tra le piastre aumenta e cade in passo con il suono: una copia elettrica dell\'onda.',
 'Poiché il diaframma è così leggero, segue anche suoni svenduti e ad alta pressione da vicino. Ecco perché i microfoni condensatori sono sensibili e dettagliati, e perché sono utilizzati per voci e registrazioni in studio.',
 [['Capsula di grande diametro','Caldo, voci dettagliate in studio mics'],['Capsula di Electret','Una capsula precaricata in computer portatili e telefoni'],['Microfono MEMS','Una capsula incisa in un chip di silicio']],
 [['Diaphragm','alcuni micron spessi, rivestiti in metallo'],['Gap to backplate','da 20 a 50 micrometri'],['Signal','only a few millivolts']],
 'Per i suoni più tranquilli si può sentire, il tuo timpano si muove di meno della larghezza di un atomo; un buon microfono è costruito per rispondere a movimenti quasi piccoli.',
 [['mic-preamp','Aumenta il piccolo segnale della capsula'],['speaker-cone','Funziona il modo opposto: una membrana mobile rende il suono']]);

inside('mic','mic-preamp','Preamplificatore','Aumenta il segnale piccolo in modo che non è perso nel rumore',
 'Un piccolo amplificatore che rende il segnale molto debole della capsula abbastanza forte da lavorare con.',
 'Un chip amplificatore a basso rumore sulla scheda del microfono, posizionato proprio accanto alla capsula. In un microfono condensatore converte anche l\'impedenza molto alta della capsula a quella bassa, in modo che il segnale possa viaggiare lungo i fili.',
 'Prende la piccola tensione dalla capsula e lo rende molte volte più grande, aggiungendo il minimo rumore elettrico possibile. È alimentato dallo stesso cavo USB (o dalla potenza fantasma su un microfono di studio).',
 'Il segnale della capsula è così debole che qualsiasi rumore raccolto lungo la strada lo annegherebbe. Amplificarlo presto, prima che vada ovunque, mantiene le voci pulite.',
 [['Convertitore di impedenza FET','La prima fase nella maggior parte dei mics condensatori'],['Fase di guadagno Op-amp','Imposta il volume del microfono'],['Potere fantasma','48 V fornitura di microfoni a condensatore in studio']],
 [['Gain','spesso da 20 a 40 dB nel microfono stesso'],['Noise','il più tranquillo, meglio il microfono'],['Potenza','da USB, o 48 V potenza fantasma']],
 'Il rumore di un buon preamplificatore microfono è così basso che è limitato dal movimento casuale di elettroni nei componenti stessi.',
 [['mic-capsule','Da dove proviene il segnale'],['mic-adc','Trasforma il segnale amplificato in numeri']]);

inside('mic','mic-adc','ADC','Convertitore analogico-digitale: trasforma la tensione in numeri',
 'Un convertitore analogico-digitale misura il segnale migliaia di volte al secondo e registra ogni misura come numero.',
 'L\'ADC è un chip (spesso integrato nello stesso controller USB in un microfono USB) che guarda la tensione amplificata molte volte al secondo e scrive il suo valore come numero binario.',
 'Un\'impostazione tipica è di 48.000 misurazioni al secondo (la frequenza del campione), ciascuna conservata con 16 o 24 bit (la profondità del bit).',
 'I computer possono funzionare solo con i numeri. L\'ADC è il passo in cui il suono del mondo reale diventa dati che possono essere memorizzati, inviati su Internet e trattati dal software.',
 [['44,1 kHz, 16 bit','Audio di qualità CD'],['48 kHz, 24 bit','Comune per video e registrazione'],['96 kHz e su','Audio in studio ad alta risoluzione']],
 [['Tasso di campionamento','44,100 o 48,000 campioni al secondo'],['Profondità del bit','16 o 24 bit per campione'],['Chiamata anche','Convertitore A/D']],
 'Per catturare un suono, l\'ADC deve provare più di due volte la sua frequenza più alta. Gli esseri umani ascoltano fino a circa 20 kHz, motivo per cui l\'audio viene campionato a 44,1 o 48 kHz.',
 [['mic-preamp','Fornisce il segnale che misura'],['mic-usb','Invia i numeri al computer'],['speaker-dac','La conversione inversa, i numeri di nuovo a una tensione']]);

inside('mic','mic-usb','Interfaccia USB','Invia l\'audio digitale al computer',
 'Il controller USB e il connettore che inviano l\'audio digitale al computer e alimentano il microfono.',
 'Un piccolo chip di controllo i numeri di ADC in pacchetti audio USB. Il connettore USB trasporta quei pacchetti al computer e riporta anche 5 V di potenza al microfono.',
 'Per il computer, il microfono sembra un dispositivo audio USB standard, quindi non è necessario alcun driver speciale. Il sistema operativo legge i pacchetti e porta il suono a qualsiasi applicazione è la registrazione.',
 'USB rende un microfono plug-and-play, e consente a un singolo cavo di trasportare sia l\'audio fuori che l\'alimentazione in.',
 [['Classe audio USB','Lo standard che consente a qualsiasi computer di utilizzare il microfono'],['Microfono USB-C','La stessa idea con un connettore più nuovo'],['Microfono Bluetooth','Invia i pacchetti per radio invece di un cavo']],
 [['Standard','Classe audio USB (non è necessario alcun driver)'],['Potenza','5 V dalla porta USB'],['Data','48,000 campioni al secondo per canale']],
 'Molti microfoni USB sono limitati dall\'elettronica, non dalla capsula: un convertitore economico può sprecare la qualità di una capsula eccellente.',
 [['usb','La porta in cui si collega'],['mic-adc','Da dove vengono i numeri'],['io','Dove il cavo finisce nel computer']]);

/* ---------------- Inside the speakers (a powered USB speaker) ---------------- */
inside('speakers','speaker-dac','DAC','Convertitore digitale-analogico: trasforma i numeri in una tensione',
 'Un convertitore digitale-analogico trasforma il flusso di numeri che descrive il suono di nuovo in una tensione in continuo cambiamento.',
 'Il DAC è un chip che riceve l\'audio digitale (da USB, o dal chip audio del computer) e produce una piccola tensione analogica che copia l\'onda audio originale.',
 'Ogni campione, 44,100 o 48,000 volte al secondo, imposta la tensione di uscita al valore di quel numero. Un filtro leviga i passaggi in un\'onda continua, pronta per essere amplificata.',
 'Gli altoparlanti si muovono in risposta a una tensione, non ai numeri. La qualità del DAC decide quanto fedelmente la registrazione digitale è tornata a suonare.',
 [['Cavo USB DAC','All\'interno dell\'altoparlante, quindi il cavo trasporta solo i dati'],['Scheda madre audio codec','Il DAC sui jack audio del computer'],['DAC esterno','Una scatola separata per un suono migliore']],
 [['Ingresso','audio digitale (USB o I2S)'],['Uscita','una piccola tensione analogica (circa 1 a 2 V)'],['Tasso di campionamento','44,100 a 192,000 campioni al secondo']],
 'Un chip DAC può essere solo un paio di millimetri attraverso, ma trasforma decine di migliaia di numeri al secondo in un\'onda sonora continua.',
 [['speaker-amp','Rafforza l’output del DAC'],['mic-adc','La conversione inversa, la tensione ai numeri'],['audio','I jack audio del computer hanno anche un DAC']]);

inside('speakers','speaker-amp','Amplificatore','Rende il segnale abbastanza forte da spostare il cono',
 'Rende il piccolo segnale del DAC abbastanza forte da spingere la bobina e il cono.',
 'La maggior parte dei diffusori utilizza un amplificatore di classe D, che accende e spegne le uscite molto velocemente, quindi spreca poca energia come calore.',
 'Copia la forma del piccolo segnale di ingresso su una corrente molto più forte, sufficiente per guidare la bobina vocale. I diffusori desktop utilizzano pochi watt; un altoparlante domestico può utilizzare oltre 100 W.',
 'L’uscita del DAC non ha quasi nessuna potenza: non poteva muovere un cono da solo. Senza l’amplificatore, non ci sarebbe alcun suono udibile.',
 [['Amplificatore di classe D','Efficiente, comune nei diffusori piccoli e USB'],['Amplificatore classe-AB','Suono più caldo, più caldo, in alcuni diffusori hi-fi'],['Amplificatore per cuffie','Una piccola versione per le cuffie']],
 [['Potenza','alcuni watt a oltre 100 W'],['Types','Classe D (efficiente) o Class-AB'],['Supply','5 V da USB, o un adattatore a parete']],
 'Un amplificatore di classe-D si accende e spegne centinaia di migliaia di volte al secondo; la bobina è troppo lenta per seguire l\'interruttore, quindi risponde solo alla media, che è il suono.',
 [['speaker-dac','Fornisce il segnale che rafforza'],['speaker-coil','Riceve la corrente forte'],['psu','Un alimentatore più grande della stessa idea']]);

inside('speakers','speaker-magnet','Magnete','Un magnete permanente la bobina spinge contro',
 'Un forte magnete permanente che imposta il campo magnetico in cui si trova la bobina vocale.',
 'Un anello o un disco di ferrite o neodimio, tenuto tra piastre metalliche che guidano il suo campo in uno stretto divario.',
 'Il campo del magnete non cambia mai. Quando la corrente scorre attraverso la bobina, la bobina diventa un elettromagnete e viene spinto o tirato dal campo fisso, prima in un modo, poi l\'altro.',
 'Un magnete più forte dà più forza per la stessa corrente, quindi un altoparlante diventa più forte e più efficiente. I magneti in neodimio sono più forti e più leggeri, motivo per cui sono utilizzati in piccoli altoparlanti e cuffie.',
 [['Magnete (ceramica)','Economico e pesante, nella maggior parte dei diffusori'],['Magnete in neoprene','Molto forte e leggero, in cuffie e piccoli altoparlanti'],['Schermatura magnetica','Un secondo magnete che cancella il campo randagi vicino agli schermi']],
 [['Material','ferrite or neodymium'],['Campo nel vuoto','circa 1 tesla'],['Weight','da pochi grammi a diversi chilogrammi']],
 'I vecchi monitor CRT potrebbero essere scoloriti da un magnete di altoparlante posizionato troppo vicino, motivo per cui gli altoparlanti per computer sono stati spesso costruiti con schermatura magnetica.',
 [['speaker-coil','Si siede nel campo del magnete'],['hdd-head','Un\'altra parte che si basa sul magnetismo']]);

inside('speakers','speaker-coil','Bobina mobile','Una bobina di filo che si muove nel campo magnetico',
 'Una leggera bobina di filo, attaccata al cono, che si muove avanti e indietro quando la corrente audio scorre attraverso di esso.',
 'Poche decine di giri di ferita di filo molto sottile su un tubo di carta o di plastica, sospeso nel gap del magnete in modo da poter scivolare liberamente.',
 'La corrente dell\'amplificatore rende la bobina un elettromagnete, la sua forza contro il magnete fisso spinge la bobina in avanti e la tira indietro, seguendo la forma dell\'onda sonora, e prende il cono con esso.',
 'Questo è dove l\'elettricità diventa movimento. La bobina deve essere leggera, in modo da poter iniziare e fermare migliaia di volte al secondo, e deve rimanere fresco mentre lo fa.',
 [['Bobina di rame','La scelta abituale'],['Bobina di alluminio','Più leggero, usato in alcuni tweeter'],['Bobina doppia voce','Due bobine su un cono, in alcuni subwoofer']],
 [['Wire','rame o alluminio, circa sottile come capelli'],['Impedance','comunemente 4 o 8 ohm'],['Movement','usually less than a centimetre']],
 'Lo stesso principio scorre invertito in un microfono dinamico: il suono muove una bobina attraverso un campo magnetico e produce una piccola corrente.',
 [['speaker-magnet','Fornisce il campo in cui si muove'],['speaker-cone','Porta il movimento della bobina nell\'aria'],['speaker-amp','Fornisce la sua corrente']]);

inside('speakers','speaker-cone','Cono','La superficie mobile che spinge l\'aria',
 'Un cono leggero e rigido che si muove con la bobina e spinge sull\'aria per fare onde sonore.',
 'Un diaframma a forma di cono di carta, plastica o metallo, tenuto al suo bordo da un anello flessibile (il surround) e vicino alla sua punta da un disco ondulato (il ragno), in modo che possa solo muoversi avanti e indietro.',
 'Mentre la bobina muove il cono dentro e fuori, il cono stringe e allunga l\'aria di fronte a esso. Quel modello di alta e bassa pressione si diffonde come le onde sonore il vostro orecchio raccoglie.',
 'Un cono più grande muove più aria e può fare il basso più profondo; un piccolo si muove più velocemente e si adatta ad alte note. Ecco perché molti diffusori usano diverse dimensioni: un woofer per il basso e un tweeter per il treble.',
 [['Woofer','Un grande cono per note basse'],['Tweeter','Una piccola cupola per note alte'],['Autista a gamma completa','Un cono per tutto, in piccoli altoparlanti desktop']],
 [['Material','carta, plastica o metallo'],['Size','circa 2 cm (tweeter) a oltre 30 cm (woofer)'],['Movement','avanti e indietro, in passo con la bobina']],
 'Una nota di basso di 50 Hz rende il cono muoversi avanti e indietro 50 volte al secondo; una nota 20 volte più alto lo muove 20 volte più spesso, ma da una distanza molto più piccola.',
 [['speaker-coil','Muove il cono'],['mic-capsule','La membrana di un microfono è la stessa idea inversa'],['audio','Il suono arriva dall\'uscita audio del computer']]);

/* ---------------- Inside the monitor (an LCD) ---------------- */
inside('monitor','monitor-panel','Pannello LCD','Milioni di piccole persiane che fanno passare il retro',
 'Una pila di strati sottili in cui ogni pixel è un piccolo otturatore liquido-cristallo con un filtro rosso, verde o blu.',
 'Il pannello è un panino: un polarizzatore posteriore, uno strato di vetro di transistor a film sottile, uno strato di cristallo liquido, un filtro a colori con strisce rosse, verdi e blu, e un polarizzatore anteriore.',
 'Un transistor imposta una tensione su ogni subpixel. La tensione ruota il cristallo liquido, che cambia quanto della luce polarizzata del retro può passare attraverso il polarizzatore anteriore.',
 'Il pannello decide la nitidezza dell’immagine (risoluzione), quanto velocemente si aggiorna (tasso fresco), e quanto siano buoni i colori e gli angoli di visione. IPS, VA e TN sono tre modi per organizzare il cristallo liquido.',
 [['Pannello IPS','Colori accurati e ampi angoli di visione'],['Pannello VA','Neri profondi e alto contrasto'],['Pannello TN','Molto veloce, ma angoli di visione più stretti'],['Pannello OLED','Nessun retroilluminazione: ogni pixel rende la propria luce']],
 [['Resolution','1920 × 1080 (Full HD) a 3840 × 2160 (4K)'],['Tasso di rifrazione','60 a 240 Hz'],['Subpixels','più di 6 milioni su uno schermo Full HD']],
 'Uno schermo 4K ha circa 8,3 milioni di pixel, quindi ha quasi 25 milioni di piccoli subpixel colorati, ciascuno con il proprio transistor.',
 [['monitor-backlight','Fornisce la luce i filtri del pannello'],['monitor-controller','Indica ad ogni pixel cosa mostrare'],['gpu','Crea l\'immagine che visualizza il pannello']]);

inside('monitor','monitor-backlight','Retroilluminazione','LED bianchi la cui luce filtra il pannello',
 'Una fonte di luce dietro il pannello: righe di LED bianchi e un piatto che diffonde la loro luce uniformemente.',
 'La maggior parte dei monitor ha una striscia di LED bianchi lungo un bordo, di fronte a una chiara guida di luce di plastica che diffonde la luce su tutto lo schermo, con fogli di diffusore perfino fuori.',
 'I LED brillano tutto il tempo alla luminosità impostata. Lo strato liquido-cristallo di fronte decide solo quanto di quella luce ogni pixel consente di passare, che è il modo in cui un pixel nero è fatto: bloccando quanto più luce possibile.',
 'Il retroilluminazione imposta la luminosità dello schermo, e quanto bene può dim decide quanto profondo i neri guardano in una stanza buia.',
 [['LED illuminato da bordo','LED lungo il bordo: sottile ed economico'],['Dimmer locale a luce diretta','Zone LED dietro lo schermo: migliore contrasto'],['Mini-LED','Migliaia di piccoli LED in molte zone']],
 [['Fonte di luce','lED bianchi (o mini-LED)'],['Brightness','circa 250 a 1.000 lendini'],['Dimming','schermo intero, o molte zone']],
 'Uno schermo che mostra solo il nero ancora brilla dolcemente sulla maggior parte dei monitor LCD, perché un cristallo liquido non può bloccare ogni ultimo bit del retroilluminazione.',
 [['monitor-panel','Filtri la luce che fa'],['monitor-power','Fornisce la corrente costante di cui i LED hanno bisogno']]);

inside('monitor','monitor-controller','Scheda di controllo','Trasforma l\'immagine in entrata in segnali di pannello',
 'La scheda di circuito che riceve il segnale video, lo scala alla risoluzione del pannello e guida il pannello.',
 'Il scaler riceve il video, regola la luminosità, il colore e il contrasto, disegna il menu a schermo e, se necessario, ridimensiona l\'immagine. Il regolatore di temporizzazione invia il risultato a file e colonne chip driver lungo i bordi del pannello.',
 'Si legge il frame del flusso video per frame e dice ad ogni riga subpixel per riga quale tensione tenere, 60 o più volte al secondo. I pulsanti sul monitor e il menu delle impostazioni sono letti da questa scheda troppo.',
 'Questa scheda è il motivo per cui un monitor può accettare diversi tipi di input e ancora riempire il suo schermo: converte ciò che arriva esattamente ciò che il pannello ha bisogno.',
 [['Scaler','Ridimensiona le immagini per adattarsi al pannello'],['Regolatore di temporizzazione (T-con)','Guida i chip di riga e colonna del pannello'],['Display a schermo','Il menu disegnato dalla tavola stessa']],
 [['Job','ricevere, scalare, correggere il colore, guidare il pannello'],['Ingressi','HDMI, DisplayPort, USB-C'],['Updates','da 60 a 240 volte al secondo']],
 'Quando uno schermo mostra un\'immagine che non è la sua risoluzione nativa, lo scalatore in questa scheda lo sfoca leggermente: deve indovinare i pixel mancanti.',
 [['monitor-ports','Dove arriva l\'immagine'],['monitor-panel','Che cosa guida'],['gpu','Invia l\'immagine che riceve']]);

inside('monitor','monitor-power','Scheda di alimentazione','Trasforma l\'alimentazione dei principali nelle basse tensioni all\'interno',
 'La scheda che converte l\'alimentazione della parete nella bassa tensione di CC l\'elettronica e la necessità di retroilluminazione.',
 'Un piccolo alimentatore a commutazione: un rettificatore, un trasformatore e un regolatore, come una versione più piccola del proprio alimentatore del computer.',
 'Si trasforma da 100 a 240 V AC in alcune basse tensioni DC: una fornitura costante per l\'elettronica, e una corrente controllata per il retroilluminazione LED.',
 'Quasi tutta la potenza di un monitor va al retroilluminazione, motivo per cui la riduzione della luminosità consente di risparmiare energia.',
 [['Scheda di alimentazione integrata','Nella maggior parte dei monitor'],['Adattatore di alimentazione esterno','Un mattone di potenza sul cavo'],['Monitor portatile','Alimentato dal cavo USB-C da un portatile']],
 [['Ingresso','100 a 240 V AC'],['Uscita','alcune basse tensioni DC'],['Potenza','da 15 a 60 W per un monitor tipico']],
 'Girare la luminosità di un monitor da pieno a metà può tagliare il suo uso di potenza di una grande frazione, perché il retroilluminazione sta facendo quasi tutto il lavoro.',
 [['monitor-backlight','Alimenta i LED'],['psu','L\'alimentazione elettrica del computer']]);

inside('monitor','monitor-ports','Ingressi video','Connettori HDMI e DisplayPort che portano l\'immagine in',
 'Le prese sul retro dove il cavo video dal computer si collega.',
 'HDMI, DisplayPort e prese USB-C collegate alla scheda del controller. Ciascuno porta l\'immagine come dati digitali, una cornice dopo l\'altra, e molti anche portare il suono.',
 'Il cavo porta i pixel di ogni frame, in ordine, dalla scheda grafica del computer. La scheda controller li decodifica e li passa al pannello.',
 'Il tipo di porta limita la risoluzione e la velocità di aggiornamento che il monitor può mostrare: un vecchio cavo può gestire solo 4K a 30 Hz invece di 60 o più.',
 [['HDMI','Comune su TV e monitor; porta anche il suono'],['DisplayPort','Popolare per i monitor di gioco ad alta frequenza'],['USB-C (modalità alt PS)','Immagine, potenza e dati in un unico cavo']],
 [['HDMI 2.1','fino a 48 Gbit/s'],['DisplayPort 1.4','circa 32 Gbit/s'],['Sends','pixel digitali per ogni fotogramma']],
 'Un\'immagine 4K a 60 fotogrammi al secondo è di circa 12 gigabit di dati ogni secondo, prima che il cavo aggiunge extra per il controllo del suono e degli errori.',
 [['display-outputs','Le prese corrispondenti sul computer'],['gpu','Dove si fa l\'immagine'],['monitor-controller','Riceve il segnale']]);

/* ---------------- Inside the keyboard ---------------- */
inside('keyboard','kb-keys','Tasti e interruttori','Ogni chiave è un interruttore che si chiude quando viene premuto',
 'Un portachiavi su un interruttore a molla, premendolo chiude un contatto elettrico.',
 'Ogni chiave ha una chiave di plastica su un piccolo interruttore. In una tastiera meccanica l\'interruttore è un pistone, una molla e due contatti metallici. In una tastiera a membrana più economica, una cupola di gomma crolla quando premuto e tocca il circuito sotto. I computer portatili utilizzano meccanismi di forbici sottili.',
 'Quando si preme una chiave, lo stantuffo scende contro la molla, e ad un certo punto (il punto di azionamento) i contatti toccano e chiudono un circuito.',
 'L\'interruttore decide come una tastiera si sente e suona: quanto si preme, quanto lontano, se si fa clic.',
 [['Cherry MX','Un noto commutatore meccanico'],['Fascio di gomma','Comune nelle tastiere di ufficio'],['Interruttore di forbici','Tasti sottili, trovati su computer portatili']],
 [['Forza d\'azione','da 45 a 60 g per molti interruttori meccanici'],['Travel','circa 4 mm in un interruttore meccanico'],['Lifetime','tens of millions of presses']],
 'Alcuni interruttori meccanici sono valutati per 50 a 100 milioni di tasti, abbastanza da digitare per decenni.',
 [['kb-matrix','Dove ogni interruttore è collegato'],['mouse-buttons','I pulsanti sono la stessa idea: un interruttore che chiude']]);

inside('keyboard','kb-matrix','Matrice di commutazione','Righe e colonne che identificano quale chiave è stato premuto',
 'La scheda di circuito che collega ogni chiave in una griglia di righe e colonne.',
 'Invece di un filo per chiave, le chiavi sono cablate in una griglia: un filo per ogni riga, uno per ogni colonna, e una chiave seduta ad ogni incrocio. Una tastiera full-size con circa 100 chiavi ha bisogno solo di poche decine di fili in questo modo.',
 'Il controller invia un segnale giù una riga alla volta e ascolta tutte le colonne. Un segnale di ritorno su una colonna significa che la chiave in quella riga e la colonna viene premuto.',
 'La matrice è il motivo per cui una tastiera può essere a buon mercato, sottile e affidabile: ha bisogno di molto meno fili e pin di una linea per chiave sarebbe.',
 [['Foglio di membrana','Tracce conduttive stampate su film plastici'],['PCB con diodi','Una scheda di circuito utilizzata nelle tastiere meccaniche'],['Prese a caldo-swap','Lasciare cambiare interruttori senza saldatura']],
 [['Layout','righe × colonne, per esempio circa 6 × 18'],['Diodes','uno per chiave, per fermare il fantasma'],['Scan','una fila alla volta, centinaia di volte al secondo']],
 'Le tastiere a buon mercato possono non registrare alcune combinazioni di tre chiavi. Questo è il problema di "ghosting" della matrice, che i diodi su una buona tastiera risolvono.',
 [['kb-keys','Gli interruttori si collegano'],['kb-controller','Scansiona la riga per riga']]);

inside('keyboard','kb-controller','Controller','Un piccolo processore che esegue la scansione delle chiavi',
 'Un piccolo microcontrollore che esegue la scansione della matrice, filtra il rimbalzo e segnala le chiavi premete.',
 'Un microcontrollore (un piccolo computer completo su un chip) si trova sulla scheda del circuito della tastiera. Esegue un programma fisso che non smette mai di scansionare la matrice.',
 'Esegue la scansione di tutte le righe e colonne centinaia o migliaia di volte al secondo, ignora il flickering quando un commutatore tocca prima (debouncing), guarda ogni tasto premuto in una tabella, e invia l\'elenco delle chiavi pressate al computer.',
 'È ciò che trasforma i segnali da una griglia di interruttori in codici chiave significativi, e decide quanto velocemente e quante presse simultanee sono riportate.',
 [['1000 Hz inquinante','Una velocità di scansione rapida per tastiere di gioco'],['Firmware programmabile','Consente di rimappare le chiavi e fare macro'],['Controller wireless','Gestisce anche la radio']],
 [['Type','Microcontroller a 8 bit o a 32 bit'],['Tasso di scansione','comunemente 1000 volte al secondo'],['Job','scansione, debounce, mappa chiavi, rapporto all\'host']],
 'Quando una tastiera è “n-key rollover”, il suo controller è abbastanza veloce e intelligente da segnalare ogni chiave trattenuta contemporaneamente.',
 [['kb-matrix','Cosa esegue'],['kb-usb','Come si riferisce al computer'],['cpu','Un processore più grande dello stesso tipo']]);

inside('keyboard','kb-usb','Interfaccia USB','Invia presse chiave al computer',
 'Il cavo e il connettore che trasportano le presse chiave al computer e alimentano la tastiera.',
 'Un cavo USB collega il controller al computer. La tastiera è un dispositivo standard “HID” (dispositivo di interfaccia umana), quindi qualsiasi sistema operativo sa già come parlare con esso. Le tastiere wireless utilizzano una radio Bluetooth o 2.4 GHz.',
 'Ogni volta che il set di tasti premuto cambia, il controller invia un breve rapporto al computer. Il sistema operativo legge quali chiavi sono giù e li passa all\'app in cui si sta digitando. Il cavo fornisce anche 5 V di potenza.',
 'Un\'interfaccia standard è il motivo per cui una tastiera funziona nel momento in cui lo si collega, su qualsiasi computer, senza installare nulla.',
 [['USB HID','Lo standard per tastiere, mouse e gamepad'],['Tastiera Bluetooth','Le stesse relazioni inviate via radio'],['PS/2','Un connettore tastiera più vecchio']],
 [['Standard','Classe HID USB'],['Potenza','5 V dalla porta USB'],['Report','fino a 6 chiavi contemporaneamente, o più in modalità rollover n-key']],
 'Un rapporto di base della tastiera USB contiene solo sei codici chiave alla volta, motivo per cui premendo più di sei chiavi contemporaneamente potrebbe essere ignorato.',
 [['usb','La porta in cui si collega'],['kb-controller','Da dove provengono i rapporti'],['io','Dove il cavo finisce nel computer']]);

/* ---------------- Inside the mouse (an optical mouse) ---------------- */
inside('mouse','mouse-sensor','Sensore ottico','Una piccola macchina fotografica che guarda la scrivania passare oltre',
 'Una piccola fotocamera sul lato inferiore che fotografa la superficie della scrivania e funziona come il mouse si è mosso.',
 'Un LED (o laser a infrarossi) illumina la scrivania ad un angolo basso, quindi ogni piccolo urto in superficie getta una piccola ombra. Un piccolo sensore di immagine prende migliaia di immagini un secondo di quella texture. I primi sensori ottici avevano solo circa 18 × 18 pixel.',
 'Un processore all\'interno del sensore confronta ogni immagine con quella precedente e si esegue fino a che punto il modello si è spostato: ecco quanto il mouse si è spostato, in quale direzione.',
 'Il sensore decide in che modo esattamente e rapidamente il puntatore segue la mano. La sua risoluzione è misurata in DPI (dots per pollice): il numero di conteggi riportati per ogni pollice che si sposta.',
 [['Sensore a LED ottico','Il tipo comune; funziona sulla maggior parte delle superfici'],['Sensore laser','Legge superfici più lucide come il vetro'],['Sensore di gioco','Fino a circa 25.000+ DPI e migliaia di fotogrammi al secondo']],
 [['Resolution','da 400 a oltre 25.000 DPI'],['Tasso di telaio','fino a diverse migliaia di immagini al secondo'],['Light','lED rosso o infrarossi']],
 'Un sensore del mouse è così buono a individuare la texture minuscola che può monitorare il movimento su carta, legno e anche tessuto, ma non su vetro chiaro con nulla da vedere.',
 [['webcam-sensor','Un altro sensore di immagine, per un lavoro diverso'],['mouse-controller','Legge i suoi numeri di movimento']]);

inside('mouse','mouse-buttons','Pulsanti','Piccoli interruttori che fanno clic quando premuto',
 'Un microinterruttore sotto ogni pulsante che fa un clic quando viene premuto.',
 'Sotto ogni pulsante è un microinterruttore: una piccola foglia di metallo molle che si schianta tra due contatti quando spinto oltre un certo punto. Lo snap dà un clic croccante che si può sentire e sentire.',
 'Premere il pulsante preme sull\'interruttore, e la foglia scatta per chiudere un circuito. Il controller vede il cambiamento, e dice al computer un pulsante è andato verso il basso; rilasciando il pulsante gli dice che il pulsante è arrivato.',
 'Questi interruttori prendono il più uso di qualsiasi parte di un mouse, quindi un buon mouse utilizza gli interruttori valutato per decine di milioni di clic.',
 [['Microswitch Omron','Un tipo molto comune di topi da gioco'],['Interruttore ottico','Utilizza un raggio di luce invece di un contatto metallico'],['Interruttore silenzioso','Fa un clic molto più tranquillo']],
 [['Lifetime','comunemente da 20 a 80 milioni di clic'],['Forza d\'azione','da 50 a 80 g'],['Number','2 a 3 pulsanti principali, e più su topi da gioco']],
 'Un bug “doppio clic” appare quando il metallo di un vecchio interruttore indossa e rimbalza sul contatto, che rende un click registrare due volte.',
 [['kb-keys','Tastiera lavoro in un modo simile'],['mouse-controller','Leggi gli stati del pulsante']]);

inside('mouse','mouse-wheel','Ruota di scorrimento','Una ruota la cui tornitura è contata da un sensore di luce',
 'Una piccola ruota con tacche. Un sensore di luce conta fino a che punto e in che modo gira.',
 'La ruota ha slot o raggi e si siede tra un piccolo LED a infrarossi e un rilevatore di luce (un encoder ottico). Come si gira, i raggi bloccano e lasciano passare la luce, e il rivelatore vede una serie di impulsi.',
 'Il controller conta i impulsi per sapere quante tacche hai scorreto, e l\'ordine in cui i due rilevatori di fuoco gli dice se stai scorrendo verso l\'alto o verso il basso.',
 'Scorrendo è come si passa attraverso lunghe pagine, e le tacche della ruota (detents) danno una chiara sensazione per quanto lontano si è andato.',
 [['Ruote nocive','Fare clic per ogni passo'],['Ruota di spruzzo libera','Giri liberamente per lo scorrimento veloce'],['Ruota di inclinazione','Anche segnala scorrere lateralmente']],
 [['Sensor','encoder ottico (frarosso)'],['Signal','impulsi in due canali (quadratura)'],['Extra','la rotella funge anche da pulsante centrale']],
 'Due sensori offset sono sufficienti per dire la direzione: se il sensore A cambia prima del sensore B, la ruota gira in un modo; se B va prima, gira l\'altro.',
 [['mouse-controller','Conta i suoi impulsi'],['mouse-buttons','La ruota può essere premuto come un pulsante']]);

inside('mouse','mouse-controller','Controller','Legge tutto e lo segnala al computer',
 'Un piccolo microcontrollore che legge il sensore, i pulsanti e la ruota e invia i rapporti al computer.',
 'Parla con il sensore ottico, legge i pulsanti e l\'encoder della ruota e invia i risultati al computer attraverso il cavo o una radio wireless.',
 'Cento a mille volte al secondo (o più), invia un breve rapporto: quanto lontano il mouse spostato a sinistra-destra e in alto, quali pulsanti sono giù, e quanto la ruota girata.',
 'Quante volte il controllore segnala (il tasso di polling) decide quanto sia liscia il puntatore, e quanto velocemente un clic raggiunge il computer.',
 [['USB HID','Lo standard per i topi; non ha bisogno di driver'],['2.4 GHz wireless','Un collegamento radio a bassa portata con un piccolo ricevitore'],['Bluetooth','Si collega senza ricevitore']],
 [['Tasso di inquinamento','da 125 a 1000 Hz (fino a 8000 Hz su alcuni)'],['Report','x e y movimento, bottoni e ruota'],['Potenza','5 V da USB, o una batteria']],
 'Un inquinamento del mouse da gioco a 1000 Hz invia una nuova posizione ogni millisecondo, più veloce della maggior parte degli schermi disegnare una nuova cornice.',
 [['mouse-sensor','Fornisce il movimento'],['kb-usb','Una tastiera riporta al computer allo stesso modo'],['usb','La porta in cui un mouse cablato collega']]);

/* ---------------- Inside the joystick ---------------- */
inside('joystick','joy-stick','Leva e giunto cardanico','La maniglia e il pin che si inclina in due direzioni',
 'La maniglia si muove, seduto su un pin (gimbal) che permette di inclinarsi in avanti, indietro, a sinistra e a destra.',
 'Un manico lungo attaccato a un gimbal: due anelli o braccia che girano circa due direzioni ad angolo retto l\'uno all\'altro.',
 'L\'inclinazione del bastoncino in avanti o indietro gira un braccio, inclinandolo a sinistra o a destra gira l\'altro. Un\'inclinazione diagonale gira entrambi. Ogni braccio è attaccato a un sensore di posizione, quindi l\'angolo di ogni inclinazione viene misurato separatamente.',
 'Il gimbal è ciò che consente a un singolo bastone di controllare due direzioni contemporaneamente, senza intoppi, invece delle quattro direzioni fisse di un pulsante pad.',
 [['Bacchetta di volo','Un bastone con un grilletto e un interruttore per i simulatori'],['Arcade bastone','Una leva corta con interruttori alla sua base'],['Levetta analogica','Un bastone in miniatura su un controller di gioco']],
 [['Axes','2 (e spesso un twist come un terzo)'],['Return','ritorna al centro con una molla'],['Travel','circa ±20° a ±30°']],
 'I veri controlli aerei utilizzano la stessa idea gimbal, e i primi joystick nei simulatori di volo erano copie della colonna di controllo di un pilota.',
 [['joy-sensors','Misurare l’angolo del bastone'],['pad-sticks','La stessa idea bastone in una piccola dimensione']]);

inside('joystick','joy-sensors','Sensori di posizione','Misurare fino a che punto il bastone è inclinato',
 'Un sensore per ogni direzione che trasforma l\'angolo di inclinazione in una tensione.',
 'La maggior parte dei joystick utilizza un potenziometro per ogni direzione: un resistore con un tergicristallo che scorre lungo di esso. Meglio quelli usano i sensori di effetto Hall, che misurano la posizione di un piccolo magnete senza toccarlo, in modo da non indossare fuori.',
 'Mentre il gimbal gira, il tergicristallo scorre e la tensione del sensore cambia in proporzione all\'angolo: al centro dà la metà della tensione di alimentazione, e a ogni lato va più alto o più basso.',
 'I sensori sono ciò che trasformano un movimento fisico in un segnale elettrico che il computer può utilizzare. La loro precisione decide come esattamente i piccoli movimenti si registrano.',
 [['Potentiometer','Un resistore variabile; economico, ma si esaurisce'],['Sensore ad effetto Hall','Un magnete e un sensore; nessun contatto, nessuna usura'],['Sensore ottico','Conta la luce attraverso un disco slotizzato']],
 [['Uscita','una tensione proporzionale all’angolo'],['Number','uno per asse'],['Wear','usura dei potenziometri; i sensori di Hall non']],
 'Un potenziometro usurato provoca “drift”: il movimento del bastone segnala quando è a riposo, perché la pista del tergicristallo ha indossato in modo irregolare.',
 [['joy-controller','Converte la tensione in numeri'],['joy-stick','Gira i sensori'],['mic-adc','Un ADC fa lo stesso lavoro per il suono']]);

inside('joystick','joy-buttons','Grilletto e pulsanti','Accende il bastone e la base',
 'Il grilletto, l\'interruttore del cappello e i pulsanti, ciascuno un piccolo interruttore.',
 'Un joystick di solito ha un grilletto sul manico e pulsanti intorno alla presa e alla base. Ognuno è un piccolo interruttore, spesso una cupola di gomma o un microinterruttore, che chiude un circuito quando premuto. Un “hat switch” è un piccolo interruttore a quattro vie (o a otto vie) per guardare intorno.',
 'Premendo un pulsante chiude il suo interruttore e il controller vede una modifica su uno dei suoi ingressi, riporta “pulsante 3 premuto” al computer, e il gioco decide cosa significa.',
 'I pulsanti danno un joystick i controlli extra di cui ha bisogno un gioco, come sparare, cambiare la vista o l\'arma di commutazione, mentre il bastone stesso gestisce il movimento.',
 [['Trigger','Fuoco Arm nei giochi di volo'],['Interruttore del cappello','Cambia la vista'],['Throttle','Una leva separata che controlla la velocità']],
 [['Type','microswitch or rubber dome'],['Number','da pochi a più di 20'],['Leggi come','on or off']],
 'I creatori di bastoncini di volo usano lo stesso stile di “hat” come veri aerei da combattimento, quindi una mano può controllare molte cose senza lasciare il bastone.',
 [['joy-controller','Leggi il loro stato'],['kb-keys','Gli switch di una tastiera funzionano in modo simile']]);

inside('joystick','joy-controller','Controller','Trasforma tensioni e pulsanti in dati USB',
 'Un piccolo chip che converte le tensioni dei sensori in numeri e segnala tutto al computer su USB.',
 'Un microcontrollore con un ADC integrato (conversione analogico-digitale), che misura la tensione da ogni sensore di posizione, legge tutti i pulsanti e invia il risultato al computer come dispositivo di controllo del gioco USB.',
 'Molte volte al secondo, si trasforma ogni tensione in un numero (ad esempio da 0 a 1023 o 0 a 65,535), aggiunge gli stati del pulsante e invia un rapporto. Il computer legge i numeri e sposta l\'aeromobile o il carattere sullo schermo per corrispondere.',
 'Questo è il punto in cui un movimento analogico liscio diventa i dati digitali di cui un computer ha bisogno. La sua risoluzione decide come un piccolo movimento può essere detto a parte.',
 [['Controller di gioco HID USB','Riconosciuto da qualsiasi sistema operativo'],['ADC da 10 a 16 bit','Divide il viaggio del bastone in 1,024 a 65,536 passi'],['Calibration','Imposta il centro e le estremità del viaggio']],
 [['Job','ADC, scansione del pulsante e report USB'],['Resolution','da 10 a 16 bit per asse'],['Rate','circa 125 a 1000 rapporti al secondo']],
 'Vecchi joystick PC collegati a una speciale porta di gioco e la resistenza misurata dalla tempistica quanto tempo un condensatore ha preso per caricare.',
 [['joy-sensors','Fornisce le tensioni'],['mic-adc','Un convertitore simile, usato per il suono'],['usb','La porta in cui si collega']]);

/* ---------------- Inside the game controller ---------------- */
inside('gamepad','pad-buttons','Pulsanti e croce direzionale','Contatti in gomma che premeno sulla scheda del circuito',
 'I pulsanti del viso e il cuscinetto di direzione, ciascuno premendo un contatto in gomma sul bordo.',
 'Sotto ogni pulsante c\'è una cupola in gomma o un cuscinetto in gomma con un piccolo pezzo di carbonio conduttivo sul suo lato inferiore. La scheda del circuito qui sotto ha un paio di contatti in rame nudo. Il D-pad è un\'unica croce che rocce per premere uno dei quattro contatti.',
 'Quando si preme un pulsante, la gomma crolla e il suo carbonio tocca entrambi i contatti, chiudendo il circuito. Il controller vede che la connessione e segnala la pressa. Lasciare andare lascia la molla in gomma indietro e aprirlo.',
 'I contatti in gomma sono economici, silenziosi e leggeri da premere, e danno a un controller la sua sensazione morbida e molle. Sono anche facili da sigillare contro polvere e sudore.',
 [['Pulsanti viso','A, B, X, Y (o croce, cerchio, quadrato, triangolo)'],['D-pad','Pad a quattro vie per menu e giochi in stile antico'],['Pulsanti di spalla','Paraurti e trigger sul bordo superiore']],
 [['Type','rubber dome with a carbon pad'],['Number','circa 12 a 16 controlli'],['Leggi come','on or off']],
 'Il carbonio su un contatto di gomma usurato lentamente si spegne, motivo per cui i pulsanti più vecchi su un controller ben utilizzato possono smettere di rispondere.',
 [['pad-controller','Legge ogni pulsante'],['joy-buttons','I pulsanti Joystick funzionano in modo simile']]);

inside('gamepad','pad-sticks','Levette analogiche','Due piccoli bastoncini che misurano quanto spingere',
 'Due bastoncini in miniatura, ciascuno misura up-down e sinistra-destra.',
 'Ogni pollice è una versione molto piccola di un joystick: un breve bastone su un pin con due sensori di posizione, una molla che lo restituisce al centro e un pulsante è possibile premere spingendo verso il basso su di esso. La maggior parte utilizzare piccoli potenziometri; quelli più recenti utilizzano sensori magnetici effetto Hall o TMR.',
 'Spingere il bastone muove i sensori e le tensioni cambiano in proporzione. Il controller misura sia e segnala dove il bastone è. La chiavetta sinistra di solito sposta il carattere e quello destro di solito sposta la fotocamera.',
 'I bastoncini permettono a un gioco di rispondere a quanto si spinge, non solo quale direzione: una dolce spinta cammina e una spinta completa corre.',
 [['Bastone del potenzialemetro','Comune ed economico; può sviluppare la deriva'],['Bastone effetto Hall','Magnet-based; nessuna usura da sfregamento'],['Stick clickable','La pressione è un altro pulsante (L3 / R3)']],
 [['Axes','2 per bastone'],['Sensor','potenziometro o effetto Hall'],['Travel','circa ±15° a ±20°']],
 '“Stick drift” è quando il puntatore si muove da solo: la traccia del sensore indossa e non legge più lo zero al centro del bastone.',
 [['joy-sensors','Gli stessi sensori di un joystick'],['pad-controller','Legge i sensori']]);

inside('gamepad','pad-rumble','Motori di vibrazione','Piccoli motori con un peso fuori centro che scuotono il controller',
 'Due piccoli motori con un peso ammortizzato sui loro alberi che fanno vibrare il controller.',
 'C\'è di solito un motore in ogni presa. Ognuno ha un peso fisso fuori-centro sul suo albero. I due motori differiscono: quello più grande rende forti, bassi-pitched shakes e quello più piccolo un bel, forte buzz.',
 'Quando il gioco chiede vibrazioni, il controllore accende i motori alla forza che viene detto. Come il peso fuori-centro gira, ciottoli tutto il motore, e il controllore con esso.',
 'La vibrazione è un modo per dare al giocatore il senso del tatto: si sente una collisione, un motore pesante o un battito cardiaco, anche se il gioco è solo sullo schermo.',
 [['Motore di massa eccentrico','Un peso su un albero motore; il classico rumble'],['Azionatore di bobina vocale','Una vibrazione più affilata, più precisa “haptica”'],['I trigger adattivi','Motori che resistono al dito sui trigger']],
 [['Number','di solito 2 (uno in ogni presa)'],['Type','piccoli motori DC con un peso fuori-centro'],['Potenza','a small fraction of a watt']],
 'Un motore che sta tremando duro lo sta facendo perché il suo peso è volutamente sbilanciato: in quasi ogni altra macchina, gli ingegneri lavorano duro per evitare che.',
 [['pad-controller','Digli quando scuotere'],['hdd-spindle','Un motore esattamente bilanciato, l\'opposto di un motore arrugginito']]);

inside('gamepad','pad-controller','Scheda di controllo','Il chip, la batteria e il collegamento USB o radio',
 'Il chip principale che legge ogni input, guida i motori e parla al computer.',
 'Un piccolo circuito con un microcontrollore, una porta USB-C per cavo e ricarica, una radio Bluetooth o 2.4 GHz, e in un controller wireless una batteria ricaricabile agli ioni di litio.',
 'Il microcontrollore legge tutti i pulsanti e le tensioni dei bastoncini molte volte al secondo, invia un rapporto al computer, e accende i motori arrugginiti quando viene detto. Un controller cablato ottiene la sua potenza dal cavo; uno wireless dalla sua batteria.',
 'Questa scheda è ciò che rende un controller un dispositivo che il computer riconosce senza un software speciale, e decide anche quanto velocemente una pressa a pulsante raggiunge il gioco (la latenza).',
 [['Controller Bluetooth','Collegamento a telefoni, PC e console'],['2.4 GHz wireless','Un collegamento a bassa latenza con un piccolo ricevitore'],['USB-C','Un cavo per alimentazione, dati e ricarica']],
 [['Reads','pulsanti, due bastoncini e trigger'],['Link','USB-C, Bluetooth o 2.4 GHz'],['Batteria','agli ioni di litio, da circa 1.000 a 2.000 mAh']],
 'Molti controller inviano il loro stato al computer centinaia di volte al secondo, quindi una pressione del pulsante raggiunge il gioco entro pochi millisecondi.',
 [['pad-buttons','Leggi di questa tavola'],['pad-sticks','Leggi di questa tavola'],['kb-controller','Una tastiera ha un microcontrollore simile'],['usb','La porta per un controller cablato']]);

/* ---------------- Inside the printer (an inkjet) ---------------- */
inside('printer','printer-cartridge','Cartuccia e testa di stampa','Fuoco microscopiche gocce di inchiostro sulla pagina',
 'I carri armati di inchiostro e la testa di stampa, i cui piccoli ugelli fuoco gocce di inchiostro sulla carta.',
 'Una testina contiene gli inchiostri colorati (ciano, magenta, giallo e nero), sotto la testa di stampa, con centinaia di ugelli più sottili di un capello.',
 'Per sparare una goccia, il riscaldatore riscalda l\'inchiostro per qualche milionesimo di secondo. Una bolla di vapore forma e spinge una goccia fuori dall\'ugello. Poi la bolla collassa e l\'inchiostro fresco è tirato dentro. Ogni ugello può fare questo migliaia di volte al secondo.',
 'Tutto quello che vedi nella pagina è fatto di queste gocce. La loro piccola dimensione (alcuni picolitres) è ciò che rende le fotografie sembrano levigate: l\'occhio non può scegliere i singoli punti.',
 [['Getto d\'inchiostro termico','Scalda l\'inchiostro per formare una bolla; usato da HP e Canon'],['Inchiostro di Piezo','Inchiostro con cristallo vibrante; usato da Epson'],['Stampante del serbatoio dell\'inchiostro','Serbatoi ricaricabili al posto delle cartucce']],
 [['Nozzles','da centinaia a migliaia'],['Droplet','circa 1 a 10 picolitri'],['Colours','ciano, magenta, giallo e nero (CMYK)']],
 'Un picolitre è un milionesimo di un milionesimo di litri: oltre un milione di queste gocce si inseriscono in un\'unica goccia d\'acqua.',
 [['printer-carriage','Sposta la testa attraverso la pagina'],['printer-board','Decide quali ugelli a fuoco']]);

inside('printer','printer-carriage','Carrello e cinghia','Scorre la testa di stampa avanti e indietro attraverso la pagina',
 'La carrozza che porta la testa di stampa, trainata lungo una rotaia da una cintura e un motore.',
 'Il carrello scorre lungo un\'asta di metallo attraverso la larghezza della carta. Una cintura dentata attaccata a esso passa intorno a una puleggia e un piccolo motore. Una sottile striscia di plastica con marcature sottili consente a un sensore di sapere esattamente dove è la carrozza.',
 'Il motore corre la cinghia in un modo e poi l\'altro, spazzando la testa attraverso la pagina. Il regolatore spara gli ugelli al momento giusto mentre la carrozza passa ogni posizione, in modo che i punti atterrare esattamente dove dovrebbero.',
 'La testa può solo stampare una banda stretta alla volta. Il carrello deve spazzare la pagina molte volte, quindi la sua velocità e precisione impostano sia quanto velocemente la stampante sia e quanto sia tagliente la stampa.',
 [['Cintura e puleggia','Cintura dentellata che muove la carrozza'],['Striscia di encoder','Una striscia di linee sottili che traccia la posizione'],['Passeggino o motore DC','Guida la cintura']],
 [['Motion','avanti e indietro per tutta la larghezza della pagina'],['Accuracy','a small fraction of a millimetre'],['Speed','several passes a second']],
 'La testa stampa in entrambe le direzioni, andando a sinistra e andando a destra, e la stampante deve allineare i due set di punti all\'interno di una piccola frazione di un millimetro.',
 [['printer-cartridge','Che cosa porta'],['printer-rollers','Spostare la carta tra i passaggi']]);

inside('printer','printer-rollers','Rulli di trascinamento','Raccogli ogni foglio e spostalo in avanti in piccoli passi',
 'Rulli di gomma che tirano un foglio dal vassoio e lo spostano in avanti tra i passaggi della testa di stampa.',
 'Un rullo di pick-up afferra il foglio superiore di carta dal vassoio. Rulli di alimentazione, guidati da un motore attraverso ingranaggi, tirarlo sotto la testa di stampa, con rulli di pizzico premendolo contro di loro. Rulli di uscita poi spingere la pagina finita fuori.',
 'Dopo ogni spazzata della testa di stampa, i rulli di alimentazione avanzano la carta da esattamente una banda, una frazione di un millimetro a pochi millimetri, quindi la prossima spazzata inizia dove l\'ultima si è conclusa.',
 'La carta deve muoversi molto precisamente: un piccolo errore si presenta come linee leggere o scure attraverso la stampa, ma deve anche raccogliere un solo foglio alla volta.',
 [['Rullo di prelievo','Gommoso, per afferrare il foglio superiore'],['Rullo di alimentazione','Sposta il foglio in passaggi esatti'],['Unità duplex','Flips il foglio da stampare su entrambi i lati']],
 [['Dimensione del passo','da una frazione di millimetro a pochi millimetri'],['Drive','un motore e ingranaggi'],['Sensors','rilevano il foglio e gli inceppamenti']],
 'Le marmellate di carta spesso iniziano al rullo di pick-up, dove due fogli bloccati insieme da statici o umidità vengono trascinati in una sola volta.',
 [['printer-carriage','Nuota la pagina tra anticipi'],['printer-board','Controlla il motore']]);

inside('printer','printer-board','Scheda di controllo','Trasforma la pagina in un piano di dove mettere i punti',
 'La scheda che riceve il lavoro di stampa, funziona dove ogni punto va, e controlla i motori e gli ugelli.',
 'Una scheda di circuito con processore, memoria e connessioni a USB o Wi-Fi, dispone anche di driver per i motori e la testina di stampa, e ingressi dai sensori e pulsanti.',
 'Riceve la pagina dal computer, la converte in una griglia sottile di punti in ogni colore dell\'inchiostro (rasterizzandolo), e funziona su quale ugello deve sparare quando.',
 'Questa scheda rende la stampante fare la cosa giusta con quasi tutti i documenti: gli stessi passaggi trasformano testo, fotografie e pagine web in modelli di punti.',
 [['Driver per il dispositivo','Software sul computer che prepara il lavoro'],['Stampa Wi-Fi','Invia il lavoro sulla rete invece di un cavo'],['Chip di livello inchiostro','Alcune cartucce dicono alla stampante quanto inchiostro è lasciato']],
 [['Job','rasterise, ugelli di fuoco, motori di corsa'],['Connections','USB, Ethernet e Wi-Fi'],['Language','linguaggi di stampa come PCL e PostScript']],
 'Il controller di una stampante deve trasformare un\'intera pagina in decine di milioni di punti, motivo per cui ha bisogno di un proprio processore e memoria.',
 [['printer-cartridge','Controllato da questa scheda'],['cpu','Un processore più grande dello stesso tipo'],['usb','Come si collega una stampante cablata']]);

/* ---------------- Inside the webcam ---------------- */
inside('webcam','webcam-lens','Obiettivo','Concentra la luce dalla scena sul sensore',
 'Una piccola lente che raccoglie la luce dalla scena e la focalizza sul sensore dell\'immagine.',
 'Una piccola pila di due a cinque elementi in plastica o vetro in una piccola canna, con un filtro a raggi infrarossi che blocca la radiazione di calore invisibile che eliminerebbe i colori.',
 'La luce da ogni punto della scena passa attraverso la lente ed è piegata in modo che si incontri di nuovo ad un unico punto sul sensore, formando un piccolo, affilato quadro lì. Una lente grandangolare prende in più della stanza; uno stretto mostra meno ma più grande.',
 'Senza una lente, ogni punto del sensore riceverebbe la luce dall\'intera scena, e il risultato sarebbe una sfocatura. L\'obiettivo decide quanto sia ampia la vista e quanto sia tagliente l\'immagine.',
 [['Lente a fuoco fisso','Affilato da circa mezzo metro a distanza'],['Lente di autofocus','Un motore muove l\'obiettivo per focalizzare'],['Otturazione della privacy','Una diapositiva che copre la lente quando non è in uso']],
 [['Elements','da 2 a 5 lenti piccole'],['Campo di vista','circa 60° a 90°'],['Filter','infrared cut filter']],
 'Una lente webcam è più piccola di un pisello, ma deve piegare la luce esattamente abbastanza per disegnare un\'immagine con milioni di punti distinti.',
 [['webcam-sensor','Dove atterra la luce concentrata']]);

inside('webcam','webcam-sensor','Sensore d’immagine','Milioni di pixel sensibili alla luce che compongono l\'immagine',
 'Un chip coperto da milioni di piccoli rivelatori di luce, uno per ogni pixel dell\'immagine.',
 'Un sensore di immagine CMOS è una griglia di fotodiodi, uno per ogni pixel: una webcam da 1080p ha circa 2 milioni, una da 4K circa 8 milioni. Ognuna è coperta da un piccolo filtro rosso, verde o blu (un modello Bayer), quindi vede solo un colore.',
 'Mentre l\'otturatore è aperto, ogni fotodiode raccoglie carica in proporzione alla luce che cade su di esso. Il sensore poi legge i pixel fuori riga per riga, trasforma ogni carica in una tensione, e converte che in un numero. Il risultato è una griglia grezza di valori di luminosità.',
 'Il sensore è la parte che trasforma la luce in dati. Un sensore più grande con pixel più grandi cattura più luce, motivo per cui le webcam sembrano granulose in una stanza dim.',
 [['Sensore CMOS','Usato in quasi ogni webcam e telefono'],['Otturatore rotante','Legge le righe una dopo l\'altra'],['Otturatore globale','Legge ogni pixel nello stesso istante']],
 [['Resolution','da 2 a 8 megapixel (1080p è di circa 2,1 MP)'],['Tasso di telaio','30 o 60 fotogrammi al secondo'],['Filter','rosso, verde e blu (modello base)']],
 'Ogni pixel su un sensore della fotocamera vede solo un colore, il quadro a colori completo viene elaborato dal processore dei suoi vicini, un passo chiamato demosaicing.',
 [['webcam-lens','Concentra la luce su di esso'],['webcam-isp','Trasforma i suoi valori grezzi in un\'immagine'],['mouse-sensor','Anche un piccolo sensore di immagine']]);

inside('webcam','webcam-isp','Processore d’immagine','Trasforma i dati del sensore grezzo in un\'immagine video pulita',
 'Un chip che trasforma i valori grezzi del sensore in un\'immagine a colori e lo comprime.',
 'Il processore di segnale dell\'immagine (ISP) riceve i dati grezzi dal sensore, spesso un singolo chip insieme al controller USB.',
 'Ricostruisce il colore pieno per ogni pixel, imposta automaticamente l\'esposizione e l\'equilibrio bianco, riduce il rumore e affila l\'immagine. Quindi comprime il video, ad esempio a MJPEG o H.264, in modo che si adatta attraverso il cavo USB.',
 'I dati del sensore raw sarebbero troppo grandi e troppo noiosi da usare. Il processore è ciò che rende una webcam guardare naturale in diverse camere e luci, e ciò che rende possibile lo streaming video su un cavo sottile.',
 [['Esposizione automatica','Regola la luminosità per te'],['Bilanciamento automatico','Corregge il colore della luce della stanza'],['MJPEG / H.264','Formati di compressione video']],
 [['Job','colore, esposizione, riduzione del rumore, compressione'],['Uscita','compressed video frames'],['Speed','da 30 a 60 fotogrammi al secondo']],
 'Il video 1080p non compresso a 30 fotogrammi al secondo è circa un gigabit di dati ogni secondo, molto più di USB 2.0 (480 Mbit/s) può trasportare.',
 [['webcam-sensor','Fornisce i dati grezzi'],['webcam-usb','Invia il video su'],['gpu','Un processore più grande che gestisce anche le immagini']]);

inside('webcam','webcam-usb','USB e LED','Invia il video al computer e mostra quando è acceso',
 'La connessione USB che invia il video e alimenta la webcam, e la piccola luce che mostra quando è acceso.',
 'Un cavo USB e un controller che rende la webcam un dispositivo video USB standard (una fotocamera “UVC”), quindi funziona su qualsiasi computer senza software speciale. Un piccolo LED accanto alla lente si accende ogni volta che il sensore è in streaming. Molte webcam hanno anche un piccolo microfono.',
 'I telai compressi vengono inviati lungo il cavo al computer, e il sistema operativo li passa all\'app che li richiede. Il LED è cablato in modo che si accende ogni volta che il sensore è in esecuzione.',
 'Un\'interfaccia standard rende le webcam plug-and-play. La luce è una funzione di privacy, che ti dice quando una fotocamera è in realtà la registrazione.',
 [['Classe di video USB','Lo standard che consente a qualsiasi computer di utilizzare la fotocamera'],['Privacy LED','Luci ogni volta che la fotocamera è attiva'],['Microfono incorporato','Un piccolo microfono vicino alla lente']],
 [['Standard','USB Video Class (non è necessario alcun driver)'],['Potenza','5 V dalla porta USB'],['Cable','porta video, audio e potenza']],
 'Alcune webcam collegano il LED all\'alimentazione del sensore, in modo che il software non può accendere la fotocamera senza accendere la luce.',
 [['usb','La porta in cui si collega'],['webcam-isp','Fornisce il video'],['io','Dove il cavo finisce nel computer']]);

/* ---------------- Inside the power button (a case button wired to the motherboard) ---------------- */
inside('power-button','pb-switch','Interruttore a pulsante','Un interruttore a molla che è acceso solo durante la pressatura',
 'Un piccolo interruttore momentaneo dietro il pulsante: premendo si unisce a due contatti, e una molla lo spinge indietro.',
 'Dietro il tasto si trova un interruttore momentaneo (push-to-make), lo stesso tipo di un pulsante del mouse. All\'interno, un pistone poggia su una molla, a breve distanza da due contatti metallici.',
 'Premere il tappo spinge lo stantuffo fino a raggiungere i due contatti e chiudere il circuito. Lasciare andare, e la molla lo apre di nuovo. Quindi l\'interruttore non rimane mai acceso: fa solo un polso corto, che la scheda madre legge come “il pulsante è stato premuto”.',
 'Poiché invia solo un polso e non porta quasi nessuna corrente, l\'interruttore può essere piccolo e durare per molte migliaia di presse. La scheda madre, non l\'interruttore, decide cosa significa ogni pressa.',
 [['Interruttore tattile','Un piccolo interruttore clicky su una scheda di circuito'],['Interruttore anti-vandal','Un robusto pulsante metallico, spesso con un anello di luce'],['Chiave di potere del computer portatile','Una chiave letto dal controller incorporato del computer portatile']],
 [['Type','momentaneo, normalmente aperto'],['Current','a few milliamps'],['Life','tens of thousands of presses or more']],
 'Il pulsante trasporta così poco corrente che toccando brevemente i due pin di interruttore sulla scheda madre insieme, con una punta del cacciavite, inizia il computer appena lo stesso.',
 [['pb-header','Dove i suoi due fili si collegano'],['mouse-buttons','Lo stesso tipo di interruttore momentaneo']]);

inside('power-button','pb-header','Connettore del pannello frontale','pin sulla scheda madre dove i pulsanti e le luci del caso si collegano',
 'Un blocco di pin sulla scheda madre (spesso etichettato F_PANEL) dove il pulsante di accensione, il pulsante di reset e le luci del caso si connettono.',
 'L\'intestazione del pannello frontale è un piccolo blocco di pin, di solito due file lungo il bordo inferiore della scheda madre. I cavi a due fili sottili dalla custodia si collegano a esso: PWR_SW per il pulsante di alimentazione, RESET_SW per il pulsante di reset, e PLED e HDD_LED per le luci.',
 'Un pin PWR_SW è tenuto a una piccola tensione e l\'altro è a terra, quindi premendo il pulsante tira il segnale verso il basso a 0 V. Lo stesso intestazione alimenta la luce di alimentazione del caso e la luce di attività dell\'azionamento.',
 'Case makers e creatori di schede madri utilizzano lo stesso tipo di intestazione, quindi i pulsanti di ogni caso funzionano con qualsiasi scheda, finché ogni piccola spina va sui pin giusti (il manuale della scheda madre mostra che).',
 [['2 × 5 intestazione F_PANEL','Il layout del pin comune'],['Q-Connector','Un blocco che tiene le piccole spine, in modo da andare tutti in una volta'],['pin LED reimpostati e HDD','Sulla stessa intestazione del pulsante di accensione']],
 [['Pins','di solito 2 righe, 9 o 10 pin'],['Pulsante di accensione','PWR_SW, due pin (segnale e terra)'],['Lights','PLED e HDD_LED, ciascuno con + e −']],
 'I due pin del pulsante di alimentazione possono essere collegati in modo o rotondo, perché un interruttore non ha polarità. La spina della luce ha un + e un lato − e si accende solo in un modo.',
 [['pb-switch','Il pulsante è collegato ad esso'],['pb-controller','Legge il segnale PWR_SW#'],['motherboard','Dove si trova l\'intestazione']]);

inside('power-button','pb-controller','Controller di accensione','Circuiti sulla scheda madre che decidono quando accendere l\'alimentazione',
 'Una piccola parte del chipset (o un chip di controllo separato) che rimane sveglio sull\'alimentazione standby e accende e spegne l\'alimentatore.',
 'Nei PC fissi la logica di accensione fa parte del chipset o di un piccolo chip Super I/O. Nei portatili è gestita dal controller integrato (EC). Usa la tensione di standby +5VSB dell’alimentatore, presente finché il computer è collegato alla rete.',
 'Controlla il segnale PWR_SW#. Alla pressione del pulsante porta PS_ON# a livello basso, chiedendo all’alimentatore di attivare le uscite principali. Attende la conferma «power good» prima di avviare la CPU. A computer acceso, le pressioni successive chiedono al sistema operativo di sospendersi o spegnersi. Tenendo premuto il pulsante per 4 secondi il controller interrompe direttamente l’alimentazione.',
 'Mettendo un piccolo, sempre sveglio controller responsabile consente al computer di partire da altre cose oltre al pulsante: una chiave di stampa, la rete (Wake-on-LAN), un timer, o la rete di ritorno dopo un taglio di potenza.',
 [['Gestione dell\'energia chipset','Nel chipset su schede desktop Intel e AMD'],['Super chip I/O','Nuvoton o chip ITE su molte schede'],['Controller incorporato','Esegue il pulsante di alimentazione, batteria e tastiera di un computer portatile']],
 [['Corre su','Potenza standby +5VSB'],['Ingresso','PWR_SW# dal pulsante'],['Uscite','PS_ON# all\'alimentatore, e la luce di alimentazione']],
 'Un desktop switch-off utilizza ancora un po \'di potenza, spesso meno di mezzo watt, per tenere sveglio questo controller.',
 [['chipset','Dove la logica di potere di solito vive'],['psu','Acceso da PS_ON#'],['pb-header','Porta il segnale del pulsante']]);

inside('power-button','pb-led','LED di alimentazione','La luce sul caso che mostra il computer è acceso',
 'Una piccola luce sulla parte anteriore del caso, illuminata dalla scheda madre mentre il computer è acceso (e su molte tavole che lampeggiano mentre dorme).',
 'Un diodo emesso dalla luce (LED) nel pannello frontale del caso, vicino al pulsante di accensione; i due fili vanno ai pin PLED dell’intestazione frontale, contrassegnati + e −.',
 'La scheda madre lo accende una volta che l\'alimentazione principale è in su, e spenta quando il computer si spegne. Su molte schede lampeggia o brilla dimly mentre il computer è addormentato, per mostrare che non è completamente spento.',
 'È il display di stato più semplice che un computer ha: uno sguardo ti dice se è acceso, addormentato o spento, anche quando il monitor è buio.',
 [['LED a singolo colore','Di solito blu, bianco o verde'],['LED bicolore','Un colore per on, un altro per il sonno'],['Pulsante litorale','Il LED è costruito nel pulsante stesso']],
 [['Voltage','circa 2 a 3 V attraverso il LED'],['Current','pochi millimetri, limitati da un resistore'],['Wiring','PLED + e − sull\'intestazione frontale']],
 'Un LED permette la corrente attraverso un solo modo, quindi quando la luce di alimentazione rimane scura su un computer di nuova costruzione, la solita correzione è semplicemente per girare la sua piccola spina rotonda.',
 [['pb-header','Dove la sua spina va'],['pb-controller','Accendere e spegnere']]);
