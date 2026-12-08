/* ==========================================================
   data/devices.js
   Input and output devices connected to the computer.
   `device: 'input' | 'output'` puts a part in the "Connected devices"
   section instead of "Inside it", with a coloured tag.
   Edit the text here, then run: node build/build.mjs
   ========================================================== */

/* ---------------- Output devices ---------------- */
def('monitor',{name:'Monitor',parent:'computer',level:2,scene:'monitor',device:'output',tip:'Dispositivo di uscita: mostra l\'immagine',
 short:'Lo schermo che mostra tutto ciò che il computer produce.',
 what:'Un monitor è un display realizzato in milioni di pixel, ciascuno costruito da subpixel rossi, verdi e blu. La maggior parte sono pannelli LCD illuminati da un retroilluminazione; i pannelli OLED fanno luce in ogni pixel direttamente.',
 does:'Riceve un segnale video dalla scheda grafica su HDMI o DisplayPort e ridisegna l\'intera immagine molte volte al secondo.',
 why:'La risoluzione decide come le cose taglienti guardare, aggiornare il tasso come il movimento liscio si sente, e il tempo di risposta come il movimento veloce sfocato ottiene.',
 ex:[['Dell UltraSharp','Monitor di ufficio e design'],['LG UltraGear','Monitor di gioco, 144 Hz e su'],['Samsung Odyssey','Monitor di gioco curvi e OLED'],['Visualizza l\'Apple Studio','display 5K per Mac']],
 specs:[['Risoluzione','1920 × 1080 (Full HD) a 3840 × 2160 (4K)'],['Tasso di rifrazione','60–360 Hz'],['Tipi di pannello','IPS, VA, TN, OLED'],['Connessione','HDMI, DisplayPort, USB-C']],
 fact:'Un monitor 4K ha circa 8,3 milioni di pixel e quasi 25 milioni di subpixel, ciascuno impostato sulla luminosità giusta molte volte ogni secondo.',
 rel:[['display-outputs','Collega la scheda grafica'],['video-out','O nei video della scheda madre'],['gpu','Disegna ogni cornice che mostra']]});

def('speakers',{name:'Altoparlanti',parent:'computer',level:2,scene:'speakers',device:'output',tip:'Dispositivo di uscita: suona il suono',
 short:'Trasforma i segnali audio elettrici del computer in onde sonore che puoi sentire.',
 what:'Un altoparlante ha una bobina attaccata a un cono di carta o plastica, seduto nel campo di un magnete. La corrente attraverso la bobina spinge il cono avanti e indietro, che spinge l\'aria.',
 does:'Il chip audio del computer converte il suono digitale in un segnale analogico con un DAC (digital-to-analog converter), il segnale viene amplificato e inviato ai diffusori o alle cuffie.',
 why:'Il suono dà feedback, avvisi e immersione nei giochi, videochiamate e musica.',
 ex:[['Altoparlanti desktop Stereo','Canali sinistro e destro'],['Sistemi 2.1','Due altoparlanti più un subwoofer per il basso'],['Cuffie','Piccoli diffusori accanto alle orecchie'],['Altoparlanti USB','Contare il proprio DAC']],
 specs:[['Audizione umana','circa 20 Hz a 20 kHz'],['Connessione','jack da 3,5 mm, USB, Bluetooth, ottica'],['Potenza','alcuni watt a oltre 100 W']],
 fact:'Negozi audio di qualità CD 44.100 campioni al secondo per ogni canale, appena oltre il doppio il più alto campo umano può sentire.',
 rel:[['audio','Collegare i jack audio'],['usb','O connettersi a USB']]});

