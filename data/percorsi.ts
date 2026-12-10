import type { Percorso, ZonaId } from '@/lib/tipi';

// Ogni percorso ha tre fasi: calmare, muovere, rinforzare.
const p = (id: string, nome: string, zone: string, routine: string, intro: string, calmare: string, muovere: string, rinforzare: string): Percorso => ({
  id, nome, intro, zone: zone.split(' ') as ZonaId[], routine: routine.split(' '),
  fasi: [
    { nome: 'Fase 1 · Calmare', obiettivo: 'Ridurre dolore e tensione (circa 1-2 settimane).', esercizi: calmare.split(' ') },
    { nome: 'Fase 2 · Muovere', obiettivo: 'Recuperare movimento senza dolore (2-3 settimane).', esercizi: muovere.split(' ') },
    { nome: 'Fase 3 · Rinforzare', obiettivo: 'Dare stabilità per non ricadere (dalla quarta settimana).', esercizi: rinforzare.split(' ') },
  ],
});

export const PERCORSI: Percorso[] = [
  p('cervicale', 'Cervicale', 'cervicale collo testa mandibola', 'cervicale-5 cervicale-10 cervicale-15', 'Per il dolore alla base del collo legato a postura e tensione.', 'suboccipitali respirazione-478', 'retrazione-mento rotazione-collo flesso-estensione-collo', 'isometria-collo retrazione-scapole'),
  p('tensione-trapezio', 'Tensione trapezio', 'trapezio', 'cervicale-10 stretching-ufficio', 'Spalle che salgono verso le orecchie.', 'respirazione-diaframma inclinazione-collo', 'rotazione-spalle elevatore-scapola', 'retrazione-scapole y-t-w'),
  p('rigidita-collo', 'Rigidità del collo', 'collo', 'cervicale-5 mobilita-mattina', 'Quando girare la testa è difficile.', 'suboccipitali respirazione-478', 'rotazione-collo flesso-estensione-collo inclinazione-collo', 'isometria-collo retrazione-mento'),
  p('dolore-spalle', 'Dolore alle spalle', 'spalle', 'recupero-spalle', 'Per il dolore da sovraccarico, senza trauma.', 'pendolo respirazione-costale', 'incrocio-braccio stipite scivolamento-muro', 'extrarotazione retrazione-scapole'),
  p('instabilita-spalle', 'Instabilità delle spalle', 'spalle scapole', 'recupero-spalle', 'Qui conta il controllo più dell’allungamento. Dopo una lussazione segui il tuo medico.', 'pendolo respirazione-diaframma', 'retrazione-scapole rotazione-spalle', 'extrarotazione y-t-w plank-lato'),
  p('tra-scapole', 'Dolore tra le scapole', 'scapole schiena-alta', 'postura-pc', 'Il classico dolore da scrivania.', 'respirazione-costale bambino', 'rotazione-toracica estensione-toracica', 'retrazione-scapole y-t-w'),
  p('dorsalgia', 'Dorsalgia', 'schiena-alta schiena-media dorsali', 'schiena-sana postura-pc', 'Rigidità e dolore nella parte centrale della schiena.', 'respirazione-diaframma child-laterale', 'gatto-mucca rotazione-toracica estensione-toracica', 'bird-dog retrazione-scapole'),
  p('lombalgia', 'Lombalgia', 'lombare schiena-bassa', 'recupero-schiena schiena-sana', 'Mal di schiena comune: restare attivi, con gradualità, aiuta più del riposo a letto.', 'respirazione-diaframma ginocchia-petto retroversione-bacino', 'rotazione-lombare gatto-mucca flessori-anca', 'ponte bird-dog dead-bug'),
  p('sciatica', 'Sciatica', 'sciatico glutei lombare', 'anti-sciatica', 'Dolore che scende lungo la gamba. Se compare debolezza serve subito il medico.', 'respirazione-diaframma retroversione-bacino camminata', 'neural-sciatico piriforme mckenzie', 'ponte bird-dog clamshell'),
  p('rigidita-lombare', 'Rigidità lombare', 'lombare', 'mobilita-mattina schiena-sana', 'Schiena “bloccata” al mattino o dopo ore seduto.', 'ginocchia-petto bambino', 'rotazione-lombare gatto-mucca ischiocrurali', 'ponte dead-bug'),
  p('dolore-anca', 'Dolore all’anca', 'anche inguine glutei', 'anti-sedentarieta', 'Rigidità e fastidio da sedentarietà o sovraccarico.', 'respirazione-diaframma farfalla', 'flessori-anca piriforme', 'clamshell ponte equilibrio'),
  p('dolore-ginocchia', 'Dolore alle ginocchia', 'ginocchia quadricipiti', 'ginocchia', 'Per il dolore da sovraccarico, senza gonfiore né trauma.', 'isometria-quadricipite adduttori-isometrici', 'quadricipite-piedi ischiocrurali polpaccio-muro', 'ponte clamshell sit-to-stand'),
  p('dolore-polsi', 'Dolore ai polsi', 'polsi mani', 'polsi-gomiti', 'Tastiera, mouse e telefono: pause e gradualità.', 'tendini-mano', 'flessori-polso estensori-polso', 'eccentrica-polso'),
  p('dolore-gomiti', 'Dolore ai gomiti', 'gomiti braccia', 'polsi-gomiti', 'Tendini irritati da prese ripetute.', 'tendini-mano estensori-polso', 'flessori-polso bicipite-muro', 'eccentrica-polso extrarotazione'),
  p('piedi-affaticati', 'Piedi affaticati', 'piedi caviglie polpacci tibiali', 'piedi-leggeri', 'Per pianta dolente e gambe pesanti.', 'pallina-pianta', 'alfabeto-caviglia polpaccio-muro', 'asciugamano-dita sollevamento-talloni tibiale'),
  p('postura-ufficio', 'Postura da ufficio', 'cervicale schiena-alta lombare petto', 'postura-pc stretching-ufficio', 'Per chi passa la giornata alla scrivania.', 'respirazione-costale decompressione-porta', 'estensione-toracica stipite flessori-anca', 'retrazione-scapole scivolamento-muro'),
  p('postura-smart', 'Postura da smart working', 'cervicale spalle lombare', 'postura-smart', 'Per chi lavora da casa con postazioni di fortuna.', 'respirazione-diaframma bambino', 'seduta-neutra gatto-mucca stipite', 'ponte bird-dog'),
  p('mobilita-generale', 'Mobilità generale', 'schiena-media anche spalle', 'mobilita-completa mobilita-mattina mobilita-sera', 'Mantenere il corpo libero di muoversi.', 'respirazione-diaframma', 'gatto-mucca rotazione-toracica rotazione-spalle farfalla', 'sit-to-stand equilibrio plank-lato'),
];
