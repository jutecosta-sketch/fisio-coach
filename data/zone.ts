import type { Zona, ZonaId } from '@/lib/tipi';

const z = (id: ZonaId, nome: string, problemi: string, evita: string, recupero: string, avviso?: string): Zona => ({
  id, nome, problemi: problemi.split('|'), evita: evita.split('|'), recupero, avviso,
});

export const ZONE: Zona[] = [
  z('testa', 'Testa', 'Cefalea tensiva|Affaticamento da schermo', 'Movimenti bruschi del collo|Sforzi in apnea', '1-2 settimane se legata a tensione muscolare', 'Mal di testa improvviso e molto intenso, con febbre, disturbi della vista o della parola: chiama subito il 112.'),
  z('mandibola', 'Mandibola', 'Serramento dei denti|Disturbo temporo-mandibolare', 'Gomme da masticare|Cibi molto duri|Aprire la bocca al massimo', '3-8 settimane', 'Dolore alla mandibola con peso al petto o affanno: chiama il 112. Blocchi della bocca: senti il dentista.'),
  z('collo', 'Collo', 'Torcicollo|Tensione muscolare|Postura a testa avanti', 'Rotazioni complete e veloci della testa|Telefono tenuto tra spalla e orecchio', '1-3 settimane per le forme muscolari'),
  z('cervicale', 'Cervicale', 'Cervicalgia posturale|Rigidità|Tensione dei muscoli suboccipitali', 'Rotazioni complete della testa|Carichi sopra la testa durante il dolore|Letture lunghe a testa china', '2-6 settimane', 'Formicolio o perdita di forza a braccia o mani, vertigini o dolore dopo un trauma: serve il medico.'),
  z('trapezio', 'Trapezio', 'Contrattura da stress|Sovraccarico da postura', 'Scrollate di spalle con carichi|Borse pesanti su un solo lato', '1-3 settimane'),
  z('spalle', 'Spalle', 'Sindrome da conflitto|Sovraccarico della cuffia dei rotatori|Instabilità', 'Spinte sopra la testa dolorose|Alzate oltre i 90° con peso|Dormire sul lato dolente', '4-12 settimane', 'Se non riesci ad alzare il braccio o la spalla è uscita o gonfia, fatti visitare.'),
  z('petto', 'Petto', 'Muscoli pettorali accorciati|Dolore muscolare da sforzo', 'Spinte pesanti finché fa male|Posizione chiusa a lungo', '1-3 settimane se muscolare', 'Dolore al petto improvviso, oppressivo, con affanno, sudore o nausea: può essere cardiaco. Chiama il 112, non fare esercizi.'),
  z('dorsali', 'Dorsali', 'Contrattura|Sovraccarico da trazioni', 'Trazioni a cedimento durante il dolore', '1-3 settimane'),
  z('scapole', 'Scapole', 'Dolore interscapolare posturale|Debolezza degli stabilizzatori', 'Stare curvi a lungo|Panca con carichi alti', '2-5 settimane'),
  z('braccia', 'Braccia', 'Affaticamento muscolare|Tendinite del bicipite', 'Curl pesanti dolorosi|Gesti ripetitivi senza pause', '2-4 settimane', 'Dolore al braccio sinistro con peso al petto: chiama il 112.'),
  z('gomiti', 'Gomiti', 'Epicondilite (gomito del tennista)|Epitrocleite', 'Prese forti ripetute|Sollevare con il palmo in basso', '6-12 settimane'),
  z('polsi', 'Polsi', 'Sovraccarico da tastiera e mouse|Sindrome del tunnel carpale', 'Appoggi a polso piegato al massimo|Lunghe digitazioni senza pause', '3-8 settimane', 'Formicolio notturno o perdita di presa: fatti visitare.'),
  z('mani', 'Mani', 'Rigidità|Affaticamento da smartphone', 'Stringere forte a lungo|Uso prolungato del pollice', '2-4 settimane'),
  z('schiena-alta', 'Schiena alta', 'Rigidità toracica|Dorso curvo posturale', 'Stare piegati in avanti a lungo|Carichi sopra la testa con schiena rigida', '2-4 settimane'),
  z('schiena-media', 'Schiena media', 'Dorsalgia posturale|Rigidità delle coste', 'Torsioni forzate con peso', '2-4 settimane'),
  z('schiena-bassa', 'Schiena bassa', 'Lombalgia muscolare|Rigidità da sedentarietà', 'Sollevare a schiena curva|Restare seduto oltre un’ora', '2-6 settimane'),
  z('lombare', 'Zona lombare', 'Lombalgia aspecifica|Rigidità mattutina|Sovraccarico discale', 'Flessioni in avanti con peso|Sit-up completi|Torsioni brusche', '2-8 settimane', 'Perdita di controllo di vescica o intestino, insensibilità tra le gambe o debolezza crescente: pronto soccorso subito.'),
  z('glutei', 'Glutei', 'Sindrome del piriforme|Debolezza del medio gluteo', 'Sedute lunghe su superfici dure|Corsa in salita durante il dolore', '2-6 settimane'),
  z('sciatico', 'Nervo sciatico', 'Irritazione dello sciatico|Sindrome del piriforme', 'Allungamenti forzati a gamba tesa|Flessioni profonde del busto|Sedute prolungate', '4-12 settimane', 'Debolezza del piede, insensibilità tra le gambe o disturbi urinari: pronto soccorso subito.'),
  z('anche', 'Anche', 'Flessori dell’anca accorciati|Borsite|Rigidità', 'Accosciate profonde dolorose|Gambe accavallate a lungo', '3-8 settimane'),
  z('inguine', 'Inguine', 'Stiramento degli adduttori|Sovraccarico da calcio', 'Scatti e cambi di direzione|Spaccate forzate', '2-6 settimane', 'Rigonfiamento all’inguine: fatti visitare per escludere un’ernia.'),
  z('quadricipiti', 'Quadricipiti', 'Affaticamento|Stiramento', 'Calci e scatti a freddo', '1-4 settimane'),
  z('ginocchia', 'Ginocchia', 'Dolore femoro-rotuleo|Tendinopatia rotulea|Sovraccarico', 'Salti|Accosciate oltre il dolore|Torsioni a piede bloccato', '4-12 settimane', 'Ginocchio gonfio, che cede o si blocca, o dolore dopo una distorsione: fatti visitare.'),
  z('polpacci', 'Polpacci', 'Crampi|Contrattura|Tendine d’Achille affaticato', 'Salti e scatti a freddo', '1-3 settimane', 'Polpaccio gonfio, caldo e arrossato: urgenza medica (possibile trombosi).'),
  z('tibiali', 'Tibiali', 'Periostite da corsa|Affaticamento', 'Corsa su superfici dure durante il dolore|Aumenti rapidi del carico', '3-8 settimane'),
  z('caviglie', 'Caviglie', 'Esiti di distorsione|Rigidità', 'Terreni irregolari durante il dolore', '2-8 settimane', 'Se non riesci ad appoggiare il piede dopo un trauma, serve una radiografia.'),
  z('piedi', 'Piedi', 'Fascite plantare|Piedi affaticati', 'Stare in piedi a lungo su superfici dure|Scarpe senza sostegno', '4-12 settimane'),
];

export const zonaDa = (id: ZonaId) => ZONE.find((x) => x.id === id)!;