def('printer',{name:'Stampante',parent:'computer',level:2,scene:'printer',device:'output',tip:'Dispositivo di uscita: mette le pagine su carta',
 short:'Mette il testo e le immagini dal computer su carta.',
 what:'Le stampanti a getto d\'inchiostro spruzzano piccole gocce di inchiostro. Le stampanti laser utilizzano un\'elettricità laser e statica per posizionare il toner in polvere sulla carta, poi lo scioglino in posizione con il calore.',
 does:'Il computer invia ogni pagina come dati su USB, Wi-Fi o la rete. Il processore della stampante funziona dove ogni punto dovrebbe andare.',
 why:'Le stampanti trasformano i documenti digitali in copie fisiche per forme, foto e lavori scolastici.',
 ex:[['LaserJet HP','Stampanti laser'],['Epson EcoTank','Inkjet con serbatoi di inchiostro ricaricabili'],['Canone PIXMA','Home stampanti a getto d\'inchiostro'],['Stampanti 3D','Costruire gli oggetti strato per strato']],
 specs:[['Risoluzione','circa 600–4,800 punti per pollice'],['Velocità','circa 10–40 pagine al minuto'],['Connessione','USB, Wi-Fi, Ethernet']],
 fact:'Una testina di stampa a getto d\'inchiostro ha centinaia di ugelli, ogni goccioline di cottura solo alcuni picolitri di dimensioni, migliaia di volte al secondo.',
 rel:[['usb','Spesso si collega da USB'],['ethernet','Le stampanti di Office si uniscono alla rete']]});

/* ---------------- Input devices ---------------- */
def('keyboard',{name:'Tastiera',parent:'computer',level:2,scene:'keyboard',device:'input',tip:'Dispositivo di input: tipi di testo e comandi',
 short:'Il modo principale per digitare testo e comandi nel computer.',
 what:'Una tastiera è una griglia di interruttori, uno sotto ogni chiave. Un piccolo chip di controllo all\'interno esegue la scansione della griglia molte volte al secondo per vedere quali chiavi vengono premete.',
 does:'Quando premi una chiave invia un codice al computer tramite USB o Bluetooth, il sistema operativo trasforma il codice in un carattere in base al layout della lingua.',
 why:'E \'ancora il modo più veloce per la maggior parte delle persone di entrare testo, e tastiere scorciatoie velocizzare quasi ogni compito.',
 ex:[['Tastiere a membrana','Tranquillo ed economico, con cupole di gomma sotto le chiavi'],['Tastiere meccaniche','Un interruttore separato sotto ogni chiave'],['Logitech MX Keys','Tastiera d\'ufficio popolare'],['Tastiere per computer portatile','Interruttori a forbice a basso profilo']],
 specs:[['Chiavi','circa 104–108 su un layout full-size'],['Tasso di inquinamento','125–1.000 Hz, più alto su alcuni modelli di gioco'],['Connessione','USB, Bluetooth, wireless a 2,4 GHz']],
 fact:'Tastiere a buon mercato possono perdere alcune combinazioni di tre o più tasti tenuti insieme. Tastiere di gioco pubblicizzano “n-key rollover”, il che significa che ogni chiave viene rilevata non importa quante sono premete.',
 rel:[['usb','Si inserisce in una porta USB'],['cpu','Ogni pressa chiave diventa un interruzione delle maniglie della CPU']]});

def('mouse',{name:'Mouse',parent:'computer',level:2,scene:'mouse',device:'input',tip:'Dispositivo di ingresso: sposta il puntatore',
 short:'Un dispositivo di puntamento che sposta il puntatore sullo schermo e clicca sulle cose.',
 what:'I topi moderni utilizzano un piccolo sensore ottico, come una fotocamera a bassa risoluzione molto veloce, che prende migliaia di immagini della superficie sotto di esso ogni secondo.',
 does:'Un chip confronta le immagini per capire fino a che punto il mouse si è spostato, e invia il movimento e i clic del pulsante al computer, che sposta il puntatore.',
 why:'Puntare e fare clic sui computer resi utilizzabili da persone che non vogliono digitare i comandi.',
 ex:[['Logitech MX Master','Mouse dell\'ufficio'],['Razer DeathAdder','Gioco del mouse'],['Topolino magico','Superficie superiore sensibile al tocco'],['Tracciamento','Rimane ancora mentre si rotola la palla']],
 specs:[['Risoluzione del sensore','circa 800–30.000 DPI'],['Tasso di inquinamento','125–8,000 Hz'],['Connessione','USB, Bluetooth, wireless a 2,4 GHz']],
 fact:'Douglas Engelbart ha dimostrato il primo mouse del computer, una scatola di legno con due ruote, nel suo famoso 1968 “Madre di Tutte le Demos”.',
 rel:[['usb','Si inserisce in una porta USB'],['monitor','Sposta il puntatore che vedi su di esso']]});

