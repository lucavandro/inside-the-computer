# Dentro il computer

**Sito originale:** [ayan-1829.github.io/inside-the-computer](https://ayan-1829.github.io/inside-the-computer/)

Una guida interattiva al funzionamento di un computer da scrivania. Seleziona un componente per esplorarlo, dal case alla scheda madre, alla CPU e all’ALU, fino alle singole porte logiche e ai chip reali.

## Che cosa puoi esplorare

- **Il computer a più livelli.** Parti dalla scrivania, entra nel case, poi nella scheda madre, nella CPU e nell’ALU fino a una singola porta logica. Ogni livello ha uno schema e una spiegazione. Il percorso di navigazione e la panoramica ti permettono di raggiungere direttamente qualsiasi componente.
- **34 chip reali**, con piedinature tratte dalle schede tecniche e una vista interna. Comprendono processori, memorie, chip per firmware e temporizzazione, interfacce di bus, ALU, unità di scorrimento, regolatori di tensione e chip audio e seriali.
- **Un emulatore Intel 8086.** Scegli un programma di esempio o scrivi codice assembly. Eseguilo istruzione per istruzione e osserva i dati lungo i bus degli indirizzi, dei dati e di controllo mentre cambiano registri, flag e memoria. L’emulatore copre le istruzioni documentate dell’8086, le modalità di indirizzamento, le operazioni su stringhe e la stampa DOS tramite `INT 21h`.
- **Circuiti interattivi.** Prova le porte logiche con le tabelle di verità, segui la propagazione dei segnali in un sommatore completo, usa l’ALU a 4 bit con nove operazioni, il barrel shifter a 8 bit e il comparatore a 4 bit. Puoi anche seguire il ciclo di lettura, decodifica ed esecuzione delle istruzioni.
- **Animazioni con narrazione.** In 18 schemi puoi seguire il funzionamento delle periferiche, del pulsante di accensione, della CPU, della scheda madre, della RAM, della scheda grafica, dell’SSD, del disco rigido, dell’alimentatore e del raffreddamento. A ogni passo si illumina il componente coinvolto.
- **La sequenza di accensione**, narrata in nove passaggi dall’alimentazione di standby al desktop. Per avviarla, premi il pulsante di accensione nello schema della scrivania.
- **Modelli 3D** dei componenti della pagina iniziale e del computer sulla scrivania. Apri la **Vista 3D** per ruotare, ingrandire e aprire un modello. Le etichette rimandano alle schede dei componenti. Se modifichi un modello, rigenera le miniature con `node build/render-3d-thumbs.mjs`.
- **Componenti trascinabili** nella vista della scrivania e della scheda madre, per vedere cosa c’è sotto.
- **Comandi per mouse, tastiera e touch.** I componenti e i controlli sono raggiungibili con la tastiera. Su smartphone trovi pulsanti più grandi e un elenco dei componenti. Il sito rispetta la preferenza di riduzione del movimento.
- **Foto reali** di 143 componenti, accanto agli schemi. Mostrano computer e periferiche montati e smontati, schede madri, unità di archiviazione, die di silicio, sei delle sette porte logiche e 29 dei 34 chip. Le foto provengono da Wikimedia Commons e riportano i crediti.
- **Una visita guidata** accessibile da **Come esplorare**, con indicatori dei componenti selezionabili e il conteggio di quelli già esplorati.
- **Tema chiaro e scuro**, con la preferenza salvata nel browser.

## A chi si rivolge

A studenti, appassionati e a chi vuole capire che cosa accade dentro un computer, come funziona un’ALU o come si leggono i pin di un chip.

Realizzato da **Ayan Sarkar**, docente di informatica alla Green University of Bangladesh. [Sito dell’autore](https://ayan-1829.github.io/)

## Ebook stampabile

Apri **Ebook** dalla barra del sito. L’indice porta alle schede illustrate e **Stampa / Salva PDF** apre il dialogo di stampa del browser in formato A4. Scegli **Salva come PDF** come destinazione.

`node build/build.mjs` rigenera `ebook.html` insieme alle altre pagine usando i testi, le foto e gli schemi del sito. Dopo ogni aggiunta, rimozione o modifica dei contenuti, esegui la build e includi l’ebook rigenerato. Le esclusioni della sezione Intel 8086 sono definite in `build/ebook.mjs`.

## Verifiche locali

Servono Node.js 22 o successivo, npm e Python 3. Prepara le dipendenze su Windows con PowerShell:

```powershell
npm ci
python -m venv .venv
.venv/Scripts/python.exe -m pip install -r requirements-test.txt
npx playwright-core install chromium
npm test
```

Su Linux o macOS usa `.venv/bin/python -m pip install -r requirements-test.txt`. `ITC_PYTHON` permette di indicare un interprete con Capstone già installato. `ITC_CHROME` permette di usare un eseguibile Chromium o Chrome già presente al posto del browser scaricato da Playwright.

`npm test` rigenera il sito e riesegue l’intera suite. Usa `npm run test:unit` per i controlli del catalogo, delle simulazioni e delle codifiche e `npm run test:e2e` per verificare nel browser il sito già rigenerato.

## Privacy

Le visite vengono contate in forma anonima e senza cookie. Il sito registra quali componenti sono stati aperti e per quanto tempo. Il server genera un identificativo che cambia ogni giorno e dal quale non si può risalire all’indirizzo IP. Aggiunge una posizione approssimativa (paese, regione e città) ricavata dalla rete. Gli indirizzi IP non vengono conservati. Il sito rispetta i segnali Global Privacy Control e Do Not Track.

Dopo 15 pagine o 5 minuti nella stessa visita, il sito può chiederti una valutazione da una a cinque stelle, con un commento facoltativo. Le valutazioni vengono inviate solo se scegli di farlo. Il browser conserva il conteggio delle pagine, il tempo trascorso e l’esito della domanda. Se la chiudi, riappare dopo almeno 30 giorni.
