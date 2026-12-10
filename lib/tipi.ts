export type ZonaId =
  | 'testa' | 'mandibola' | 'collo' | 'cervicale' | 'trapezio' | 'spalle' | 'petto' | 'dorsali' | 'scapole'
  | 'braccia' | 'gomiti' | 'polsi' | 'mani' | 'schiena-alta' | 'schiena-media' | 'schiena-bassa' | 'lombare'
  | 'glutei' | 'sciatico' | 'anche' | 'inguine' | 'quadricipiti' | 'ginocchia' | 'polpacci' | 'tibiali'
  | 'caviglie' | 'piedi';

export type Categoria = 'stretching' | 'mobilita' | 'rinforzo' | 'decompressione' | 'respirazione' | 'postura';
export type Figura = 'collo' | 'spalle' | 'schiena' | 'anche' | 'gambe' | 'piedi' | 'mani' | 'respiro' | 'terra';

export interface Zona {
  id: ZonaId;
  nome: string;
  problemi: string[];
  evita: string[];
  recupero: string;
  avviso?: string;
}

export interface Esercizio {
  id: string;
  nome: string;
  descrizione: string;
  categoria: Categoria;
  tipologia: 'statico' | 'dinamico' | 'isometrico' | 'respirazione';
  zone: ZonaId[];
  livello: 1 | 2 | 3;
  durata: number; // secondi
  ripetizioni: string;
  passi: string[];
  benefici: string[];
  errori: string[];
  controindicazioni: string[];
  miniatura: Figura;
}

export interface Routine {
  id: string;
  nome: string;
  descrizione: string;
  difficolta: 1 | 2 | 3;
  esercizi: string[];
  personale?: boolean;
}

export type Contesto = 'ufficio' | 'smart working' | 'gaming' | 'guida' | 'studio';

export interface Programma {
  id: string;
  nome: string;
  contesto: Contesto;
  spiegazione: string[];
  checklist: string[];
  esercizi: string[];
  figura: Figura;
}

export interface Percorso {
  id: string;
  nome: string;
  intro: string;
  zone: ZonaId[];
  routine: string[];
  fasi: { nome: string; obiettivo: string; esercizi: string[] }[];
}

export interface Profilo {
  nome: string;
  eta?: number;
  sesso: '' | 'donna' | 'uomo' | 'altro';
  altezza?: number; // cm
  peso?: number; // kg
  attivita: 'bassa' | 'media' | 'alta';
  sedentario: boolean;
  orePc?: number;
  oreSonno?: number;
  stress: number; // 1-10
  infortuni: string;
  interventi: string;
  patologie: string;
  note: string;
}

export interface Valutazione {
  data: string;
  zone: ZonaId[];
  intensita: number;
  durata: string;
  frequenza: string;
  peggiora: string;
  migliora: string;
  oreSeduto: number;
  attivitaSettimanale: number; // volte
  sonno: number; // 1-10
  stress: number; // 1-10
}

export interface Dolore {
  id: string;
  data: string; // AAAA-MM-GG
  zona: ZonaId;
  livello: number;
  nota: string;
}

export interface Sessione {
  id: string;
  data: string;
  ora: string;
  routineId?: string;
  nome: string;
  esercizi: string[];
  completata: boolean;
  dolorePrima: number;
  doloreDopo: number;
  durata: number; // secondi
  note: string;
}

export interface Obiettivo {
  id: string;
  tipo: 'streak' | 'allenamenti' | 'dolore' | 'postura';
  titolo: string;
  traguardo: number;
  zona?: ZonaId;
  creato: string;
}

export interface Promemoria {
  id: string;
  testo: string;
  ogni: number; // minuti
  attivo: boolean;
}

export interface Stato {
  versione: 1;
  profilo: Profilo;
  valutazione: Valutazione | null;
  dolori: Dolore[];
  sessioni: Sessione[];
  obiettivi: Obiettivo[];
  routine: Routine[]; // create dall'utente
  promemoria: Promemoria[];
  dalle: string; // fascia oraria dei promemoria
  alle: string;
  video: Record<string, string>; // collegamenti scelti dall'utente
  checklist: Record<string, string[]>; // voci spuntate per "programma|data"
  tema: 'sistema' | 'chiaro' | 'scuro';
}