def('joystick',{name:'Joystick',parent:'computer',level:2,scene:'joystick',device:'input',tip:'Dispositivo di ingresso: bastone per giochi e simulatori',
 short:'Un bastoncino inclinabile che dà un controllo regolare e preciso nei giochi e nei simulatori.',
 what:'Un joystick è un bastone che ruota su una base, con pulsanti sul manico e sulla base. I sensori misurano quanto è inclinato lungo ogni asse.',
 does:'La sua posizione è letta come valori analogici, dai potenziometri o dai sensori magnetici a effetto Hall, convertiti in numeri e inviati su USB molte volte al secondo.',
 why:'I joystick danno un controllo proporzionale: inclinare un po \'per un piccolo movimento, molto per uno grande. Che si adatta ai simulatori di volo, giochi spaziali e macchine come gru e sedie a rotelle alimentate.',
 ex:[['Thrustmaster T.16000M','Joystick simulatore di volo'],['Logitech Extreme 3D Pro','Joystick di bilancio popolare'],['Impostazioni HOTAS','Bastone separato e orlo per sommità di volo']],
 specs:[['Assi','di solito 2–4 (sinistra-destra, avanti-indietro, twist, throttle)'],['Sensori','potenziometri o sensori a effetto Hall'],['Connessione','USB']],
 fact:'I joystick ad effetto Hall misurano la posizione di un magnete senza toccarlo, quindi non si consumano e si allontanano dal modo in cui i sensori di contatto scorrevoli più vecchi possono.',
 rel:[['usb','Si inserisce in una porta USB'],['gamepad','Un\'alternativa a due mani']]});

def('gamepad',{name:'Controller di gioco',parent:'computer',level:2,scene:'gamepad',device:'input',tip:'Dispositivo di ingresso: gamepad a due mani',
 short:'Un controller a due mani con bastoncini, trigger e pulsanti, utilizzato per i giochi.',
 what:'Un controller di gioco, o gamepad, combina due bacchette, un cuscinetto di direzione, trigger analogici e un set di pulsanti in una forma fatta per essere tenuto in entrambe le mani.',
 does:'Rapporti le posizioni di bastone, la pressione di attivazione e il pulsante preme al computer, e riceve i segnali indietro che lo rendono vibrare.',
 why:'I controllori rendono molti giochi più comodi di una tastiera e del mouse, e sono standard per i giochi di console-stile su PC.',
 ex:[['Controller wireless Xbox','Ampiamente supportato su Windows'],['Sony DualSense','Il controller PlayStation 5 funziona anche su PC'],['8BitDo','Controller in stile retrò']],
 specs:[['Ingressi','2 tasti, D-pad, 2 trigger analogici, 10+ pulsanti'],['Feedback','vibrazione, trigger adattativi su alcuni'],['Connessione','USB, Bluetooth, adattatore wireless']],
 fact:'Poiché un controller riceve anche i dati per guidare i suoi motori e le sue luci di vibrazione, è tecnicamente sia un ingresso che un dispositivo di uscita.',
 rel:[['usb','Collegamento tramite USB o Bluetooth'],['joystick','Un\'alternativa singlestick']]});

def('power-button',{name:'Pulsante di accensione',parent:'computer',level:2,scene:'power-button',device:'input',tip:'Dispositivo di ingresso: dice al computer di accendere o spegnere',
 short:'Un piccolo pulsante sul caso che invia un segnale alla scheda madre per attivare o disattivare il computer.',
 what:'Il pulsante di accensione è un interruttore di accensione momentaneo, cablato da un sottile cavo a due fili all’intestazione del pannello frontale sulla scheda madre (i pin etichettati PWR_SW).',
 does:'La scheda madre, che rimane sveglia sulla potenza di standby +5VSB dell\'alimentatore, nota questo e dice all\'alimentatore di accendere le sue uscite principali. Successivamente le presse chiedono al sistema operativo di spegnere o dormire, e tenendo premuto il pulsante per diversi secondi costringe l\'alimentazione.',
 why:'Poiché il pulsante invia solo un segnale, il computer può decidere come reagire: start up, wake, sleep, shut down cleanly or force off. È anche per questo che un computer che sembra spento non è veramente morto: il circuito del pulsante di alimentazione, la sveglia della tastiera e la sveglia di rete tutti funzionano su alimentazione standby.',
 ex:[['Pulsante frontale cassa','Filato all\'intestazione PWR_SW'],['Chiave di potere del computer portatile','Leggi da un piccolo controller incorporato'],['Interruttore di potenza sul PSU','Un rocker separato che taglia completamente la potenza AC']],
 specs:[['Tipologia','Momentary (push-to-make) interruttore'],['Segnale','PWR_SW#, basso attivo (pulito a terra)'],['Cablaggio','Intestazione frontale a 2 pin sulla scheda madre'],['Corre su','Potenza standby +5VSB dalla PSU']],
 fact:'Tenere premuto il pulsante di accensione per diversi secondi taglia l\'alimentazione anche se il computer è congelato, perché quel override è fatto dall\'hardware sulla scheda madre, non dal sistema operativo.',
 rel:[['motherboard','Legge il segnale PWR_SW#'],['psu','Acceso dal segnale PS_ON# della scheda madre'],['bios','Il firmware che viene eseguito una volta che l\'alimentazione è in alto']]});

