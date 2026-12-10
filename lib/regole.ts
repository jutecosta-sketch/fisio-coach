import type { Stato, ZonaId } from './tipi';
import { doloreAttuale, oggi, percorsiPerZona, serie, sposta } from './logica';

export interface Contesto {
  dolore: Partial<Record<ZonaId, number>>;
  orePc: number;
  oreSonno: number;
  stress: number;
  attivitaBassa: boolean;
  giorniFermo: number;
}

export interface Suggerimento {
  testo: string;
  href: string;
}

export interface Regola {
  id: string;
  priorita: number; // più alto = mostrato prima
  motivo: string;
  se: (c: Contesto) => boolean;
  suggerisci: Suggerimento[];
}

const routine = (id: string, testo: string): Suggerimento => ({ testo, href: `/routine/scheda?id=${id}` });
const max = (c: Contesto, ...zone: ZonaId[]) => Math.max(0, ...zone.map((z) => c.dolore[z] ?? 0));

// Per aggiungere un consiglio basta aggiungere una voce a questo elenco.
export const REGOLE: Regola[] = [
  {
    id: 'dolore-molto-alto', priorita: 100, motivo: 'Hai segnato un dolore di 9 o più',
    se: (c) => Object.values(c.dolore).some((v) => v! >= 9),
    suggerisci: [
      { testo: 'Con un dolore così forte senti un medico prima di fare esercizi', href: '/mappa' },
      routine('full-body-relax', 'Se te la senti, solo respiro e posizioni comode'),
    ],
  },
  {
    id: 'cervicale-sedentaria', priorita: 90, motivo: 'Dolore cervicale alto, molte ore al PC e poco movimento',
    se: (c) => max(c, 'cervicale', 'collo') > 7 && c.orePc > 6 && c.attivitaBassa,
    suggerisci: [
      routine('cervicale-5', 'Routine cervicale delicata'),
      { testo: 'Pausa di movimento ogni ora', href: '/promemoria' },
      routine('stretching-ufficio', 'Stretching per il trapezio'),
      { testo: 'Programma posturale da ufficio', href: '/programmi' },
    ],
  },
  {
    id: 'sciatica', priorita: 85, motivo: 'Dolore al nervo sciatico',
    se: (c) => max(c, 'sciatico') >= 4,
    suggerisci: [routine('anti-sciatica', 'Routine Anti Sciatica')],
  },
  {
    id: 'lombare', priorita: 80, motivo: 'Dolore nella parte bassa della schiena',
    se: (c) => max(c, 'lombare', 'schiena-bassa') >= 4,
    suggerisci: [routine('recupero-schiena', 'Recupero Schiena'), routine('schiena-sana', 'Poi Schiena Sana')],
  },
  {
    id: 'cervicale', priorita: 75, motivo: 'Tensione a collo o trapezio',
    se: (c) => max(c, 'cervicale', 'collo', 'trapezio') >= 4,
    suggerisci: [routine('cervicale-10', 'Cervicale 10 minuti')],
  },
  {
    id: 'spalle', priorita: 70, motivo: 'Fastidio a spalle o scapole',
    se: (c) => max(c, 'spalle', 'scapole') >= 4,
    suggerisci: [routine('recupero-spalle', 'Recupero Spalle')],
  },
  {
    id: 'ginocchia', priorita: 70, motivo: 'Dolore alle ginocchia',
    se: (c) => max(c, 'ginocchia') >= 4,
    suggerisci: [routine('ginocchia', 'Ginocchia stabili')],
  },
  {
    id: 'polsi', priorita: 60, motivo: 'Dolore a polsi o gomiti',
    se: (c) => max(c, 'polsi', 'gomiti', 'mani') >= 4,
    suggerisci: [routine('polsi-gomiti', 'Polsi e gomiti')],
  },
  {
    id: 'ore-pc', priorita: 50, motivo: 'Passi più di 6 ore al computer',
    se: (c) => c.orePc > 6,
    suggerisci: [routine('postura-pc', 'Postura PC'), { testo: 'Attiva i promemoria per le pause', href: '/promemoria' }],
  },
  {
    id: 'stress-sonno', priorita: 40, motivo: 'Stress alto o sonno scarso',
    se: (c) => c.stress >= 7 || (c.oreSonno > 0 && c.oreSonno < 6),
    suggerisci: [routine('mobilita-sera', 'Mobilità Serale')],
  },
  {
    id: 'ripartenza', priorita: 30, motivo: 'Sei fermo da qualche giorno',
    se: (c) => c.giorniFermo >= 3,
    suggerisci: [routine('cervicale-5', 'Riparti con 5 minuti')],
  },
  {
    id: 'sempre', priorita: 0, motivo: 'Per tenere il corpo in movimento',
    se: () => true,
    suggerisci: [routine('mobilita-mattina', 'Mobilità Mattutina'), routine('anti-sedentarieta', 'Anti Sedentarietà')],
  },
];

export function contestoDa(stato: Stato, data = oggi()): Contesto {
  const dolore: Contesto['dolore'] = {};
  // contano solo le registrazioni degli ultimi 14 giorni
  doloreAttuale(stato.dolori.filter((d) => d.data >= sposta(data, -13))).forEach((d, zona) => (dolore[zona] = d.livello));
  const ultima = stato.sessioni.map((s) => s.data).sort().at(-1);
  let giorniFermo = 0;
  if (ultima && serie(stato.sessioni, data) === 0) {
    for (let g = ultima; g < data && giorniFermo < 99; g = sposta(g, 1)) giorniFermo++;
  }
  const p = stato.profilo;
  return {
    dolore, giorniFermo,
    orePc: p.orePc ?? stato.valutazione?.oreSeduto ?? 0,
    oreSonno: p.oreSonno ?? 0,
    stress: p.stress,
    attivitaBassa: p.attivita === 'bassa',
  };
}

/** Consigli ordinati per priorità, senza doppioni. */
export function consigli(c: Contesto, quanti = 4) {
  const visti = new Set<string>();
  return REGOLE.filter((r) => r.se(c))
    .sort((a, b) => b.priorita - a.priorita)
    .flatMap((r) => r.suggerisci.map((s) => ({ ...s, motivo: r.motivo })))
    .filter((s) => !visti.has(s.href) && visti.add(s.href))
    .slice(0, quanti);
}

export const percorsiConsigliati = (c: Contesto) =>
  (Object.entries(c.dolore) as [ZonaId, number][])
    .sort((a, b) => b[1] - a[1])
    .flatMap(([z]) => percorsiPerZona(z))
    .filter((p, i, tutti) => tutti.indexOf(p) === i)
    .slice(0, 3);
