export const course = [
  {
    id: 'cpu',
    title: 'Il processore',
    topics: [
      {
        id: 'istruzioni',
        title: 'Istruzioni e parti del processore',
        paragraphs: [
          'La CPU (Central Processing Unit, unità centrale di elaborazione) esegue le istruzioni dei programmi. Per esempio, quando premi un tasto in un gioco, esegue le istruzioni che decidono come si muove il personaggio.',
          'L’unità di controllo legge le istruzioni, le interpreta e coordina il lavoro. L’ALU (Arithmetic Logic Unit, unità aritmetico-logica) fa operazioni come sommare due numeri o confrontarli. I registri tengono a portata di mano i dati usati in quel momento. La cache conserva copie di dati e istruzioni in una piccola memoria veloce, così il processore può ritrovarli in meno tempo.'
        ],
        question: ['Quale parte somma due numeri?', ['La cache', 'L’unità aritmetico-logica', 'L’unità di controllo'], 1],
        final: ['Quale parte legge e interpreta le istruzioni?', ['L’unità di controllo', 'La cache', 'La memoria video'], 0]
      },
      {
        id: 'prestazioni',
        title: 'Come si confrontano le prestazioni',
        paragraphs: [
          'La frequenza, spesso espressa in gigahertz (miliardi di cicli al secondo), indica il ritmo di lavoro. Per capire quanto velocemente un processore svolge un compito, conta anche il lavoro che riesce a fare a ogni ciclo.',
          'Un processore multicore ha più core, cioè più nuclei di elaborazione che possono lavorare nello stesso momento. Un thread è un flusso di istruzioni. Con il multithreading simultaneo, alcuni core possono far avanzare più thread condividendo le risorse dello stesso nucleo.',
          'Frequenza e numero di core e thread aiutano a leggere una scheda tecnica. Un benchmark è una prova ripetibile, per esempio misurare quanti secondi servono per comprimere lo stesso video. Il risultato dipende dal compito e da quanto bene il programma sfrutta i core.'
        ],
        question: ['Che cosa indica il numero di core?', ['Quanti file si possono salvare', 'Quante volte si accende il computer in un secondo', 'Quanti nuclei di elaborazione ha il processore'], 2],
        final: ['Quale dato aiuta di più a scegliere un processore per montare video?', ['Il tempo impiegato nella stessa prova di montaggio', 'Il numero di porte del computer', 'La frequenza presa da sola'], 0],
        finalExtra: ['Come può un singolo nucleo far avanzare più flussi di istruzioni?', ['Usando il disco come scheda madre', 'Aumentando la dimensione dello schermo', 'Con il multithreading simultaneo'], 2]
      },
      {
        id: 'architetture',
        title: 'x86 e Arm',
        paragraphs: [
          'L’architettura delle istruzioni è l’insieme dei comandi che un processore sa eseguire. x86 e Arm sono due famiglie con comandi diversi. Il nome Arm deriva da Advanced RISC Machines (macchine avanzate con insieme ridotto di istruzioni). RISC sta per Reduced Instruction Set Computer (computer con insieme ridotto di istruzioni).',
          'Intel e AMD (Advanced Micro Devices) progettano processori x86 usati in molti computer. Apple e Qualcomm progettano processori basati su Arm, presenti in portatili e altri dispositivi. Un programma deve avere una versione per l’architettura in uso oppure funzionare tramite un sistema che traduce le sue istruzioni.'
        ],
        question: ['Che cosa distingue x86 e Arm?', ['L’insieme delle istruzioni del processore', 'La forma della tastiera', 'Il numero di file che il computer può salvare'], 0],
        final: ['Che cosa può servire per eseguire su Arm un programma disponibile solo per x86?', ['Una scheda madre più grande', 'Un sistema che traduca le istruzioni', 'Una porta video diversa'], 1]
      }
    ]
  },
  {
    id: 'scheda-madre',
    title: 'La scheda madre',
    topics: [
      {
        id: 'formati',
        title: 'A cosa serve e quali formati esistono',
        paragraphs: [
          'La scheda madre è la scheda principale del computer. Ospita o collega il processore, la memoria di lavoro, le unità di archiviazione e le altre schede. Le piste stampate sulla scheda permettono ai componenti di scambiarsi segnali.',
          'Nei computer da scrivania trovi spesso il formato ATX (Advanced Technology Extended, nome dello standard), microATX, più compatto, e Mini-ITX (Information Technology Extended, nome della famiglia di formati), adatto ai contenitori piccoli. Il formato indica dimensioni e punti di fissaggio. Nei portatili la scheda è spesso progettata per uno specifico modello.'
        ],
        question: ['A cosa serve la scheda madre?', ['A proiettare le immagini', 'A collegare i componenti del computer', 'A conservare tutti i documenti'], 1],
        extra: ['Quale formato è pensato per contenitori piccoli?', ['Mini-ITX (Information Technology Extended)', 'ATX (Advanced Technology Extended)', 'Qualsiasi formato occupa lo stesso spazio'], 0],
        final: ['Che cosa conviene controllare prima di montare una scheda madre in un contenitore?', ['Il colore dei cavi', 'La risoluzione del monitor', 'Che il contenitore supporti il formato della scheda'], 2]
      }
    ]
  },
  {
    id: 'ram',
    title: 'La memoria di lavoro',
    topics: [
      {
        id: 'accesso',
        title: 'Che cosa contiene la memoria di lavoro',
        paragraphs: [
          'La RAM (Random Access Memory, memoria ad accesso casuale) è lo spazio di lavoro del computer. Quando accendi il computer, vi vengono caricate parti del sistema operativo, il programma che gestisce il computer. Quando apri un gioco, vi vengono caricate anche istruzioni e dati del gioco che servono in quel momento.',
          'Accesso casuale significa che il computer può raggiungere direttamente la posizione che gli serve, come quando apri un libro a pagina 40 senza leggere le pagine precedenti.'
        ],
        question: ['Che cosa significa accesso casuale?', ['Si può raggiungere direttamente una posizione della memoria', 'La memoria sceglie una posizione a caso', 'I dati si leggono sempre dall’inizio'], 0],
        final: ['Che cosa viene caricato nella memoria di lavoro quando apri un gioco?', ['Solo i salvataggi', 'Le istruzioni e i dati che servono mentre il gioco è in esecuzione', 'Tutti i file presenti sul disco'], 1]
      },
      {
        id: 'volatilita',
        title: 'Perché si dice volatile',
        paragraphs: [
          'La memoria di lavoro è volatile. Quando manca la corrente, il suo contenuto si perde. Se spegni il computer, ritrovi i progressi del gioco se erano stati salvati nell’archivio del computer o online.'
        ],
        question: ['Che cosa accade alla memoria di lavoro se manca la corrente?', ['Il suo contenuto viene sempre salvato automaticamente', 'Conserva i dati per sempre', 'Perde il suo contenuto'], 2],
        final: ['Perché conviene salvare un documento prima di spegnere il computer?', ['Per tenerne una copia nella memoria persistente', 'Per aumentare la memoria di lavoro', 'Per farlo comparire sullo schermo'], 0]
      }
    ]
  },
  {
    id: 'gpu',
    title: 'Il processore grafico',
    topics: [
      {
        id: 'memoria-video',
        title: 'Immagini e memoria video',
        paragraphs: [
          'La GPU (Graphics Processing Unit, unità di elaborazione grafica) esegue molti calcoli simili in parallelo. In un gioco calcola, per esempio, il colore di molti punti dell’immagine.',
          'Una scheda grafica dedicata di solito ha la sua VRAM (Video Random Access Memory, memoria video ad accesso casuale). Tiene vicini al processore grafico dati come i rivestimenti delle superfici e le immagini in preparazione. È progettata per trasferire insieme grandi quantità di dati grafici. La RAM (Random Access Memory, memoria ad accesso casuale) del computer serve ai programmi in generale. La grafica integrata spesso usa una parte di quella memoria.'
        ],
        question: ['A che cosa serve la memoria video di una scheda grafica dedicata?', ['A conservare i documenti dopo lo spegnimento', 'A tenere rapidamente disponibili i dati usati per disegnare le immagini', 'A collegare il computer alla rete'], 1],
        extra: ['Quale lavoro svolge bene un processore grafico?', ['Conservare i file a computer spento', 'Avviare il sistema operativo', 'Calcolare in parallelo i colori di molti punti di un’immagine'], 2],
        final: ['Dove trova spesso spazio per i propri dati una grafica integrata?', ['Nella memoria di lavoro condivisa con il resto del computer', 'Nel cavo del monitor', 'In un disco rigido separato'], 0]
      }
    ]
  },
  {
    id: 'archiviazione',
    title: 'L’archiviazione',
    topics: [
      {
        id: 'persistenza',
        title: 'I dati restano anche dopo lo spegnimento',
        paragraphs: [
          'L’archiviazione conserva il sistema operativo, i programmi installati e i file che salvi. Si chiama memoria persistente perché mantiene i dati anche quando spegni il computer.'
        ],
        question: ['Quale informazione rimane nell’archivio dopo lo spegnimento?', ['Una fotografia già salvata', 'Un calcolo temporaneo in un registro', 'La posizione del puntatore sullo schermo'], 0],
        final: ['Che cosa significa che l’archiviazione è persistente?', ['I dati restano disponibili solo mentre il computer è acceso', 'I dati salvati restano anche quando manca la corrente', 'I dati diventano impossibili da cancellare'], 1]
      },
      {
        id: 'supporti',
        title: 'Dischi rigidi, unità a stato solido e memoria flash',
        paragraphs: [
          'Un disco rigido o hard disk registra i dati su piatti magnetici che girano. Una testina si sposta per raggiungere il punto da leggere. Un SSD (Solid State Drive, unità a stato solido) usa di solito chip di memoria flash e accede ai file più rapidamente di un disco rigido. Non ha parti in movimento.',
          'La memoria flash è una tecnologia che conserva i dati senza corrente e permette di riscriverli. La trovi anche nelle chiavette e nelle schede di memoria delle fotocamere.'
        ],
        question: ['Quale unità usa piatti che girano?', ['Una chiavetta con memoria flash', 'Un’unità a stato solido', 'Un disco rigido'], 2],
        final: ['Che cosa possono avere in comune una chiavetta e un’unità a stato solido?', ['Piatti magnetici', 'Una testina meccanica', 'Chip di memoria flash'], 2]
      }
    ]
  },
  {
    id: 'io',
    title: 'Ingresso, uscita e connettori',
    topics: [
      {
        id: 'dispositivi',
        title: 'In quale direzione viaggiano i dati?',
        paragraphs: [
          'I/O (Input/Output, ingresso/uscita) indica lo scambio di informazioni tra il computer e altri dispositivi. In ingresso, la tastiera invia i tasti premuti, il mouse invia i movimenti e il microfono invia il suono. In uscita, il monitor mostra le immagini, gli altoparlanti riproducono il suono e la stampante produce pagine su carta.',
          'Alcuni dispositivi fanno entrambe le cose. Uno schermo tattile riceve le immagini del computer e gli invia la posizione delle dita. Un adattatore di rete invia e riceve dati.'
        ],
        question: ['Quale dispositivo fa sia ingresso sia uscita?', ['Una tastiera senza schermo', 'Uno schermo tattile', 'Un monitor senza sensori tattili'], 1],
        final: ['Durante una videochiamata, quale coppia è nell’ordine ingresso e uscita?', ['Monitor e webcam', 'Altoparlanti e microfono', 'Webcam e altoparlanti'], 2]
      },
      {
        id: 'video-audio-rete',
        title: 'Video, audio e rete',
        paragraphs: [
          'La porta è la presa del dispositivo. Il connettore è la spina che inserisci nella presa. HDMI (High-Definition Multimedia Interface, interfaccia multimediale ad alta definizione) trasporta immagini e suono sullo stesso cavo. La spina più comune ha una forma larga e leggermente trapezoidale. DisplayPort è un’altra porta usata per collegare monitor.',
          'Il jack audio da 3,5 millimetri ha una presa rotonda. Può servire per le cuffie, per il microfono o per entrambi, secondo il simbolo vicino alla presa. Ethernet collega il computer a una rete via cavo. La presa è squadrata e la linguetta della spina scatta quando la inserisci.'
        ],
        photos: [
          ['video-out', 'video-out-1.jpg', 'L’uscita HDMI (High-Definition Multimedia Interface, interfaccia multimediale ad alta definizione) è la porta più a destra nella fila in basso.'],
          ['audio', 'audio-2.jpg', 'La spina rotonda del jack audio da 3,5 millimetri.'],
          ['ethernet', 'ethernet-1.jpg', 'La presa Ethernet è squadrata e si trova a sinistra delle porte rettangolari.']
        ],
        question: ['Quale collegamento manda insieme immagine e audio a un monitor?', ['Il jack audio', 'HDMI (High-Definition Multimedia Interface, interfaccia multimediale ad alta definizione)', 'Ethernet'], 1],
        final: ['Quale porta cerchi per collegare il computer alla rete con un cavo?', ['La presa rotonda del jack audio', 'La porta video', 'La presa Ethernet con l’incavo per la linguetta'], 2],
        finalExtra: ['Dove colleghi delle cuffie con spina rotonda da 3,5 millimetri?', ['A un jack con il simbolo delle cuffie', 'A una porta Ethernet', 'A una porta video'], 0]
      },
      {
        id: 'usb',
        title: 'USB di tipo A e di tipo C',
        paragraphs: [
          'USB (Universal Serial Bus, bus seriale universale) permette ai dispositivi di scambiare dati e, spesso, di ricevere corrente. Il tipo A ha una presa rettangolare e la spina entra in un solo verso. Il tipo C è più piccolo, ha i bordi arrotondati e si può inserire in entrambi i versi.',
          'La forma della presa dice quale spina entra. Velocità, ricarica e possibilità di collegare uno schermo dipendono da quello che supportano porta, cavo e dispositivo.',
          'Nelle porte di tipo A il nero è comune per la versione 2.0 e il blu è stato consigliato per la versione 3.0. Rosso, arancione o giallo possono segnalare, a seconda del produttore, una porta che ricarica un dispositivo anche a computer spento o altre funzioni. Cerca i simboli accanto alla porta o consulta il manuale del tuo modello.'
        ],
        usbShapes: true,
        photos: [['usb', 'usb-1.jpg', 'Su questo computer la porta blu trasferisce dati e quella arancione serve per la ricarica.']],
        sources: [
          ['Forme e funzioni del tipo C', 'https://www.usb.org/usb-type-cr-cable-and-connector-specification'],
          ['Uso del colore blu nel tipo A', 'https://compliance.usb.org/index.asp?Format=Standard&UpdateFile=USB3']
        ],
        question: ['Quale spina puoi inserire in entrambi i versi?', ['Il tipo A', 'Il tipo C', 'La spina Ethernet'], 1],
        final: ['Come verifichi se una porta di tipo C può pilotare un monitor?', ['Controlli le funzioni indicate dal produttore per la porta e il cavo', 'Cerchi il colore blu', 'Ti basta vedere che la porta è arrotondata'], 0],
        finalExtra: ['Che cosa puoi dedurre dal colore di una porta di tipo A?', ['Identifichi sempre la velocità esatta', 'Ottieni un indizio da verificare nei simboli o nel manuale', 'Sai con certezza se ricarica a computer spento'], 1]
      }
    ]
  },
  {
    id: 'bios',
    title: 'Il programma che avvia il computer',
    topics: [
      {
        id: 'avvio',
        title: 'Dal pulsante di accensione al sistema operativo',
        paragraphs: [
          'Quando premi il pulsante di accensione, parte un piccolo programma conservato su un chip della scheda madre. Si chiama firmware. Prepara e controlla i componenti principali, poi avvia il programma che carica il sistema operativo.',
          'Il BIOS (Basic Input/Output System, sistema di base di ingresso e uscita) è il sistema di avvio tradizionale. UEFI (Unified Extensible Firmware Interface, interfaccia unificata estensibile del firmware) è lo standard che oggi lo sostituisce nella maggior parte dei computer. Tra le sue funzioni c’è l’avvio protetto, che può verificare la firma del programma da avviare. Nel linguaggio comune si dice ancora «entrare nel BIOS» anche quando si apre il menu di UEFI.'
        ],
        question: ['Che cosa fa il firmware all’accensione?', ['Apre l’ultima app usata', 'Prepara i componenti e dà inizio al caricamento del sistema operativo', 'Carica la batteria del mouse'], 1],
        extra: ['Dove è conservato il firmware di avvio?', ['Nella tastiera', 'Su un chip della scheda madre', 'Nella memoria di lavoro volatile'], 1],
        final: ['Qual è il rapporto tra il sistema di avvio tradizionale e quello moderno?', ['Il sistema moderno è una memoria video', 'Il sistema tradizionale si avvia solo dopo aver aperto il desktop', 'Lo standard moderno sostituisce quello tradizionale e può controllare l’avvio con una firma'], 2]
      }
    ]
  },
  {
    id: 'chipset',
    title: 'Il chipset',
    topics: [
      {
        id: 'collegamenti',
        title: 'Un aiuto per collegare più dispositivi',
        paragraphs: [
          'Il chipset è un chip, o un insieme di chip, della scheda madre. Aiuta a far arrivare al processore i dati di vari dispositivi collegati, per esempio da porte per chiavette e unità di archiviazione. Alcuni componenti comunicano direttamente con il processore. Il chipset aggiunge altri collegamenti e può influire sul numero di porte disponibili.'
        ],
        question: ['A cosa serve il chipset?', ['A leggere le immagini sullo schermo', 'A disegnare i caratteri', 'A gestire collegamenti tra il processore e vari dispositivi'], 2],
        extra: ['Tutti i dispositivi devono passare dal chipset per comunicare con il processore?', ['Sì, anche quelli collegati direttamente al processore', 'Sì, ma solo quando il computer è acceso', 'Alcuni lo usano e altri comunicano direttamente con il processore'], 2],
        final: ['Che cosa può cambiare se due schede madri usano chipset diversi?', ['Il numero e il tipo di collegamenti disponibili', 'Il significato di memoria volatile', 'La forma delle cuffie'], 0]
      }
    ]
  }
];