def('webcam',{name:'Webcam',parent:'computer',level:2,scene:'webcam',device:'input',tip:'Dispositivo di ingresso: telecamera per le chiamate video',
 short:'Una piccola fotocamera che invia video dal vivo al computer.',
 what:'Una webcam è una piccola fotocamera digitale con una lente, un sensore di immagine (solitamente CMOS) e spesso un microfono incorporato.',
 does:'Il sensore cattura molti frame al secondo, un chip li compressa, e vengono inviati tramite USB al computer per le chiamate video, lo streaming o la registrazione.',
 why:'Webcams ha fatto videochiamate, lezioni online e streaming live possibile da qualsiasi scrivania.',
 ex:[['Logitech C920','Popolari 1080p webcam'],['Fotocamere per computer portatili','Costruito nella lunetta dello schermo'],['Telecamere di Windows Ciao','Telecamere a infrarossi per il sign-in faccia']],
 specs:[['Risoluzione','720p a 4K'],['Tasso di telaio','30 o 60 fotogrammi al secondo'],['Connessione','USB']],
 fact:'Ogni pixel su un sensore della fotocamera vede un solo colore attraverso un piccolo filtro. L\'immagine a colori è ricostruita dal software da un mosaico di pixel rossi, verdi e blu, chiamato un filtro Bayer.',
 rel:[['usb','Si inserisce in una porta USB'],['monitor','Di solito si siede sopra di esso']]});

def('mic',{name:'Microfono',parent:'computer',level:2,scene:'mic',device:'input',tip:'Dispositivo di ingresso: trasforma il suono in un segnale elettrico',
 short:'Trasforma le onde sonore in un segnale elettrico che il computer può registrare o trasmettere.',
 what:'Un microfono ha un sottile diaframma che vibra con un suono in entrata. La maggior parte dei microfoni della scrivania sono condensatori o tipi dinamici, costruiti in una capsula su un piccolo stand.',
 does:'La vibrazione del diaframma è trasformata in un piccolo segnale elettrico, che un ADC (analog-to-digital converter) campioni in audio digitale per chiamate, registrazioni e assistenti vocali.',
 why:'Un microfono chiaro è ciò che rende le videochiamate, lo streaming, la chat vocale e i comandi vocali comprensibili dall\'altra parte.',
 ex:[['USB scrivania mic','Popolare per lo streaming e le chiamate'],['Microfono auricolare','Costruito in un auricolare di gioco o chiamata'],['Portatile mic array','Piccoli microfoni incorporati nella lunetta']],
 specs:[['Tipi','Condensatore (sensibile) o dinamico (regolato)'],['Connessione','USB, jack da 3,5 mm, o incorporato'],['Modello di pick-up','Cardioide (fronte), omnidirezionale, o stereo']],
 fact:'Un microfono condensatore ha bisogno di una piccola tensione, chiamata potenza fantasma, per caricare la sua capsula — senza di essa, il microfono rimane silenzioso anche se tutto il resto è collegato correttamente.',
 rel:[['usb','Si inserisce in una porta USB'],['webcam','Spesso incorporato nello stesso dispositivo'],['speakers','L\'equivalente di uscita']]});
