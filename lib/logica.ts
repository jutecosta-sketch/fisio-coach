import { PERCORSI } from '@/data/percorsi';
import { ROUTINE } from '@/data/routine';
import { esercizioDa } from '@/data/esercizi';
import type { Dolore, Obiettivo, Profilo, Routine, Sessione, Stato, Valutazione, ZonaId } from './tipi';

export function oggi(d = new Date()): string {
  const due = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`;
}

export function sposta(data: string, giorni: number): string {
  const [a, m, g] = data.split('-').map(Number);
  return oggi(new Date(a, m - 1, g + giorni));
}

export function bmi(p: Pick<Profilo, 'peso' | 'altezza'>) {
  if (!p.peso || !p.altezza) return null;
  const valore = Math.round((p.peso / (p.altezza / 100) ** 2) * 10) / 10;
  const classe = valore < 18.5 ? 'sottopeso' : valore < 25 ? 'normopeso' : valore < 30 ? 'sovrappeso' : 'obesità';
  return { valore, classe };
}

const media = (v: number[]) => (v.length ? Math.round((v.reduce((s, x) => s + x, 0) / v.length) * 10) / 10 : null);

/** Dolore di ogni giorno: media delle zone registrate e dei valori dopo le sessioni. */
export function dolorePerGiorno(stato: Pick<Stato, 'dolori' | 'sessioni'>, zona?: ZonaId) {
  const giorni = new Map<string, number[]>();
  const aggiungi = (g: string, v: number) => giorni.set(g, [...(giorni.get(g) ?? []), v]);
  stato.dolori.filter((d) => !zona || d.zona === zona).forEach((d) => aggiungi(d.data, d.livello));
  if (!zona) stato.sessioni.forEach((s) => aggiungi(s.data, s.doloreDopo));
  return [...giorni].sort(([a], [b]) => a.localeCompare(b)).map(([data, v]) => ({ data, dolore: media(v)! }));
}

export function doloreMedio(stato: Pick<Stato, 'dolori' | 'sessioni'>, giorni: number, fine = oggi()) {
  const inizio = sposta(fine, -(giorni - 1));
  return media(dolorePerGiorno(stato).filter((p) => p.data >= inizio && p.data <= fine).map((p) => p.dolore));
}

/** Giorni consecutivi con almeno una sessione. Oggi ancora vuoto non spezza la serie. */
export function serie(sessioni: Pick<Sessione, 'data'>[], fine = oggi()) {
  const giorni = new Set(sessioni.map((s) => s.data));
  let giorno = giorni.has(fine) ? fine : sposta(fine, -1);
  let n = 0;
  while (giorni.has(giorno)) {
    n++;
    giorno = sposta(giorno, -1);
  }
  return n;
}

/** Ultimo livello registrato per ogni zona. */
export function doloreAttuale(dolori: Dolore[]) {
  const ultimi = new Map<ZonaId, Dolore>();
  for (const d of [...dolori].sort((a, b) => a.data.localeCompare(b.data))) ultimi.set(d.zona, d);
  return ultimi;
}

export const durataRoutine = (r: Routine) =>
  r.esercizi.reduce((s, id) => s + (esercizioDa(id)?.durata ?? 0) + 10, 0);

export const minutiRoutine = (r: Routine) => Math.max(1, Math.round(durataRoutine(r) / 60));

/** Stima: MET leggeri (2,5-3,5) per peso e tempo. Senza peso si assumono 70 kg. */
export const calorie = (r: Routine, peso = 70) =>
  Math.round(((2 + r.difficolta * 0.5) * peso * durataRoutine(r)) / 3600);

export const tutteLeRoutine = (stato: Pick<Stato, 'routine'>) => [...ROUTINE, ...stato.routine];

export const percorsiPerZona = (zona: ZonaId) => PERCORSI.filter((p) => p.zone.includes(zona));

export function avanzamento(o: Obiettivo, stato: Pick<Stato, 'sessioni' | 'dolori'>, fine = oggi()) {
  const dopo = stato.sessioni.filter((s) => s.data >= o.creato);
  if (o.tipo === 'streak') return { fatto: serie(stato.sessioni, fine), traguardo: o.traguardo };
  if (o.tipo === 'allenamenti') return { fatto: dopo.filter((s) => s.completata).length, traguardo: o.traguardo };
  if (o.tipo === 'postura') return { fatto: new Set(dopo.map((s) => s.data)).size, traguardo: o.traguardo };
  // dolore: punti scesi dal primo valore registrato all'ultimo
  const punti = dolorePerGiorno({ dolori: stato.dolori, sessioni: [] }, o.zona);
  const sceso = punti.length > 1 ? punti[0].dolore - punti[punti.length - 1].dolore : 0;
  return { fatto: Math.max(0, Math.round(sceso * 10) / 10), traguardo: o.traguardo };
}

export function riepilogo(v: Valutazione) {
  const note: string[] = [];
  if (v.intensita >= 7) note.push('Dolore alto: inizia con routine delicate e valuta una visita medica o fisioterapica.');
  if (v.durata === 'più di 3 mesi') note.push('Il problema dura da oltre 3 mesi: conviene farlo valutare da un professionista.');
  if (v.oreSeduto >= 6) note.push('Passi molte ore seduto: le pause ogni ora sono la prima cosa da fare.');
  if (v.attivitaSettimanale < 2) note.push('Poco movimento: punta ad almeno 3 brevi sessioni a settimana.');
  if (v.sonno <= 5) note.push('Sonno scarso: aumenta la sensibilità al dolore, curalo insieme agli esercizi.');
  if (v.stress >= 7) note.push('Stress alto: aggiungi la respirazione, aiuta a sciogliere la tensione.');
  return note;
}

const conta = (v: string[]) =>
  [...v.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map<string, number>())].sort((a, b) => b[1] - a[1]);

export function statistiche(stato: Pick<Stato, 'dolori' | 'sessioni'>, fine = oggi()) {
  const settimane = Array.from({ length: 8 }, (_, i) => {
    const a = sposta(fine, -7 * (7 - i));
    const da = sposta(a, -6);
    const s = stato.sessioni.filter((x) => x.data >= da && x.data <= a);
    const completate = s.filter((x) => x.completata).length;
    return {
      settimana: a.slice(5).split('-').reverse().join('/'),
      sessioni: s.length,
      aderenza: s.length ? Math.round((completate / s.length) * 100) : 0,
    };
  });
  return {
    settimane,
    aree: conta(stato.dolori.filter((d) => d.livello >= 4).map((d) => d.zona)).slice(0, 6),
    esercizi: conta(stato.sessioni.flatMap((s) => s.esercizi)).slice(0, 6),
    primaDopo: stato.sessioni.slice(-12).map((s) => ({ giorno: s.data.slice(5).split('-').reverse().join('/'), prima: s.dolorePrima, dopo: s.doloreDopo })),
  };
}

/** Orari della giornata per un promemoria che si ripete dentro la fascia scelta. */
export function orariPromemoria(dalle: string, alle: string, ogni: number) {
  const minuti = (x: string) => Number(x.slice(0, 2)) * 60 + Number(x.slice(3, 5));
  const orari: { hour: number; minute: number }[] = [];
  for (let m = minuti(dalle) + ogni; ogni > 0 && m <= minuti(alle); m += ogni) orari.push({ hour: Math.floor(m / 60), minute: m % 60 });
  return orari;
}
