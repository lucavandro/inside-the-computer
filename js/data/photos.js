/* ==========================================================
   data/photos.js
   Real photographs for the parts that have a picture of their own: first the
   part as you would see it, then what it looks like opened up or taken apart. All are from Wikimedia
   Commons under free licences, credited where they are shown.
   PHOTOS[id] = [[file in img/photos/, width, height, caption, author, licence, licence URL, source page], …]
   ========================================================== */
var PHOTOS = {
  "webcam": [
    ["webcam-out-2.jpg", 900, 506, "Una webcam USB, clipped nella parte superiore di un monitor.", "WrS.tm.pl", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:USB_webcam_for_PC.jpg"],
    ["webcam-0.jpg", 900, 506, "All'interno di una webcam: la lente (a destra) e il chip del processore dell'immagine (a sinistra) sulla scheda della fotocamera.", "Raimond Spekking", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Acer_TravelMate_P253-M-32344G50Maks_-_Webcam_module_-_Sunplus_SPCA2062B-0135.jpg"],
    ["webcam-11.jpg", 900, 506, "Un modulo della fotocamera smontato: l'obiettivo, la sua bobina di messa a fuoco e il sensore dell'immagine.", "Raimond Spekking", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Samsung_SGH-D880_-_camera_exploded-0920.jpg"]],
  "mic": [
    ["mic-5.jpg", 900, 245, "Un microfono.", "Nikolai Beier", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:DPA_dfacto_Vocal_wired_first_edition.jpg"],
    ["mic-inside-3.jpg", 900, 506, "Un modulo microfono si è aperto: la griglia, la capsula all'interno della sua schiuma, e la piccola scheda di circuito dietro di esso.", "Raimond Spekking", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Blaupunkt_CR-4500_-_microphone_module-9569.jpg"],
    ["mic-parts-0.jpg", 900, 675, "Un microfono portatile smontato: griglia, capsula, corpo e cavo.", "Dmitry G", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Disassembled_Oktava_microphone.JPG"],
    ["mic-3.jpg", 900, 692, "Electret capsule microfono, il tipo all'interno della maggior parte dei microfoni computer e cuffie.", "a Wikimedia Commons contributor", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Electret_condenser_microphone_capsules.jpg"]],
  "speakers": [
    ["speakers-5.jpg", 900, 590, "Un paio di altoparlanti per computer USB.", "Evan-Amos", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Logitech-usb-speakers.jpg"],
    ["speaker-9.jpg", 900, 610, "Il retro di un altoparlante: il magnete e il telaio metallico che tiene il cono.", "Mister rf", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:P21653A_loudspeaker_-_back_side_view.jpg"],
    ["speaker-0.jpg", 900, 877, "La corrente attraverso di essa spinge contro il magnete e muove il cono.", "Peter Hebels", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Voicecoil_of_large_speaker.jpg"]],
  "keyboard": [
    ["keyboard-out-3.jpg", 900, 343, "Una tastiera del computer.", "D-Kuru", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Razer_Ornata_Chroma_keyboard-top_PNr%C2%B00463.jpg"],
    ["keyboard-2.jpg", 900, 506, "All'interno di una tastiera: i fogli di membrana con un contatto sotto ogni chiave, e il pannello di controllo.", "Deskthority user Tuxsavvy", "Public domain", "", "https://commons.wikimedia.org/wiki/File:APC_membrane_switch_(Type_III)_-_controller.jpg"],
    ["keyboard-0.jpg", 900, 656, "Le cupole di gomma sotto le chiavi. Premere uno spinge i contatti della membrana insieme.", "Asiir at English Wikipedia", "CC BY-SA 2.5", "https://creativecommons.org/licenses/by-sa/2.5/", "https://commons.wikimedia.org/wiki/File:Membrane_keyboard.jpg"]],
  "mouse": [
    ["mouse-out-3.jpg", 900, 596, "Un mouse per computer cablato.", "Raysonho @ Open Grid Scheduler / Grid Engine", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:ComputerMouseCloseup3.jpg"],
    ["mouse-6.jpg", 900, 675, "All'interno di un mouse ottico: la ruota di scorrimento, i pulsanti e la scheda del sensore.", "Kent Madsen", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Disassembled,_rival_optical_mouse,_steelseries,_bottom.jpg"],
    ["mouse-11.jpg", 900, 506, "Il chip del sensore ottico e la sua lente, che guardano la superficie della scrivania muoversi.", "Raimond Spekking", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Logitech_M210_-_LED,_lens_and_optical_mouse_sensor-2426.jpg"]],
  "monitor": [
    ["monitor-11.jpg", 818, 900, "Un monitor LCD.", "Zzubnik; derivative work by AGreue", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Computer_monitor_remix_transparent.png"],
    ["monitor-in-2.jpg", 900, 619, "Il pannello LCD prelevato da un monitor, con le sue schede guida lungo il bordo superiore.", "Raimond Spekking", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Acer_Extensa_5220_-_AU_Optronics_B154EW02-4911.jpg"],
    ["monitor-in-6.jpg", 900, 498, "Il retroilluminazione di un monitor più vecchio: le lampade dietro il pannello che brillano attraverso i pixel.", "Raimond Spekking", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Chi_Mei_V315B1-L05_-_fluorescent_lamps_backlit-0380.jpg"]],
  "printer": [
    ["printer-out-11.jpg", 900, 675, "Una stampante a getto d'inchiostro.", "3dball at Chinese Wikipedia", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Hp_business_inkjet_3000.jpg"],
    ["printer-1.jpg", 900, 675, "All'interno di una stampante a getto d'inchiostro: il carrello che trasporta le cartucce d'inchiostro lungo la sua rotaia.", "Klosito", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Inkjet_printer_No_case,_front_side.JPG"],
    ["printer-5.jpg", 900, 675, "Teste di stampa e cartucce di inchiostro: ciano, magenta, giallo e nero.", "DMahalko", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:HP_Business_Inkjet_1200n_-_Continuous_Ink_System_-_Printhead_cover_open.jpg"]],
  "joystick": [
    ["joystick-11.jpg", 900, 675, "Un joystick di volo per un computer.", "Wesha", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/", "https://commons.wikimedia.org/wiki/File:Saitek_Aviator_Joystick_-_1.jpg"],
    ["joystick-4.jpg", 900, 900, "Un bastone analogico: due potenziometri misurano sinistra-destra e in avanti-indietro.", "Raimond Spekking", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:PDP_Afterglow_PL-3702_for_Xbox_360_-_Joystick_potentiometer-8607.jpg"]],
  "gamepad": [
    ["gamepad-out-1.jpg", 900, 820, "Un controller di gioco (Xbox 360).", "Evan-Amos", "Public domain", "", "https://commons.wikimedia.org/wiki/File:Xbox-360-Wireless-Controller-White.jpg"],
    ["gamepad-2.jpg", 900, 675, "All'interno di un controller di gioco: la scheda del circuito, il chip del controller e i contatti del pulsante.", "Eoin Houston", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Gamecontrollerinternal.jpg"],
    ["gamepad-4.jpg", 900, 600, "Un controller smontato: la scheda, i pulsanti in gomma e la custodia.", "Multicherry", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:200_in_1_Famiclone_Retro_Mini_Controller_(disassembled_view_2).jpg"]],
  "cpu": [
    ["cpu-4.jpg", 900, 506, "Processori desktop. Il chip stesso è sotto il coperchio metallico.", "Мой Компьютер", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/", "https://commons.wikimedia.org/wiki/File:14-%D1%8B%D0%B9_%D0%BF%D1%80%D0%BE%D0%B2%D0%B0%D0%BB_Intel_%D0%97%D0%B0%D1%87%D0%B5%D0%BC_%D0%BF%D0%BE%D1%8F%D0%B2%D0%B8%D0%BB%D0%B8%D1%81%D1%8C_14900K,_14700K_%D0%B8_14600K-00.16.50.016_(%D0%9C%D0%BE%D0%B9_%D0%9A%D0%BE%D0%BC%D0%BF%D1%8C%D1%8E%D1%82%D0%B5%D1%80).png"],
    ["cpu-6.jpg", 900, 675, "Una mappa di un vero e proprio processore muore: quattro core, cache condivisa, grafica e il controller di memoria.", "Intel in Deutschland", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/", "https://commons.wikimedia.org/wiki/File:4th_Generation_Intel%C2%AE_Core%E2%84%A2_Processor_Die_Map.jpg"]],
  "motherboard": [
    ["motherboard-6.jpg", 826, 900, "Una scheda madre (micro-ATX): presa della CPU, slot RAM, slot di espansione e connettori.", "Jacek Halicki", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:2023_P%C5%82yta_g%C5%82%C3%B3wna_ASRock_A320M-DVS.jpg"],
    ["motherboard-4.jpg", 748, 900, "Una moderna scheda madre ATX.", "Jacek Halicki", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:2023_P%C5%82yta_g%C5%82%C3%B3wna_Asus_ROG_STRIX_Z690-A_GAMING_WIFI.jpg"]],
  "ram": [
    ["ram-0.jpg", 900, 345, "Un modulo RAM DDR4, come viene venduto, con il suo dissipatore di calore.", "ElooKoN", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:RAM_Module_(SDRAM-DDR4).jpg"],
    ["ram-1.jpg", 900, 218, "Lo stesso tipo di modulo senza diffusore di calore: i chip neri sono la memoria.", "PantheraLeo1359531", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", "https://commons.wikimedia.org/wiki/File:16_GiB-DDR4-RAM-Riegel_RAM019FIX_Small_Crop_90_PCNT.png"]],
  "gpu": [
    ["gpu-3.jpg", 900, 653, "Una scheda grafica con il suo ventilatore e le uscite.", "Gary Houston", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:MSI_GeForce_GT_1030_2G_LP_OC_Graphics_Card_20200604-001.jpg"],
    ["gpu-2.jpg", 900, 632, "Una scheda grafica senza il suo cooler: il chip GPU al centro, chip di memoria intorno a esso.", "Mentalist", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:Club3D_S3_Deltachrome_S8_card_without_cooler.jpg"]],
  "psu": [
    ["psu-6.jpg", 875, 900, "Un alimentatore per computer, con la sua ventola e presa di corrente.", "Raffaele Aquilante", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:Alimentatore.jpg"],
    ["psu-2.jpg", 900, 531, "All'interno di un alimentatore: trasformatori, bobine, condensatori e dissipatori di calore.", "Hans Haase", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:HEC-120_PCB_original_condition_open_IMG_8275.jpg"]],
  "cooling": [
    ["cooling-5.jpg", 791, 900, "Raffreddatore di CPU torre: tubi di calore in rame, pinne di alluminio e un ventilatore.", "osman gucel", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/", "https://commons.wikimedia.org/wiki/File:Cooler_Master_Hyper_212_EVO_-_CPU_Cooler_with_120mm_PWM_Fan_(RR-212E-20PK-R2).jpg"],
    ["cooling-3.jpg", 900, 893, "I tubi di calore trasportano il calore dalla CPU fino alle pinne.", "Hannes Grobe", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:CPU-cooler-08_hg.jpg"]],
  "io": [
    ["io-0.jpg", 900, 264, "Il retro di un computer: il pannello I/O con porte USB, video, rete e audio.", "Fabexplosive", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:ZotacION2.jpg"]],
  "ssd": [
    ["ssd-0.jpg", 900, 321, "Un SSD NVMe M.2.", "D-Kuru", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Samsung_980_PRO_PCIe_4.0_NVMe_SSD_1TB-top_PNr%C2%B00915.jpg"],
    ["ssd-6.jpg", 900, 581, "All'interno di un SSD SATA: il chip del controller e i chip di memoria flash.", "MatteX", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:Samsung_SSD_840_120GB_MZ-7TD120--6_BOARD_TOP.JPG"]],
  "hdd": [
    ["hdd-out-9.jpg", 900, 506, "Un disco rigido da 3,5 pollici, chiuso, come si trova all'interno di un computer.", "Grind24", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Seagate_DB35.2_Consumer_Storage_hard_disk.jpg"],
    ["hdd-4.jpg", 900, 600, "Un disco rigido aperto: il piatto, e il braccio con la testa di lettura/scrittura.", "Mk2010", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", "https://commons.wikimedia.org/wiki/File:Hard_disk_drive_platter,_Western_Digital_Caviar_250Gb_WD2500AAKS.jpg"],
    ["hdd-11.jpg", 900, 600, "La testa di lettura/scrittura che vola sopra il piatto.", "Eric Gaba (Sting)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Seagate_ST33232A_hard_disk_head_and_platters_detail.jpg"]],
  "storage": [
    ["ssd-0.jpg", 900, 321, "Un SSD NVMe M.2.", "D-Kuru", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "https://commons.wikimedia.org/wiki/File:Samsung_980_PRO_PCIe_4.0_NVMe_SSD_1TB-top_PNr%C2%B00915.jpg"],
    ["ssd-6.jpg", 900, 581, "All'interno di un SSD SATA: il chip del controller e i chip di memoria flash.", "MatteX", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", "https://commons.wikimedia.org/wiki/File:Samsung_SSD_840_120GB_MZ-7TD120--6_BOARD_TOP.JPG"],
    ["hdd-out-9.jpg", 900, 506, "Un disco rigido da 3,5 pollici, chiuso, come si trova all'interno di un computer.", "Grind24", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Seagate_DB35.2_Consumer_Storage_hard_disk.jpg"],
    ["hdd-4.jpg", 900, 600, "Un disco rigido aperto: il piatto, e il braccio con la testa di lettura/scrittura.", "Mk2010", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", "https://commons.wikimedia.org/wiki/File:Hard_disk_drive_platter,_Western_Digital_Caviar_250Gb_WD2500AAKS.jpg"]],
  "computer": [
    ["computer-3.jpg",900,600,"Un computer desktop su una scrivania dell'ufficio: l'unità di sistema (qui un caso compatto) accanto al suo monitor, tastiera e mouse.","Mnicolois","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:Velocity_Micro_%22ProMagix_HD60%22_Workstation_Computer.jpg"],
    ["computer-2.jpg",900,675,"Una torre con il suo pannello laterale spento: la scheda madre con un grande dispositivo di raffreddamento della CPU, la memoria e l'alimentazione elettrica in basso.","Bretwa","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:ATX_computer_case_-_left_-_2018-05-18.jpg"]],
  "power-button": [
    ["power-button-1.jpg",508,900,"La parte anteriore di un caso del computer: il pulsante di accensione, il pulsante di reset più piccolo e la luce di alimentazione.","Gerolsteiner91 (Niklas Bildhauer)","CC BY-SA 2.5","https://creativecommons.org/licenses/by-sa/2.5","https://commons.wikimedia.org/wiki/File:Computer-frontbuttons.JPG"],
    ["power-button-2.jpg",675,900,"Il pulsante di alimentazione e le luci sul pannello anteriore di una torre.","William Hook","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Antec_P182_-_Power_and_LEDs.jpg"]],
  "cpu-socket": [
    ["cpu-socket-1.jpg",830,900,"Una presa di CPU vuota (LGA 1700): centinaia di piccoli contatti primaverili sotto una cornice metallica e una leva.","Jacek Halicki","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:2023_Podstawka_LGA_1700.jpg"],
    ["cpu-socket-2.jpg",900,515,"Una CPU accanto alla sua presa. I pad piatti sotto il processore premeno giù sui contatti primaverili.","Pathfinbird","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Intel_Core_i5-13600KF_with_LGA_1700_socket.jpg"]],
  "ram-slots": [
    ["ram-slots-1.jpg",900,372,"Quattro slot DIMM su una scheda madre. Una tacca in ogni slot consente solo il giusto tipo di modulo di memoria.","Project Kei","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Four_SDRAM_DIMM_slots_on_a_computer_motherboard.jpg"]],
  "chipset": [
    ["chipset-1.jpg",900,603,"Il chipset (un Intel Platform Controller Hub) su una scheda madre, con il suo dissipatore di calore tolto.","Jpogi","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Intel_DH82H81_PCH.JPG"],
    ["chipset-2.jpg",900,720,"Un chip chipset più vecchio, una VIA Southbridge, che ha eseguito i dischi, USB e suono.","MOS6502","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Southbridge_VIA_VT82C686A.jpg"]],
  "pcie": [
    ["pcie-1.jpg",900,675,"Slot PCI Express su una scheda madre. Le slot più lunghe hanno più corsie, per carte più veloci come schede grafiche.","Mixabest","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:ASUS_P8H67_00282.JPG"]],
  "vrm": [
    ["vrm-1.jpg",900,462,"Regolatori di tensione della CPU su una scheda madre: una fila di chokes (coils), con i transistor di potenza sotto i lavandini di calore.","Dsimic","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Voltage_regulator_module_on_a_computer_motherboard.jpg"],
    ["vrm-2.jpg",900,792,"Regolatori di tensione intorno a una presa della CPU. Ogni fase ha un colino e transistor; insieme si trasformano 12 V in circa 1 V per la CPU.","StefanEnDev","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Voltage_regulator_module_for_a_modern_Gigabyte_Aorus_X570_motherboard_running_on_socket_AM4.jpg"]],
  "bios": [
    ["bios-1.jpg",900,620,"I chip BIOS delle schede madri più vecchie, il firmware che inizia il computer viene memorizzato in chip come questi.","davidsonfrancis","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:BIOSes_-_52786217058.jpg"],
    ["bios-2.jpg",900,900,"Le schede più recenti tengono il firmware in un piccolo chip flash seriale da 8 pin come questo Winbond 25Q16.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:H-L_Data_Storage_GT60N_-_board_-_Winbond_25Q16CVSIG-9332.jpg"]],
  "cmos": [
    ["cmos-1.jpg",900,675,"La batteria CMOS nel suo supporto su una scheda madre. Mantiene l'orologio in esecuzione e le impostazioni salvate mentre il computer è scompigliato.","Kent Madsen","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:CMOS_Battery,_Motherboard.jpg"]],
  "rear-io": [
    ["rear-io-1.jpg",900,247,"I connettori posteriori di una scheda madre più vecchia: tastiera PS/2 e mouse, rete, USB, video VGA e suono, oltre alle vecchie porte seriali, parallele e di gioco.","JulianVilla26","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Back_Panel_Connectors_PCChips_M925LR_Motherboard.jpg"],
    ["io-0.jpg",900,264,"Il retro di un computer: il pannello I/O con porte USB, video, rete e audio.","Fabexplosive","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:ZotacION2.jpg"]],
  "atx-power": [
    ["atx-power-1.jpg",900,667,"La spina ATX a 24 pin alla fine del cavo principale dell’alimentatore, che può essere suddivisa in quattro perni per le vecchie schede a 20 pin.","Dsimic","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:24-pin_ATX_power_plug_from_a_Seasonic_PSU_20131105.jpg"],
    ["atx-power-2.jpg",900,675,"La presa di corrente a 24 pin su una scheda madre (bianco), sopra un connettore disco IDE più vecchio (blu).","The Perfectionnist","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:IDE_ATX24.jpg"]],
  "sata-ports": [
    ["sata-ports-1.jpg",658,900,"Porte SATA su una scheda madre e un cavo dati SATA. Ogni porta collega un'unità.","Berkut","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:SATA_ports.jpg"]],
  "dram": [
    ["dram-1.jpg",900,506,"Un chip DRAM su una scheda di circuito: questo chip Samsung contiene 512 megabit di memoria DDR2.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Cisco_EPC3212_-_Samsung_K4T51163QI-HCE6-8773.jpg"],
    ["dram-2.jpg",900,611,"All'interno di un chip DRAM: il die di silicio di una memoria DDR a 64 megabit. I grandi blocchi, modellati uniformemente, sono i suoi array di memoria.","Fritzchens Fritz","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:SAMSUNG@DDR-SDRAM@64MBit@K4D62323HA-QC60_Stack-DSC03539-DSC03556_-_ZS-DMap.jpg"]],
  "sram": [
    ["sram-1.jpg",900,541,"Un chip SRAM (a 6116, 2 KB). RAM statica mantiene ogni bit in un piccolo chiavistello, quindi non ha mai bisogno di rinfrescarsi.","Satyamfifa","Public domain","","https://commons.wikimedia.org/wiki/File:Hyundai_RAM_HY6116AP-10.jpg"]],
  "spd": [
    ["spd-1.jpg",900,900,"A 24C02 EEPROM: lo stesso tipo di minuscolo chip di memoria che memorizza i dati SPD di un modulo di memoria (la sua dimensione, velocità e tempi).","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Hewlett-Packard_DeskJet_710C_-_controller_board_-_STMicroelectronis_24C02-7811.jpg"]],
  "compute-units": [
    ["compute-units-1.jpg",819,900,"La punta in silicio di un chip grafico (ATI RV670). I blocchi ripetuti sono i suoi array di core shader.","Martijn Boer","Public domain","","https://commons.wikimedia.org/wiki/File:ATI_RV670_die_shot_-_27808928717.jpg"],
    ["compute-units-2.jpg",900,568,"Un'altra die grafica (ATI R580+), fotografata ad angolo, è costruita da molte copie dello stesso piccolo processore.","Martijn Boer","Public domain","","https://commons.wikimedia.org/wiki/File:ATi_R580%2B_die_shot_-_41592683805.jpg"]],
  "vram": [
    ["vram-chip-1.jpg",900,675,"Un chip di memoria GDDR5 su una scheda grafica, uno dei diversi intorno alla GPU.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Palit_GeForce_GTX_750_StormX_OC_-_SK_Hynix_H5GC2H24BFR-T2C-0219.jpg"],
    ["gpu-2.jpg",900,632,"Una scheda grafica senza il suo cooler: il chip GPU al centro, chip di memoria intorno a esso.","Mentalist","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Club3D_S3_Deltachrome_S8_card_without_cooler.jpg"]],
  "display-outputs": [
    ["display-outputs-1.jpg",900,600,"Le uscite di una scheda grafica: connettori DisplayPort, HDMI e DVI sulla sua staffa metallica.","MiNe","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:EVGA_02G-P4-2966-KR_outputs_20150129.jpg"]],
  "m2-connector": [
    ["m2-connector-1.jpg",900,506,"Un SSD M.2 nella sua fessura su una scheda madre. La scheda si collega ad un'estremità ed è tenuto giù da una singola vite.","Ilya Plekhanov","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Samsung_960_EVO_in_M.2_slot_01.jpg"]],
  "ssd-controller": [
    ["ssd-controller-1.jpg",900,675,"All'interno di un SSD (Samsung 860 Pro): il controller al centro esegue l'unità, con la sua cache DRAM a sinistra e un chip di memoria flash a destra.","Michael Bemmerl","CC BY 3.0 DE","https://creativecommons.org/licenses/by/3.0/de/deed.en","https://commons.wikimedia.org/wiki/File:Samsung_SSD_860_Pro_internal_bottom.jpg"]],
  "dram-cache": [
    ["ssd-controller-1.jpg",900,675,"La stessa scheda SSD: il chip a sinistra è DRAM, la cache veloce dell'unità. Il controller è al centro e la memoria flash a destra.","Michael Bemmerl","CC BY 3.0 DE","https://creativecommons.org/licenses/by/3.0/de/deed.en","https://commons.wikimedia.org/wiki/File:Samsung_SSD_860_Pro_internal_bottom.jpg"]],
  "nand-flash": [
    ["nand-flash-1.jpg",900,560,"Un chip di memoria flash NAND (Samsung, 64 MB) in un pacchetto di 48 pin. SSD e chiavette USB sono costruiti da chip come esso.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:K9F1208U0B.jpg"]],
  "hdd-platter": [
    ["hdd-platter-1.jpg",900,690,"Due dischi rigidi: uno grande da un vecchio disco e uno piccolo da un moderno drive da 3,5 pollici. Ognuno è un disco rivestito con materiale magnetico.","Friedrich Haag","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Gro%C3%9F_und_klein_001_2022_07_12.jpg"],
    ["hdd-platter-2.jpg",900,600,"Una pila di piatti su un mandrino. I segni sulla parte superiore sono da un crash della testa, dove una testa ha toccato la superficie.","Alchemist-hp","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Hard_disk_head_crash.jpg"]],
  "hdd-head": [
    ["hdd-head-1.jpg",477,900,"Legga/scrivi teste alla punta delle braccia, chiudi, ogni lato di ogni piatto ha una testa propria.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Seagate_Cheetah_10K.7_Disk_Read_Write_Head_details_01.jpg"],
    ["hdd-11.jpg",900,600,"La testa di lettura/scrittura che vola sopra il piatto.","Eric Gaba (Sting)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Seagate_ST33232A_hard_disk_head_and_platters_detail.jpg"]],
  "hdd-arm": [
    ["hdd-arm-1.jpg",900,600,"L'assemblaggio braccio attuatore preso da un disco rigido: le braccia con la testa, il perno, e la bobina vocale che li oscilla.","Mk2010","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:Actuator_arm_assembly_of_a_hard_disk_drive.jpg"],
    ["hdd-arm-2.jpg",900,675,"Il braccio attuatore posto sopra i vassoi, con il cavo flessibile che trasporta i segnali delle teste.","Crispin Semmens","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Actuator_arm_(1570000726).jpg"]],
  "hdd-spindle": [
    ["hdd-spindle-1.jpg",900,675,"Il motore del mandrino di un disco rigido. I vassoi sono bloccati su di esso e girano a migliaia di rivoluzioni un minuto.","Share Bear","Public domain","","https://commons.wikimedia.org/wiki/File:Hard_Drive_Spindle_Motor_Top.jpg"],
    ["hdd-spindle-2.jpg",900,675,"Lo stesso motore del mandrino dal basso.","Share Bear","Public domain","","https://commons.wikimedia.org/wiki/File:Hard_Drive_Spindle_Motor_Bottom.jpg"]],
  "hdd-controller-board": [
    ["hdd-controller-board-1.jpg",900,624,"La scheda di controllo di un disco rigido del computer portatile: i suoi chip eseguire il motore e le teste e parlare con il computer.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Toshiba_MK2326FC_-_hard_disk_controller.jpg"],
    ["hdd-controller-board-2.jpg",900,675,"La scheda di controllo di un disco rigido desktop (WD Caviar Green).","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:WD_Caviar_Green_WD10EADS_-_Controller-91995.jpg"]],
  "rectifier": [
    ["rectifier-1.jpg",900,787,"Un raddrizzatore del ponte: quattro diodi in un unico pacchetto, contrassegnati ~ per l'AC in e + e – per la DC out.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:3PM1_Bridge_rectifier.jpg"]],
  "filter-caps": [
    ["filter-caps-1.jpg",900,842,"Il grande condensatore filtrante di un alimentatore (220 μF, 450 V) leviga la tensione di rete rettificata.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Xerox_WorkCentre_6605_-_power_supply_board_-_Nippon_Chemi-Con_aluminum_electrolytic_capacitor_220%C2%B5F,_450V-8667.jpg"],
    ["filter-caps-2.jpg",900,675,"Condensatori elettrolitici di diverse dimensioni, prelevati da un vecchio alimentatore per computer e da un'unità DVD.","KiwiJoghurt","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Various_electrolytic_capacitors.jpg"]],
  "transformer": [
    ["transformer-1.jpg",900,600,"Due centrali di alimentazione a commutazione, le parti a punta gialla sono i loro trasformatori in ferrite, piccoli perché lavorano ad alta frequenza.","Retired electrician","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:24V3A_and_24V9A_AC-DC_SMPS_boards_08(DXO).jpg"]],
  "voltage-regulation": [
    ["voltage-regulation-1.jpg",900,675,"All'interno di un alimentatore ATX, con le sue parti scritte, dall'ingresso principale alle uscite a bassa tensione e la loro regolazione.","Hans Haase","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Pc-psu_inner.JPG"],
    ["voltage-regulation-2.jpg",675,900,"Un regolatore 7805 su una scheda di circuito: tiene la sua uscita ad una costante 5 V.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Auerswald_COMfort_2000_Base_-_controller_-_7805-0250.jpg"]],
  "heatsink": [
    ["heatsink-1.jpg",900,900,"Un dissipatore di CPU con il suo ventilatore staccato: le pinne di alluminio sottili intorno a un nucleo di rame danno al calore una grande superficie da lasciare.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Asus_P5PL2_-_CPU_heatsink-5298.jpg"],
    ["heatsink-2.jpg",900,600,"Caldaie, chiudi la bocca.","Niv Singer","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:CPU_Heatsink_closeup.jpg"]],
  "fan": [
    ["fan-1.jpg",900,720,"Una ventola da 120 mm, la dimensione abituale per spostare l'aria attraverso una torre.","Eric Chan from Hong Kong","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Corsair_Logo_120mm_desktop_computer_case_fan_(52504601012).jpg"],
    ["fan-2.jpg",900,900,"Un piccolo ventilatore da 80 mm con una cornice chiara: il motore nel mozzo gira le lame.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:MS-TECH_Laitronic_Case_Cooler_80x80x25_mm-8530.jpg"]],
  "heat-pipes": [
    ["heat-pipes-1.jpg",853,900,"Raffreddatore di CPU torre: tubi di calore in rame si elevano dalla base alle pinne di alluminio, con un ventilatore su ogni lato.","Eric Gaba (Sting)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Noctua_NH-U12P_SE2_CPU_cooler.jpg"],
    ["cooling-3.jpg",900,893,"I tubi di calore trasportano il calore dalla CPU fino alle pinne.","Hannes Grobe","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:CPU-cooler-08_hg.jpg"]],
  "thermal-paste": [
    ["thermal-paste-1.jpg",675,900,"La base di un dissipatore di CPU appena dopo che è stato tolto: la pasta termica grigia aveva riempito i piccoli vuoti tra il refrigerante e il chip.","Mattes","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Computer_cooler_fan_underpart_with_thermal_grease,_detached.JPG"],
    ["thermal-paste-2.jpg",900,675,"Pasta termica in una siringa, con una piccola spatola per diffonderla.","FxJ","Public domain","","https://commons.wikimedia.org/wiki/File:Thermal_compound_pl.jpg"]],
  "usb": [
    ["usb-1.jpg",900,540,"Porte USB su un pannello frontale: quella blu è USB 3.0, l'arancione carica solo.","RoundupResistance","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Orange_USB_port.jpg"],
    ["usb-2.jpg",900,675,"Una porta USB Type-A.","Aidan C. Siegel","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:USB_Connector.jpg"]],
  "video-out": [
    ["video-out-1.jpg",900,675,"Le uscite video di una scheda grafica: tre DisplayPort, un HDMI e un DVI.","Marc Mongenet","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Gigabyte_Radeon_RX_570_Gaming_4G,_external_side.jpg"]],
  "ethernet": [
    ["ethernet-1.jpg",900,600,"Una porta Ethernet accanto alle porte USB. La spina del cavo di rete fa clic sulla presa quadrata RJ45.","Amit Saha","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Ethernet_And_Usb_Ports_(22902463).jpeg"]],
  "audio": [
    ["audio-1.jpg",900,632,"Una scheda audio: i suoi jack colorati da 3,5 mm sono per altoparlanti, microfono e linea in, oltre a più canali di altoparlanti.","Evan-Amos","Public domain","","https://commons.wikimedia.org/wiki/File:Mad-Dog-Entertainer-Sound-Card.jpg"],
    ["audio-2.jpg",900,589,"Un connettore audio da 3,5 mm. Green è il colore di un altoparlante del computer o di un'uscita cuffie.","Evan-Amos","Public domain","","https://commons.wikimedia.org/wiki/File:Audio-TRS-Mini-Plug.jpg"]],
  "mic-capsule": [
    ["mic-capsule-1.jpg",900,587,"Un microfono elettrizzante: la piccola capsula a sinistra, l'intero microfono a destra.","Kae","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Electret_microphone_MKE3.JPG"],
    ["mic-3.jpg",900,692,"Electret capsule microfono, il tipo all'interno della maggior parte dei microfoni computer e cuffie.","a Wikimedia Commons contributor","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Electret_condenser_microphone_capsules.jpg"]],
  "mic-preamp": [
    ["mic-preamp-1.jpg",900,675,"La scheda del preamplificatore del microfono in un registratore a nastro degli anni Settanta. I transistor amplificano la debole tensione del microfono.","tony_duell","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Philips_N4450._Microphone_Input_PCB_(36192178501).jpg"]],
  "mic-adc": [
    ["mic-adc-1.jpg",831,900,"Il die di silicio di un codec audio Realtek, il chip su una scheda madre che trasforma il segnale del microfono in numeri (e numeri di nuovo in suono).","cole8888","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Realtek_ALC662_5.1_Channel_Audio_Codec_(100%25_Quality_PNG).png"]],
  "mic-usb": [
    ["mic-usb-1.jpg",675,900,"Un microfono USB: la sua interfaccia ADC e USB sono incorporati, quindi si collega direttamente al computer.","Nicolas Rück (WMDE)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Rode_NT-USB.jpg"]],
  "speaker-dac": [
    ["speaker-dac-1.jpg",900,675,"Un chip DAC (Wolfson WM8759): trasforma i campioni audio digitali in una tensione.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:TCM_237387_alarm_clock_with_MP3_player_-_board_1_-_Wolfson_WM8759GED-7471.jpg"]],
  "speaker-amp": [
    ["speaker-amp-1.jpg",900,506,"Due chip dell'amplificatore LM386 su una scheda di circuito. Ogni aumenta un segnale audio debole abbastanza per guidare un piccolo altoparlante.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Medion_MD_30008_-_board_-_LM386N-4248.jpg"]],
  "speaker-magnet": [
    ["speaker-magnet-1.jpg",900,675,"Il magnete sul retro di un altoparlante.","Jacques from Cape Town, South Africa","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:KEF_B110_-_magnet_(9280996921).jpg"],
    ["speaker-magnet-2.jpg",900,675,"Un altoparlante girato: il magnete rotondo pesante siede dietro il cono.","SATELIT BM","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Magnet_Loudspeaker.jpg"]],
  "speaker-coil": [
    ["speaker-coil-1.jpg",900,752,"La bobina vocale di un altoparlante: ferita di filo di rame su un tubo che si muove nel gap del magnete.","Corvintaurus","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Voice_coil_(Schwingspule)_of_a_Visaton_W_100_S_loudspeaker_(12_cm_diameter)_for_bass_and_midrange.jpg"],
    ["speaker-coil-2.jpg",900,672,"Una bobina vocale più grande, di 3 pollici di fronte, da un subwoofer.","Daniel Christensen","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Loudspeaker_voice_coil,_three_inch_diameter.jpg"],
    ["speaker-0.jpg",900,877,"La corrente attraverso di essa spinge contro il magnete e muove il cono.","Peter Hebels","Public domain","","https://commons.wikimedia.org/wiki/File:Voicecoil_of_large_speaker.jpg"]],
  "speaker-cone": [
    ["speaker-cone-1.jpg",900,675,"Un cono diffusore da solo, fatto di pasta di carta: leggero e rigido, quindi spinge l'aria senza piegarsi.","Speaker Cone Directory","Public domain","","https://commons.wikimedia.org/wiki/File:X5_Paper_Pulp_Cone.jpg"],
    ["speaker-cone-2.jpg",900,675,"Il cono di un grande altoparlante, dalla parte anteriore.","Jacques from Cape Town, South Africa","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Altec_Lansing_515-8LF_-_Cone_(9253737045).jpg"]],
  "monitor-panel": [
    ["monitor-panel-1.jpg",900,600,"Uno schermo LCD vicino: ogni pixel è di tre subpixel, rosso, verde e blu.","Politelyinsulting","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:LCD_subpixels.jpg"],
    ["monitor-panel-2.jpg",400,900,"Lettere su un LCD, ingrandite: sono disegnate con i subpixel rossi, verdi e blu.","ALexL33","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Subpixel_Rendering_LCD_photo_3is_composite.jpg"]],
  "monitor-backlight": [
    ["monitor-backlight-1.jpg",900,598,"Il retroilluminazione di un pannello LCD con lo strato pixel tolto: le righe di LED bianchi brillano da dietro.","RobertKuhlmann","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:LCD-Hintergrundbeleuchtung_mit_LEDs.JPG"],
    ["monitor-backlight-2.jpg",900,598,"Un retroilluminazione a bordo: i LED siedono lungo un bordo, e una piastra di guida leggera diffonde la loro luce attraverso l'intero schermo.","RobertKuhlmann","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:LCD-Hintergrundbeleuchtung_mit_Edge-LEDs.JPG"],
    ["monitor-in-6.jpg",900,498,"Il retroilluminazione di un monitor più vecchio: le lampade dietro il pannello che brillano attraverso i pixel.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Chi_Mei_V315B1-L05_-_fluorescent_lamps_backlit-0380.jpg"]],
  "monitor-controller": [
    ["monitor-controller-1.jpg",900,623,"La scheda di controllo di un monitor LCD, con il suo connettore di ingresso video.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Hyundai_HT15X13-200_-_controller_board_2-0125.jpg"],
    ["monitor-controller-2.jpg",900,900,"Il chip di controllo di un monitor (Genesis gm2120): legge il segnale video, scala l'immagine per adattarsi al pannello e lo guida.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Hercules_Prophetview_920_-_board_2_-_Genesis_gm2120-7987.jpg"]],
  "monitor-power": [
    ["monitor-power-1.jpg",900,675,"La scheda di alimentazione di un monitor LCD: trasforma la potenza di rete nelle basse tensioni per l'elettronica e il retroilluminazione.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Dell_Professional_P2212H_-_power_supply_board-9911.jpg"]],
  "monitor-ports": [
    ["monitor-ports-1.jpg",900,598,"Gli ingressi video sul retro di un monitor: DVI e VGA.","Sinchen.Lin","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:ViewSonic_TD2220_ports_right.jpg"],
    ["monitor-ports-2.jpg",900,543,"I comuni connettori video: VGA, DVI e HDMI.","Evan-Amos, D-Kuru and others","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Connection_screen.jpg"]],
  "kb-keys": [
    ["kb-keys-1.jpg",900,720,"Un interruttore meccanico con la sua chiavetta spenta. Il fusto blu segna un interruttore \"clicky\".","Fletcher","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:Outemu_Blue_Key_Switch.jpg"],
    ["kb-keys-2.jpg",900,675,"Interruttori chiave su una tastiera meccanica, illuminata da sotto.","ptm m","Public domain","","https://commons.wikimedia.org/wiki/File:MX_brown_key_switches.jpg"]],
  "kb-matrix": [
    ["kb-matrix-1.jpg",900,675,"Membrana di una tastiera: le linee in argento stampato formano la matrice di commutazione, collegata ad una piccola scheda di circuito.","Daniel beardsmore","Public domain","","https://commons.wikimedia.org/wiki/File:Dell_KB522_--_membrane_connected_to_hotkey_PCB.jpg"]],
  "kb-controller": [
    ["kb-controller-1.jpg",900,506,"Il chip è sotto il blob nero (chip a bordo); esegue la scansione della matrice e invia i codici chiave al computer.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Cherry_Keyboard_G83-6105RLNDE_-_controller_board-8093.jpg"],
    ["kb-controller-2.jpg",900,442,"Un altro controller tastiera, anche un chip nudo sotto una goccia di resina nera.","Hans Haase","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Tastaturcontroller_COB_(Chip_On_Board)_IMG_8628.jpg"]],
  "mouse-sensor": [
    ["mouse-sensor-1.jpg",900,600,"Il sensore, il LED e la lente di un mouse ottico sulla sua scheda di circuito.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:HP_Mouse_M-U0031-O_-_printed_circuit_board-3259.jpg"],
    ["mouse-sensor-2.jpg",900,506,"La stessa scheda con l'obiettivo staccato: il chip del sensore quadrato al centro è una piccola fotocamera che scatta le immagini della scrivania.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:HP_Mouse_M-U0031-O_-_printed_circuit_board_lens_removed-3255.jpg"],
    ["mouse-11.jpg",900,506,"Il chip del sensore ottico e la sua lente, che guardano la superficie della scrivania muoversi.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Logitech_M210_-_LED,_lens_and_optical_mouse_sensor-2426.jpg"]],
  "mouse-buttons": [
    ["mouse-buttons-1.jpg",900,675,"Un microinterruttore, la parte sotto ogni tasto del mouse. La sua molla dà il clic che si sente.","Daniel beardsmore","Public domain","","https://commons.wikimedia.org/wiki/File:Omron_microswitch.jpg"],
    ["mouse-buttons-2.jpg",900,675,"All'interno di un mouse: il microinterruttore si siede proprio sotto il pulsante.","Daniel beardsmore","Public domain","","https://commons.wikimedia.org/wiki/File:Apple_Desktop_Bus_Mouse_internals_showing_Omron_microswitch.jpg"]],
  "mouse-wheel": [
    ["mouse-wheel-1.jpg",900,675,"La ruota di scorrimento del mouse e l'encoder che conta i suoi passi mentre gira.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Arcoxia_Mini_Optical_Mouse_-_scroll_wheel-2349.jpg"]],
  "mouse-controller": [
    ["mouse-controller-1.jpg",900,600,"La scheda di circuito di un mouse, con il suo chip di controllo, che legge il movimento e i pulsanti e li segnala al computer.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Microsoft_Serial_Mouse_2.0A_-_printed_circuit_board-8531.jpg"]],
  "joy-sensors": [
    ["joy-sensors-1.jpg",768,900,"Un potenziometro: girare l'albero cambia la sua resistenza, e così la tensione del joystick di controllo legge.","Iainf","CC BY 2.5","https://creativecommons.org/licenses/by/2.5","https://commons.wikimedia.org/wiki/File:Potentiometer.jpg"],
    ["joystick-4.jpg",900,900,"Un bastone analogico: due potenziometri misurano sinistra-destra e in avanti-indietro.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:PDP_Afterglow_PL-3702_for_Xbox_360_-_Joystick_potentiometer-8607.jpg"]],
  "joy-buttons": [
    ["joy-buttons-1.jpg",506,900,"All'interno di un semplice joystick: i pulsanti premeno microswitches, e altri quattro microswitch intorno al senso bastone quale modo è spinto.","Parrot of Doom","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Cruiser_joystick_internals.jpg"]],
  "pad-buttons": [
    ["gamepad-4.jpg",900,600,"Un controller smontato: la scheda, i pulsanti in gomma e la custodia.","Multicherry","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:200_in_1_Famiclone_Retro_Mini_Controller_(disassembled_view_2).jpg"],
    ["gamepad-2.jpg",900,675,"All'interno di un controller di gioco: la scheda del circuito, il chip del controller e i contatti del pulsante.","Eoin Houston","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Gamecontrollerinternal.jpg"]],
  "pad-sticks": [
    ["joystick-4.jpg",900,900,"Un bastone analogico: due potenziometri misurano sinistra-destra e in avanti-indietro.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:PDP_Afterglow_PL-3702_for_Xbox_360_-_Joystick_potentiometer-8607.jpg"]],
  "pad-rumble": [
    ["pad-rumble-1.jpg",900,559,"Rumble motori da un controller di gioco: ogni gira un peso off-centre, che rende il controllore agitare.","Tiia Monto","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Vibration_motors.jpg"]],
  "pad-controller": [
    ["gamepad-2.jpg",900,675,"All'interno di un controller di gioco: la scheda del circuito, il chip del controller e i contatti del pulsante.","Eoin Houston","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Gamecontrollerinternal.jpg"]],
  "printer-cartridge": [
    ["printer-cartridge-1.jpg",900,785,"La testa di stampa di una stampante a getto d'inchiostro: l'inchiostro dalle cartucce scorre fino a righe di piccoli ugelli sotto.","Fletcher6","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Canon_iP3500_Print_Head.jpg"],
    ["printer-cartridge-2.jpg",900,550,"Una cartuccia d'inchiostro con la testa di stampa incorporata: i contatti di rame portano i segnali che sparano ogni ugello.","MarcoTangerino","Public domain","","https://commons.wikimedia.org/wiki/File:HP_Inkjet_Tri-color_Print_Cartridge_22.jpg"],
    ["printer-5.jpg",900,675,"Teste di stampa e cartucce di inchiostro: ciano, magenta, giallo e nero.","DMahalko","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:HP_Business_Inkjet_1200n_-_Continuous_Ink_System_-_Printhead_cover_open.jpg"]],
  "printer-carriage": [
    ["printer-carriage-1.jpg",900,675,"Il carrello di una stampante sulla sua rotaia, tirato da lato a lato da una cintura dentata.","tony_duell","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Carriage_Belt_fitted.jpg"],
    ["printer-1.jpg",900,675,"All'interno di una stampante a getto d'inchiostro: il carrello che trasporta le cartucce d'inchiostro lungo la sua rotaia.","Klosito","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Inkjet_printer_No_case,_front_side.JPG"]],
  "printer-rollers": [
    ["printer-rollers-1.jpg",900,675,"Rulli di alimentazione di carta, visti dal retro di una stampante: rulli in gomma afferrare il foglio e spostarlo, una linea alla volta.","Klosito","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Paper_feed_rollers_from_the_back_side.JPG"]],
  "printer-board": [
    ["printer-board-1.jpg",900,624,"Scheda di controllo di una stampante a getto d'inchiostro, con i cavi piatti che vanno alla testa di stampa.","MarcoTangerino","Public domain","","https://commons.wikimedia.org/wiki/File:HP_Deskjet_D1560_Printer_Head_Control_Board_BL.jpg"]],
  "webcam-lens": [
    ["webcam-lens-1.jpg",900,900,"Un piccolo modulo della fotocamera da un telefono, lo stesso tipo di parte come in una webcam: l'obiettivo nel suo supporto di messa a fuoco.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Sony_Ericsson_W810i_-_camera_module-0351.jpg"],
    ["webcam-lens-2.jpg",900,900,"Un’altra lente del modulo della fotocamera, chiudi.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Samsung_SGH-F480V_-_Camera_module_-_rear_camera_-_lens-91875.jpg"]],
  "webcam-sensor": [
    ["webcam-sensor-1.jpg",900,898,"Un chip sensore di immagine da una fotocamera digitale: il rettangolo al centro è una griglia di milioni di pixel sensibili alla luce.","Glosome","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:S4000_Image_Sensor.jpg"],
    ["webcam-sensor-2.jpg",900,721,"Un sensore di immagine sotto un microscopio: ogni pixel ha un filtro rosso, verde o blu sopra di esso.","Gribkov","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B8%D0%BA%D1%81%D0%B5%D0%BB%D0%B8_%D0%BC%D0%B0%D1%82%D1%80%D0%B8%D1%86%D1%8B_%D0%B2%D0%B8%D0%B4%D0%B5%D0%BE%D1%80%D0%B5%D0%B3%D0%B8%D1%81%D1%82%D1%80%D0%B0%D1%82%D0%BE%D1%80%D0%B0.jpg"]],
  "webcam-isp": [
    ["webcam-0.jpg",900,506,"All'interno di una webcam: la lente (a destra) e il chip del processore dell'immagine (a sinistra) sulla scheda della fotocamera.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Acer_TravelMate_P253-M-32344G50Maks_-_Webcam_module_-_Sunplus_SPCA2062B-0135.jpg"]],
  "dram-banks": [
    ["dram-2.jpg",900,611,"La morte di un chip DRAM (Samsung, 64 megabits): la sua memoria è divisa in quattro banche, i quattro grandi blocchi.","Fritzchens Fritz","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:SAMSUNG@DDR-SDRAM@64MBit@K4D62323HA-QC60_Stack-DSC03539-DSC03556_-_ZS-DMap.jpg"],
    ["dram-banks-1.jpg",900,418,"Il dado di un DRAM più vecchio (il 64-kilobit U2164): array di memoria, con i decoder e amplificatori di senso tra di loro.","InfoSecDJ","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Zentrum-mikroelektronik-dresden_u2164c_infosecdj_mz_nikon20x.jpg"]],
  "nand-plane": [
    ["nand-plane-1.jpg",900,758,"Il dado di un chip flash NAND da 4 GB: quasi tutto è un array di memoria, diviso in blocchi di grandi dimensioni (piani).","2x910","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:NAND_plan.jpg"]],
  "vram-chip": [
    ["vram-chip-1.jpg",900,675,"Un chip di memoria GDDR5 su una scheda grafica (SK Hynix, 2 gigabits).","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Palit_GeForce_GTX_750_StormX_OC_-_SK_Hynix_H5GC2H24BFR-T2C-0219.jpg"],
    ["vram-chip-2.jpg",900,675,"Un chip di memoria Samsung GDDR5 (8 gigabits).","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Mainboard_C5V01_LA-E892P_-_Samsung_K4G80325FB-HC28-5913.jpg"],
    ["vram-chip-3.jpg",900,626,"All'interno di un chip di memoria grafica: il morire di silicio di un Samsung GDDR3.","Fritzchens Fritz","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:SAMSUNG@QDDR3-SDRAM@256MBit@K5J55323QF-GC16_Stack-DSC01340-DSC01367_-_ZS-retouched.jpg"]],
  "vram-hbm": [
    ["vram-hbm-1.jpg",900,603,"Un pacchetto GPU con HBM: la grande GPU muore al centro e quattro pila di memoria accanto a esso, il tutto su un interposer di silicio.","C. Spille/pcgameshardware.de","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:AMD_Fiji_GPU_package_with_GPU,_HBM_memory_and_interposer.jpg"],
    ["vram-hbm-2.jpg",900,570,"Il dado di un chip di memoria HBM, uno strato di uno stack.","FritzchensFritz","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:AMD@14nm@GCN_5th_gen@Vega10@Radeon_RX_Vega_64@HBM_DRAM_Die@_Stack-DSC08838-DSC08973_-_ZS-retouched.jpg"]],
  "gpu-pcie": [
    ["gpu-pcie-1.jpg",900,177,"Il connettore PCIe x16 di una scheda grafica: i contatti d'oro che si collegano alla scheda madre.","D-Kuru","CC BY-SA 3.0 AT","https://creativecommons.org/licenses/by-sa/3.0/at/deed.en","https://commons.wikimedia.org/wiki/File:Sapphire_Radeon_HD_5870_%E2%80%93_PCIe_x16_connection_PNr%C2%B00314.jpg"]],
  "gpu-power": [
    ["gpu-power-1.jpg",900,598,"Consegna di potenza su una scheda grafica: i chokes e i transistor trasformano l'alimentazione a 12 V nella bassa tensione in cui la GPU si accende.","Nick Stathas","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Power_Delivery_on_a_Graphics_Card.jpg"],
    ["gpu-power-2.jpg",675,900,"Un connettore di alimentazione PCIe da 8 pin su una scheda grafica, per una potenza extra direttamente dall'alimentatore.","Biggo Finance","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Intel_Arc_Pro_B70_-_side_view_with_8-pin_power_connector.jpg"]],
  "disp-ports": [
    ["display-outputs-1.jpg",900,600,"Le uscite di una scheda grafica: connettori DisplayPort, HDMI e DVI sulla sua staffa metallica.","MiNe","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:EVGA_02G-P4-2966-KR_outputs_20150129.jpg"],
    ["monitor-ports-2.jpg",900,543,"I connettori alla fine del cavo: VGA, DVI e HDMI.","Evan-Amos, D-Kuru and others","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Connection_screen.jpg"]],
  "clock": [
    ["clock-1.jpg",900,580,"Cristalli al quarzo. Uno come questi imposta il ritmo costante che i circuiti dell'orologio si moltiplicano fino alla velocità della CPU.","Kae","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Crystal_oscillator_RU.jpg"],
    ["clock-2.jpg",900,840,"All'interno di un oscillatore di cristallo: il cristallo di quarzo e il piccolo circuito che lo mantiene vibrante.","Marcin Andrzejewski","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Crystal_oscillator_internals.JPG"]],
  "cache": [
    ["cpu-6.jpg",900,675,"Una mappa di un vero e proprio processore muore: quattro core, cache condivisa, grafica e il controller di memoria.","Intel in Deutschland","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/","https://commons.wikimedia.org/wiki/File:4th_Generation_Intel%C2%AE_Core%E2%84%A2_Processor_Die_Map.jpg"],
    ["cache-1.jpg",900,543,"Il dado di un Pentium II mobile. I grandi blocchi regolari sulla sinistra sono la sua cache L2 sul chip: la memoria si presenta come righe di celle identiche.","Martijn Boer","Public domain","","https://commons.wikimedia.org/wiki/File:Intel-pentium-ii-dixon-die-shot-high-resolution-stitched.jpg"]],
  "i8086": [
    ["i8086-1.jpg",900,877,"La die di silicio di un 8086 (made by Siemens): circa 29.000 transistor.","Pauli Rautakorpi","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Siemens_SAB_8086_die.JPG"],
    ["i8086-2.jpg",900,600,"Un Intel 8086 nel suo pacchetto 40-pin in ceramica (la versione 5 MHz).","Thomas Nguyen","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Intel_C8086.jpg"]],
  "registers": [
    ["registers-1.jpg",900,675,"Un registro in un chip: il 74LS273 memorizza 8 bit in otto flip-flop D.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Animation_Technologies_LifeView_LR25_-_Hitachi_LS273-2523.jpg"]],
  "decoder": [
    ["decoder-1.jpg",900,473,"Un chip decoder 74LS138: un codice a 3 bit seleziona una delle 8 uscite, il lavoro di base di qualsiasi decoder.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:SN74LS138N_2.jpg"]],
  "bus-interface": [
    ["bus-interface-1.jpg",900,391,"A 74LS245 bus transceiver: collega 8 linee a un autobus in entrambe le direzioni, o lascia andare l'autobus.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:SN74LS245N_1.jpg"]],
  "alu": [
    ["alu-1.jpg",900,594,"Un intero ALU a 4 bit su un chip: il 74LS181, con 16 logiche e 16 operazioni aritmetiche.","Drahtlos","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Fairchild_F74LS181PC.jpg"],
    ["alu-2.jpg",900,898,"Il die di silicio di un 74181 ALU (la versione CMOS, 74HC181).","Mikhail Svarichevsky","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Toshiba-TC74HC181P-HD.jpg"]],
  "multiplexer": [
    ["multiplexer-1.jpg",900,473,"A 74LS157: quattro multiplexers da 2 a 1 in un chip.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:SN74LS157N.jpg"],
    ["multiplexer-2.jpg",900,506,"Un multiplexer 8 a 1 74LS151 su una scheda grafica degli anni Ottanta.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:ATI_EGA_Wonder_800%2B_-_Texas_Instruments_SN74LS151N-0028.jpg"]],
  "d-flip-flop": [
    ["d-flip-flop-1.jpg",900,478,"A 7474 (Motorola SN74LS74A): due flip-flop D in un chip.","Erwin138 at Hebrew Wikipedia","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:7474_flip_flop.JPG"]],
  "and-gate": [
    ["and-gate-1.jpg",900,458,"Il cancello E come parte reale: un chip 74LS08 ne tiene quattro.","Drahtlos","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Signetics_74LS08.jpg"],
    ["and-gate-2.jpg",897,900,"Il silicio muore all'interno di un 74LS08, con le sue piastre intorno al bordo. I suoi circuiti fanno quattro porte E.","Robert.Baruch","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:74LS08_TI_8022_die_120nmpp.jpg"]],
  "or-gate": [
    ["or-gate-1.jpg",900,506,"Il cancello OR come parte reale: un chip 74LS32 ne tiene quattro (qui sulla scheda principale di un Commodore Amiga 1000).","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Commodore_Amiga_1000_-_main_board_-_Panasonic_74LS32-7429.jpg"]],
  "not-gate": [
    ["not-gate-1.jpg",900,506,"Il cancello NON come parte reale: un chip 74LS04 contiene sei di loro, quindi è chiamato inverter hex.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Commodore_Amiga_1000_-_main_board_-_Panasonic_74LS04-7428.jpg"]],
  "nand-gate": [
    ["nand-gate-1.jpg",900,468,"Il cancello NAND come parte reale: un chip 7400 ne tiene quattro.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:7400_9N00.jpg"],
    ["nand-gate-2.jpg",829,900,"Il dado di un 7400, con i suoi pad etichettati per perno (A1, B1, Y1 ...).I suoi circuiti fanno quattro porte NAND.","Maximumspatium","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:7400_NS_443_die_annotated.jpg"]],
  "nor-gate": [
    ["nor-gate-1.jpg",900,468,"Il cancello NOR come parte reale: un chip 7402 contiene quattro di loro.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:7402_9N02.jpg"]],
  "xor-gate": [
    ["xor-gate-1.jpg",900,787,"Il cancello XOR come parte reale: un chip 74LS86 ne tiene quattro.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:74LS86.jpg"]],
  "ic-8086": [
    ["i8086-2.jpg",900,600,"Un Intel 8086 nel suo pacchetto ceramico (la versione 5 MHz).","Thomas Nguyen","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Intel_C8086.jpg"],
    ["ic-8086-1.jpg",900,460,"Un Intel D8086 (il D è per il suo pacchetto ceramico).","Konstantin Lanzet","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:KL_Intel_D8086.jpg"],
    ["i8086-1.jpg",900,877,"Il die in silicio dell’8086 (questo realizzato da Siemens): circa 29.000 transistor.","Pauli Rautakorpi","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Siemens_SAB_8086_die.JPG"]],
  "ic-8088": [
    ["ic-8088-1.jpg",900,412,"Un Intel 8088 in un pacchetto di 40 pin di plastica. All'interno è un 8086 con un bus dati esterno a 8 bit.","Kunszabo","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Intel_8088_nMOS_microprocessor_in_plastic_DIP40_package.jpg"],
    ["ic-8088-2.jpg",900,600,"La scheda principale del PC originale IBM (versione 1984), che ha funzionato su un 8088.","Oligopolism","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Ibm5150mobo1984black.jpg"]],
  "ic-z80": [
    ["ic-z80-1.jpg",900,506,"A Zilog Z80 (il CMOS Z84C00) nella sua presa su una scheda di circuito.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Basic_Measuring_Instruments_-_Math_Processor_83002190_-_Zilog_Z80-3916.jpg"]],
  "ic-6502": [
    ["ic-6502-1.jpg",900,565,"Un MOS 6502, il processore a 8 bit a basso costo dietro l'Apple II e molti computer domestici del suo tempo.","Christian Bassow","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:MOS_6502_1.jpg"],
    ["ic-6502-2.jpg",809,900,"Il die di silicio di 6502: circa 3.500 transistor.","Pauli Rautakorpi","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:MOS_6502_die.jpg"]],
  "ic-6116": [
    ["sram-1.jpg",900,541,"Un chip RAM statico 6116 (Hyundai HY6116, 2 KB).","Satyamfifa","Public domain","","https://commons.wikimedia.org/wiki/File:Hyundai_RAM_HY6116AP-10.jpg"]],
  "ic-4164": [
    ["ic-4164-1.jpg",721,900,"Un DRAM TMS4164 64-kilobit in un pacchetto ceramico.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:TMS4164-15JDL.jpg"],
    ["dram-banks-1.jpg",900,418,"La morte di un DRAM di tipo 4164 (il U2164 della Germania Est): array di memoria, con i decoder e amplificatori di senso tra di loro.","InfoSecDJ","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Zentrum-mikroelektronik-dresden_u2164c_infosecdj_mz_nikon20x.jpg"]],
  "ic-27c256": [
    ["ic-27c256-1.jpg",900,603,"27C256 EPROMs (ST M27C256). La finestra di quarzo permette la luce ultravioletta per cancellarli.","yellowcloud from Germany","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:256kbit_EPROM_ST_Microelectronics_M27C256_(1).jpg"],
    ["ic-27c256-2.jpg",900,599,"Un AMD 27C256 si avvicina: la memoria muore mostra attraverso la sua finestra.","Anonimski","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:EPROM_AM27C256DC.jpg"]],
  "ic-w25q128": [
    ["bios-2.jpg",900,900,"Un chip flash seriale Winbond 25Q16: la stessa famiglia del W25Q128, con 16 anziché 128 megabit.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:H-L_Data_Storage_GT60N_-_board_-_Winbond_25Q16CVSIG-9332.jpg"]],
  "ic-24c02": [
    ["spd-1.jpg",900,900,"A 24C02 EEPROM (STMicroelectronics) nel suo piccolo pacchetto a 8 pin sulla scheda di una stampante.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Hewlett-Packard_DeskJet_710C_-_controller_board_-_STMicroelectronis_24C02-7811.jpg"],
    ["ic-24c02-1.jpg",900,629,"Il silicio muore all'interno di un 24C02.","Cole L","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:ST_24C02_Die_Shot_(Serial_EEPROM)_(52871939743).png"]],
  "ic-555": [
    ["ic-555-1.jpg",900,718,"Due timer NE555: il classico pacchetto DIP e la piccola superficie-montaggio (SOIC) uno.","Swift.Hg","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:NE555_DIP_%26_SOIC.jpg"]],
  "ic-7805": [
    ["voltage-regulation-2.jpg",675,900,"Un regolatore 7805 su una scheda di circuito: ingresso, terra e un'uscita costante di 5 V.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Auerswald_COMfort_2000_Base_-_controller_-_7805-0250.jpg"]],
  "ic-lm317": [
    ["ic-lm317-1.jpg",600,900,"Un regolatore regolabile LM317 nel suo pacchetto TO-220. La scheda metallica è per un dissipatore.","Retired electrician","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:LM317_(OnSemi)_01.jpg"],
    ["ic-lm317-2.jpg",832,900,"Un LM317 avvitato a un dissipatore, che porta via il calore che fa.","Gelpgim22","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Regulador_LM317_en_disipador.JPG"]],
  "ic-lm386": [
    ["ic-lm386-1.jpg",900,675,"Un chip dell'amplificatore audio LM386 su una scheda di circuito.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Micro-electric_T3000_-_board_-_National_Semiconductor_LM386N-0694.jpg"],
    ["speaker-amp-1.jpg",900,506,"Due amplificatori LM386 su una scheda.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Medion_MD_30008_-_board_-_LM386N-4248.jpg"]],
  "ic-max232": [
    ["ic-max232-1.jpg",900,675,"A MAX232: converte tra i segnali della porta seriale ±12 V e la logica 5 V.","Travis Goodspeed","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:MAX232_Chip.jpg"],
    ["ic-max232-2.jpg",900,675,"Piccolo RS-232 a schede di conversione di livello logico, ciascuno costruito intorno a un MAX232.","Dsimic","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:RS-232_to_TTL_converters_using_MAX232.jpg"]],
  "ic-7408": [
    ["and-gate-1.jpg",900,458,"A 74LS08 su un circuito.","Drahtlos","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Signetics_74LS08.jpg"],
    ["and-gate-2.jpg",897,900,"Il die 74LS08 in silicio, con i suoi cuscinetti di legame intorno al bordo. I suoi circuiti fanno quattro porte E.","Robert.Baruch","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:74LS08_TI_8022_die_120nmpp.jpg"]],
  "ic-7432": [
    ["or-gate-1.jpg",900,506,"A 74LS32 sulla scheda principale di un Commodore Amiga 1000.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Commodore_Amiga_1000_-_main_board_-_Panasonic_74LS32-7429.jpg"],
    ["ic-7432-1.jpg",900,759,"A 74LS32 da solo (made in Romania, 1990).","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:74LS32.jpg"]],
  "ic-7404": [
    ["not-gate-1.jpg",900,506,"A 74LS04 sulla scheda principale di un Commodore Amiga 1000.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Commodore_Amiga_1000_-_main_board_-_Panasonic_74LS04-7428.jpg"],
    ["ic-7404-1.jpg",900,757,"Un 74LS04 fabbricato in Romania negli anni Ottanta.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:74LS04.jpg"]],
  "ic-7400": [
    ["nand-gate-1.jpg",900,468,"A 7400 (Fairchild 9N00), il primo chip della famiglia 7400.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:7400_9N00.jpg"],
    ["nand-gate-2.jpg",829,900,"Il die di silicio del 7400, con i suoi cuscinetti etichettati per perno (A1, B1, Y1 ...).","Maximumspatium","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:7400_NS_443_die_annotated.jpg"]],
  "ic-7402": [
    ["nor-gate-1.jpg",900,468,"A 7402 (Fairchild 9N02).","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:7402_9N02.jpg"],
    ["ic-7402-1.jpg",900,460,"Le stesse quattro porte NOR in una famiglia più nuova e più veloce: la 74ALS02.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:SN74ALS02N.jpg"]],
  "ic-7486": [
    ["xor-gate-1.jpg",900,787,"A 74LS86 (made in Romania, 1991).","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:74LS86.jpg"],
    ["ic-7486-1.jpg",900,899,"Il dado di un 74HC86, la versione CMOS: quattro circuiti di cancello XOR.","Cole L","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:TI_HC86_QUAD_2-INPUT_XOR_GATES_(50592736716).png"]],
  "ic-74157": [
    ["multiplexer-1.jpg",900,473,"Un Texas Instruments SN74LS157.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:SN74LS157N.jpg"]],
  "ic-7474": [
    ["d-flip-flop-1.jpg",900,478,"Un Motorola SN74LS74A.","Erwin138 at Hebrew Wikipedia","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:7474_flip_flop.JPG"],
    ["ic-7474-1.jpg",900,787,"A 74LS74 (made in Romania, 1990).","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:74LS74.jpg"]],
  "ic-74161": [
    ["ic-74161-1.jpg",900,690,"Un contatore 74HCT161 in un piccolo pacchetto di montaggio superficiale: la versione CMOS della 74LS161.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:74HCT161D.jpg"],
    ["ic-74161-2.jpg",900,731,"La die di silicio di un contatore 74HCT161.","Mikhail Svarichevsky","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:RCA-CD54HCT161F-HD.jpg"]],
  "ic-74138": [
    ["decoder-1.jpg",900,473,"Un Texas Instruments SN74LS138.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:SN74LS138N_2.jpg"],
    ["ic-74138-1.jpg",900,445,"Un Hitachi HD74LS138.","Drahtlos","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Hitachi_HD74LS138P.jpg"]],
  "ic-74245": [
    ["bus-interface-1.jpg",900,391,"Un Texas Instruments SN74LS245.","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:SN74LS245N_1.jpg"]],
  "ic-74373": [
    ["ic-74373-1.jpg",900,506,"A 74LS373 fermo sulla scheda principale di un Commodore Amiga 1000.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Commodore_Amiga_1000_-_main_board_-_Panasonic_74LS373-9007.jpg"]],
  "ic-74273": [
    ["registers-1.jpg",900,675,"Un Hitachi 74LS273 su una scheda di espansione.","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Animation_Technologies_LifeView_LR25_-_Hitachi_LS273-2523.jpg"]],
  "ic-74181": [
    ["alu-1.jpg",900,594,"Un Fairchild 74LS181.","Drahtlos","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Fairchild_F74LS181PC.jpg"],
    ["alu-2.jpg",900,898,"Il die di silicio di un 74HC181, la versione CMOS.","Mikhail Svarichevsky","CC BY 3.0","https://creativecommons.org/licenses/by/3.0","https://commons.wikimedia.org/wiki/File:Toshiba-TC74HC181P-HD.jpg"]],
  "ic-74151": [
    ["multiplexer-2.jpg",900,506,"Un Texas Instruments SN74LS151 su una scheda grafica ATI EGA (1980).","Raimond Spekking","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:ATI_EGA_Wonder_800%2B_-_Texas_Instruments_SN74LS151N-0028.jpg"],
    ["ic-74151-1.jpg",900,688,"Un multiplexer di tipo 74151 (CDB4151, realizzato in Romania).","Mister rf","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:CDB4151EM.jpg"]],
};
