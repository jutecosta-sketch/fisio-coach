'use client';

import { useState } from 'react';
import { Pagina, Scelte, Sezione } from '@/components/base';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useArchivio } from '@/lib/archivio';
import { avanzamento, oggi } from '@/lib/logica';
import { nuovoId } from '@/lib/utils';
import type { Obiettivo } from '@/lib/tipi';

type Modello = Pick<Obiettivo, 'tipo' | 'titolo' | 'traguardo' | 'zona'>;
const MODELLI: Modello[] = [
  { tipo: 'streak', titolo: '7 giorni consecutivi', traguardo: 7 },
  { tipo: 'allenamenti', titolo: 'Completa 20 allenamenti', traguardo: 20 },
  { tipo: 'dolore', titolo: 'Riduci il dolore cervicale di 3 punti', traguardo: 3, zona: 'cervicale' },
  { tipo: 'dolore', titolo: 'Riduci il mal di schiena di 3 punti', traguardo: 3, zona: 'lombare' },
  { tipo: 'postura', titolo: 'Migliora la postura: 21 giorni di esercizi', traguardo: 21 },
];

export default function Obiettivi() {
  const { stato, aggiorna } = useArchivio();
  const [aggiungi, setAggiungi] = useState(false);
  const liberi = MODELLI.filter((m) => !stato.obiettivi.some((o) => o.titolo === m.titolo));
  return (
    <Pagina titolo="Obiettivi">
      {stato.obiettivi.length === 0 && <p className="text-muted-foreground">Scegline uno per iniziare.</p>}
      {stato.obiettivi.map((o) => {
        const a = avanzamento(o, stato);
        const fatto = Math.min(a.fatto, a.traguardo);
        return (
          <Sezione key={o.id} titolo={o.titolo}>
            <Progress value={(fatto / a.traguardo) * 100} aria-label={o.titolo} />
            <div className="flex items-center justify-between">
              <span>{fatto >= a.traguardo ? 'Raggiunto 🎉' : `${fatto.toLocaleString('it-IT')} di ${a.traguardo}`}</span>
              <Button variant="ghost" size="sm" onClick={() => confirm('Eliminare questo obiettivo?') && aggiorna((s) => ({ obiettivi: s.obiettivi.filter((x) => x.id !== o.id) }))}>Elimina</Button>
            </div>
          </Sezione>
        );
      })}
      <Button className="w-full" variant="outline" onClick={() => setAggiungi(!aggiungi)} disabled={!liberi.length}>Aggiungi obiettivo</Button>
      {aggiungi && (
        <Scelte valori={liberi.map((m) => m.titolo)} scelto="" onScelta={(t) => {
          aggiorna((s) => ({ obiettivi: [...s.obiettivi, { ...MODELLI.find((m) => m.titolo === t)!, id: nuovoId(), creato: oggi() }] }));
          setAggiungi(false);
        }} />
      )}
    </Pagina>
  );
}
