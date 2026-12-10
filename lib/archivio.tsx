'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import videoPredefiniti from '@/data/video.json';
import type { Esercizio, Stato } from './tipi';

const CHIAVE = 'fisio-coach';

export const STATO_INIZIALE: Stato = {
  versione: 1,
  profilo: { nome: '', sesso: '', attivita: 'bassa', sedentario: true, stress: 5, infortuni: '', interventi: '', patologie: '', note: '' },
  valutazione: null,
  dolori: [],
  sessioni: [],
  obiettivi: [],
  routine: [],
  promemoria: [
    { id: 'acqua', testo: 'Bevi un bicchiere d’acqua', ogni: 90, attivo: false },
    { id: 'pausa', testo: 'Fai una pausa', ogni: 60, attivo: false },
    { id: 'collo', testo: 'Stretching del collo', ogni: 120, attivo: false },
    { id: 'schiena', testo: 'Stretching della schiena', ogni: 180, attivo: false },
    { id: 'alzati', testo: 'Alzati dalla scrivania', ogni: 45, attivo: false },
  ],
  dalle: '09:00',
  alle: '19:00',
  video: {},
  checklist: {},
  tema: 'sistema',
};

/** Legge un salvataggio o un backup; lancia un errore se non è di questa app. */
export function leggiStato(testo: string): Stato {
  const dati = JSON.parse(testo);
  const liste = ['dolori', 'sessioni', 'obiettivi', 'routine'] as const;
  if (dati?.versione !== 1 || typeof dati.profilo !== 'object' || liste.some((k) => !Array.isArray(dati[k]))) {
    throw new Error('File non riconosciuto');
  }
  return { ...STATO_INIZIALE, ...dati, profilo: { ...STATO_INIZIALE.profilo, ...dati.profilo } };
}

export const linkVideo = (stato: Stato, e: Esercizio) =>
  stato.video[e.id] ||
  (videoPredefiniti as Record<string, string>)[e.id] ||
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${e.nome} esercizio fisioterapia`)}`;

type Archivio = { stato: Stato; aggiorna: (f: (s: Stato) => Partial<Stato>) => void; errore: string };
const Contesto = createContext<Archivio | null>(null);

export function FornitoreArchivio({ children }: { children: React.ReactNode }) {
  const [stato, setStato] = useState<Stato | null>(null);
  const [errore, setErrore] = useState('');

  useEffect(() => {
    const salvato = localStorage.getItem(CHIAVE);
    let iniziale = STATO_INIZIALE;
    if (salvato) {
      try {
        iniziale = leggiStato(salvato);
      } catch {
        // si tiene una copia invece di sovrascrivere dati illeggibili
        localStorage.setItem(`${CHIAVE}-rovinato`, salvato);
        setErrore('I dati salvati non erano leggibili: ne è stata tenuta una copia.');
      }
    }
    setStato(iniziale);
  }, []);

  const aggiorna = useCallback((f: (s: Stato) => Partial<Stato>) => {
    setStato((s) => (s ? { ...s, ...f(s) } : s));
  }, []);

  useEffect(() => {
    if (!stato) return;
    try {
      localStorage.setItem(CHIAVE, JSON.stringify(stato));
    } catch {
      setErrore('Spazio esaurito: non riesco a salvare. Esporta un backup.');
    }
    const scuro = stato.tema === 'scuro' || (stato.tema === 'sistema' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', scuro);
  }, [stato]);

  if (!stato) return <p className="p-8 text-center text-muted-foreground">Caricamento…</p>;
  return <Contesto value={{ stato, aggiorna, errore }}>{children}</Contesto>;
}

export function useArchivio() {
  const c = useContext(Contesto);
  if (!c) throw new Error('Manca FornitoreArchivio');
  return c;
}
