# Specifiche, test e pubblicazione

Prima di procedere, conferma di aver capito la richiesta e indica eventuali idee o suggerimenti pertinenti.

1. Leggi `SPECS.md` all’inizio di ogni richiesta. Mantienilo aderente al comportamento verificato del progetto e aggiornalo quando la richiesta introduce nuove funzionalità. Se la richiesta contrasta con un vincolo, spiega il conflitto e chiedi indicazioni prima di modificare il progetto.
2. Mantieni i test unitari, i controlli di build e i test end-to-end. Se manca un livello di verifica, aggiungilo. Per ogni modifica aggiungi o adegua test mirati al comportamento richiesto e alle regressioni pertinenti.
3. Esegui `npm test` dopo ogni modifica. Il comando rigenera il sito e riesegue l’intera suite. Se un test fallisce, indaga, correggi la causa e ripeti l’intera suite.
4. Dopo il superamento dei test, verifica lo staging e crea un commit con tutte le modifiche della richiesta, compresi i file generati. Esegui automaticamente il push sul branch del repository e verifica il commit sul remoto. Prima di includere modifiche locali estranee alla richiesta, segnalale e chiedi indicazioni.

## Contenuti del sito ed ebook

Quando aggiungi, rimuovi o modifichi testi, schede, immagini o schemi, esegui `node build/build.mjs` e includi l’aggiornamento di `ebook.html` insieme alle pagine del sito.

Intervieni sui sorgenti condivisi. `build/ebook.mjs` genera l’ebook dagli stessi dati e diagrammi del sito. Mantieni l’esclusione della sezione Intel 8086 e dei relativi approfondimenti, la stampa A4 e l’assenza di riproduzione vocale nell’ebook.
