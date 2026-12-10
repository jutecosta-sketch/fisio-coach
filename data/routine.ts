import type { Routine } from '@/lib/tipi';

const r = (id: string, nome: string, difficolta: 1 | 2 | 3, descrizione: string, esercizi: string): Routine => ({
  id, nome, difficolta, descrizione, esercizi: esercizi.split(' '),
});

export const ROUTINE: Routine[] = [
  r('cervicale-5', 'Cervicale 5 minuti', 1, 'Il minimo che fa la differenza.', 'retrazione-mento rotazione-collo inclinazione-collo rotazione-spalle respirazione-478'),
  r('cervicale-10', 'Cervicale 10 minuti', 1, 'Collo, trapezio e scapole.', 'retrazione-mento flesso-estensione-collo rotazione-collo inclinazione-collo elevatore-scapola rotazione-spalle retrazione-scapole stipite respirazione-diaframma'),
  r('cervicale-15', 'Cervicale 15 minuti', 2, 'Mobilità e rinforzo del collo.', 'suboccipitali retrazione-mento rotazione-collo inclinazione-collo elevatore-scapola isometria-collo rotazione-spalle stipite scivolamento-muro retrazione-scapole rotazione-toracica respirazione-diaframma'),
  r('anti-sciatica', 'Anti Sciatica', 1, 'Delicata: fermati se il dolore scende verso il piede.', 'respirazione-diaframma retroversione-bacino piriforme neural-sciatico flessori-anca ponte camminata'),
  r('schiena-sana', 'Schiena Sana', 2, 'Mobilità e stabilità per tutta la colonna.', 'gatto-mucca bambino retroversione-bacino ponte bird-dog dead-bug flessori-anca'),
  r('mobilita-mattina', 'Mobilità Mattutina', 1, 'Per sciogliersi appena svegli.', 'rotazione-lombare ginocchia-petto gatto-mucca rotazione-collo rotazione-spalle alfabeto-caviglia'),
  r('mobilita-sera', 'Mobilità Serale', 1, 'Rallenta e prepara al sonno.', 'rotazione-toracica bambino piriforme ischiocrurali suboccipitali respirazione-478'),
  r('stretching-ufficio', 'Stretching Ufficio', 1, 'Tutto in piedi o sulla sedia.', 'inclinazione-collo rotazione-spalle flessori-polso estensori-polso estensione-toracica decompressione-porta'),
  r('postura-pc', 'Postura PC', 1, 'Contro la testa in avanti e le spalle chiuse.', 'seduta-neutra retrazione-mento retrazione-scapole stipite estensione-toracica scivolamento-muro'),
  r('postura-smart', 'Postura Smart Working', 2, 'Per le giornate sul tavolo di casa.', 'seduta-neutra retrazione-mento gatto-mucca flessori-anca stipite ponte camminata'),
  r('recupero-schiena', 'Recupero Schiena', 1, 'Per i giorni in cui la schiena tira.', 'respirazione-diaframma retroversione-bacino ginocchia-petto rotazione-lombare bambino child-laterale'),
  r('recupero-spalle', 'Recupero Spalle', 2, 'Scarico e rinforzo leggero.', 'pendolo incrocio-braccio stipite extrarotazione retrazione-scapole scivolamento-muro'),
  r('full-body-relax', 'Full Body Relax', 1, 'Allungamenti lenti e respiro.', 'respirazione-diaframma bambino inclinazione-collo rotazione-toracica farfalla ischiocrurali polpaccio-muro suboccipitali'),
  r('mobilita-completa', 'Mobilità Completa', 2, 'Dalla testa ai piedi.', 'rotazione-collo rotazione-spalle scivolamento-muro gatto-mucca rotazione-toracica flessori-anca farfalla ischiocrurali polpaccio-muro alfabeto-caviglia tendini-mano'),
  r('anti-sedentarieta', 'Routine Anti Sedentarietà', 2, 'Riattiva gambe e schiena.', 'camminata sit-to-stand sollevamento-talloni flessori-anca estensione-toracica equilibrio'),
  r('ginocchia', 'Ginocchia stabili', 1, 'Rinforzo senza salti.', 'isometria-quadricipite ponte clamshell sit-to-stand quadricipite-piedi polpaccio-muro'),
  r('polsi-gomiti', 'Polsi e gomiti', 1, 'Per chi usa mouse e smartphone.', 'tendini-mano flessori-polso estensori-polso eccentrica-polso rotazione-spalle'),
  r('piedi-leggeri', 'Piedi leggeri', 1, 'Dopo una giornata in piedi.', 'pallina-pianta alfabeto-caviglia asciugamano-dita polpaccio-muro sollevamento-talloni tibiale'),
];
