# Dentro il computer

## Scopo e distribuzione

Dentro il computer è un sito didattico statico in italiano. Consente di esplorare un PC e le sue periferiche, dall’insieme fino all’architettura dei singoli componenti, alle porte logiche e ai circuiti integrati reali. Funziona con HTML, CSS e JavaScript nel browser. Per distribuire il sito basta un hosting statico. L’indirizzo canonico viene da `build/site.config.json` e può essere sostituito con `SITE_URL` durante la build.

## Esplorazione

- La pagina iniziale mostra il computer assemblato con componenti e periferiche selezionabili. Ogni scheda ha un URL diretto. Diagrammi, percorso di navigazione, panoramica e lista mobile consentono di passare tra i livelli.
- Le schede presentano descrizioni, funzioni, specifiche, esempi, collegamenti e curiosità dove disponibili. Le gallerie mostrano foto con didascalia, autore, licenza e fonte. Gli approfondimenti rimandano a video e articoli esterni.
- Le visite guidate, il tema e il progresso di esplorazione usano preferenze locali. Comandi e schede restano utilizzabili tramite tastiera o touch. La pagina mantiene leggibili le descrizioni anche senza JavaScript.
- Le viste 3D dei componenti supportati espongono comandi per ruotare, ingrandire e mostrare le parti interne. Le etichette portano alle schede corrispondenti.

## Simulazioni e animazioni

- Porte logiche e sommatore sincronizzano gli ingressi con le tabelle di verità. I diagrammi permettono di provare registri, multiplexer, scorrimenti, confronto e operazioni dell’ALU.
- L’unità di controllo illustra il ciclo di lettura, decodifica ed esecuzione. Il simulatore Intel 8086 consente di scegliere esempi, scrivere assembly compatibile, avanzare di una fase e osservare registri, flag, memoria e bus.
- Le animazioni di componenti e accensione presentano passaggi con testo e narrazione quando è disponibile una voce italiana. I controlli audio riguardano il sito interattivo.

## Ebook

- La barra del sito apre `ebook.html`. L’indice principale presenta otto capitoli introduttivi per ragazzi di 14 anni. Il capitolo su ingresso e uscita illustra i connettori principali e confronta i tipi A e C. I capitoli spiegano le sigle quando le introducono.
- I capitoli su processore, scheda madre, memoria di lavoro, grafica, archiviazione e chipset includono fotografie con didascalia e crediti. Su schermi ampi la foto affianca il passaggio a cui si riferisce. Su schermi stretti e in stampa compare sotto il testo. I paragrafi senza illustrazioni usano la larghezza della colonna e le parole chiave sono in grassetto nei capitoli e negli approfondimenti.
- Gli approfondimenti facoltativi si aprono dalla loro voce nell’indice. Hanno un indice delle schede, con schemi statici, foto con crediti, tabelle di verità e spiegazioni passo per passo.
- Ogni capitolo introduttivo termina con una verifica a scelta multipla. La verifica finale copre tutti gli otto capitoli con domande diverse. La correzione mostra il punteggio, le risposte corrette e i collegamenti ai singoli argomenti da ripassare. Le risposte possono essere azzerate e non vengono salvate.
- L’ebook esclude la sezione Intel 8086, i relativi chip e gli approfondimenti dedicati. I circuiti generali della CPU e dell’ALU restano consultabili.
- L’ebook non riproduce narrazione e non carica il motore audio o i video incorporati. Gli eventuali approfondimenti multimediali sono semplici link esterni.
- **Stampa / Salva PDF** apre il dialogo di stampa. Il layout A4 include copertina, indice, numeri di pagina e domande compilabili a mano. Nasconde la barra dei comandi, le correzioni e gli approfondimenti quando sono chiusi.
- Sito ed ebook condividono il catalogo tecnico, le foto e i diagrammi. `js/data/ebook-course.mjs` contiene i testi introduttivi e le verifiche dell’ebook. La build riflette le modifiche al catalogo nel corpo e nell’indice degli approfondimenti.

## Sorgenti e verifiche

- `js/data/` contiene il catalogo e i testi. `js/scenes/` disegna i diagrammi. `js/panel.js` costruisce le sezioni condivise. `build/template.html` e `build/ebook-template.html` definiscono le pagine.
- `npm run build` rigenera `index.html`, `parts/`, `ebook.html`, `sitemap.xml`, `robots.txt` e `favicon.svg`. Si modificano i sorgenti condivisi e i template.
- `npm test` esegue build, test unitari e di integrazione e test end-to-end in Chromium. I controlli coprono rendering e sincronizzazione dell’ebook, definizioni dei chip, parlato, simulatore 8086 e codifiche confrontate con Capstone. I test nel browser coprono navigazione, comandi didattici, anteprima 3D ed ebook con verifica della stampa PDF.
