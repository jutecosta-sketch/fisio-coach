import { describe, expect, it } from 'vitest';
import { ESERCIZI } from '@/data/esercizi';
import { ROUTINE } from '@/data/routine';
import { PROGRAMMI } from '@/data/programmi';
import { PERCORSI } from '@/data/percorsi';
import { ZONE } from '@/data/zone';
import video from '@/data/video.json';
import { avanzamento, bmi, doloreMedio, orariPromemoria, serie, sposta } from './logica';
import { consigli, contestoDa } from './regole';
import { STATO_INIZIALE, leggiStato } from './archivio';
import type { Stato } from './tipi';

const sessione = (data: string, doloreDopo = 3) => ({
  id: data, data, ora: '10:00', nome: 'x', esercizi: [], completata: true, dolorePrima: 5, doloreDopo, durata: 60, note: '',
});

describe('dati iniziali', () => {
  const ids = new Set(ESERCIZI.map((e) => e.id));
  const zone = new Set(ZONE.map((z) => z.id));
  it('rispettano le quantità richieste', () => {
    expect(ids.size).toBeGreaterThanOrEqual(50);
    expect(ids.size).toBe(ESERCIZI.length);
    expect(ROUTINE.length).toBeGreaterThanOrEqual(15);
    expect(PROGRAMMI.length).toBeGreaterThanOrEqual(10);
    expect(PERCORSI.length).toBe(18);
    expect(zone.size).toBe(27);
  });
  it('non hanno riferimenti mancanti', () => {
    const usati = [...ROUTINE, ...PROGRAMMI].flatMap((x) => x.esercizi).concat(PERCORSI.flatMap((p) => p.fasi.flatMap((f) => f.esercizi)));
    expect(usati.filter((id) => !ids.has(id))).toEqual([]);
    expect(PERCORSI.flatMap((p) => p.routine).filter((id) => !ROUTINE.some((r) => r.id === id))).toEqual([]);
    expect([...ESERCIZI, ...PERCORSI].flatMap((x) => x.zone).filter((z) => !zone.has(z))).toEqual([]);
    expect(Object.keys(video).sort()).toEqual([...ids].sort());
  });
  it('ogni zona ha almeno un esercizio e un percorso', () => {
    for (const z of zone) {
      expect(ESERCIZI.some((e) => e.zone.includes(z)), z).toBe(true);
      expect(PERCORSI.some((p) => p.zone.includes(z)), z).toBe(true);
    }
  });
});

describe('calcoli', () => {
  it('BMI', () => {
    expect(bmi({ peso: 70, altezza: 175 })).toEqual({ valore: 22.9, classe: 'normopeso' });
    expect(bmi({ peso: 70 })).toBeNull();
  });
  it('date a cavallo di mese e anno', () => {
    expect(sposta('2026-12-31', 1)).toBe('2027-01-01');
    expect(sposta('2026-03-01', -1)).toBe('2026-02-28');
  });
  it('serie: oggi vuoto non la spezza', () => {
    const s = [sessione('2026-12-08'), sessione('2026-12-09')];
    expect(serie(s, '2026-12-10')).toBe(2);
    expect(serie(s, '2026-12-11')).toBe(0);
  });
  it('dolore medio nella finestra', () => {
    const stato = { dolori: [{ id: '1', data: '2026-12-10', zona: 'collo' as const, livello: 6, nota: '' }], sessioni: [sessione('2026-12-09', 2), sessione('2026-11-01', 10)] };
    expect(doloreMedio(stato, 7, '2026-12-10')).toBe(4);
  });
  it('obiettivo dolore: punti scesi', () => {
    const d = (data: string, livello: number) => ({ id: data, data, zona: 'cervicale' as const, livello, nota: '' });
    const o = { id: 'o', tipo: 'dolore' as const, titolo: '', traguardo: 3, zona: 'cervicale' as const, creato: '2026-12-01' };
    expect(avanzamento(o, { sessioni: [], dolori: [d('2026-12-01', 7), d('2026-12-10', 4)] }).fatto).toBe(3);
  });
});

describe('regole e salvataggio', () => {
  const stato: Stato = {
    ...STATO_INIZIALE,
    profilo: { ...STATO_INIZIALE.profilo, orePc: 8 },
    dolori: [{ id: '1', data: '2026-12-10', zona: 'cervicale', livello: 8, nota: '' }],
  };
  it('cervicale alta + PC + sedentarietà', () => {
    const c = consigli(contestoDa(stato, '2026-12-10'));
    expect(c[0].href).toBe('/routine/scheda?id=cervicale-5');
    expect(c.map((x) => x.href)).toContain('/programmi');
    expect(new Set(c.map((x) => x.href)).size).toBe(c.length);
  });
  it('il dolore vecchio non conta più', () => {
    expect(contestoDa(stato, '2027-02-01').dolore).toEqual({});
  });
  it('rifiuta file estranei e accetta i propri', () => {
    expect(() => leggiStato('{"a":1}')).toThrow();
    expect(leggiStato(JSON.stringify(stato)).dolori).toHaveLength(1);
  });
});

describe('promemoria nell’APK', () => {
  it('orari dentro la fascia', () => {
    expect(orariPromemoria('09:00', '12:00', 90)).toEqual([{ hour: 10, minute: 30 }, { hour: 12, minute: 0 }]);
    expect(orariPromemoria('18:00', '09:00', 60)).toEqual([]);
  });
});
