'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Pagina, Scelte, Sezione } from '@/components/base';
import { Button } from '@/components/ui/button';
import { esercizioDa } from '@/data/esercizi';
import { zonaDa } from '@/data/zone';
import { useArchivio } from '@/lib/archivio';
import { dolorePerGiorno, oggi, sposta, statistiche } from '@/lib/logica';
import type { ZonaId } from '@/lib/tipi';

const Grafico = dynamic(() => import('@/components/Grafici').then((m) => m.Grafico), { ssr: false });
const PERIODI = ['30', '90', '365'] as const;
const gg = (d: string) => d.slice(5).split('-').reverse().join('/');

export default function Progressi() {
  const { stato, aggiorna } = useArchivio();
  const [periodo, setPeriodo] = useState<(typeof PERIODI)[number]>('30');
  const s = statistiche(stato);
  const dolore = dolorePerGiorno(stato).filter((p) => p.data > sposta(oggi(), -Number(periodo)));
  const meta = Math.floor(dolore.length / 2);
  const media = (v: typeof dolore) => v.reduce((t, p) => t + p.dolore, 0) / v.length;
  const miglioramento = meta ? Math.round((media(dolore.slice(0, meta)) - media(dolore.slice(meta))) * 10) / 10 : null;

  return (
    <Pagina titolo="Progressi">
      <Scelte valori={PERIODI} scelto={periodo} onScelta={setPeriodo} etichetta={(p) => (p === '365' ? '1 anno' : `${p} giorni`)} />
      <Grafico titolo="Dolore nel tempo (0-10)" tipo="linea" max={10} x="giorno" serie={[{ chiave: 'dolore', nome: 'Dolore' }]}
        dati={dolore.map((p) => ({ giorno: gg(p.data), dolore: p.dolore }))} />
      {miglioramento != null && (
        <p className="rounded-xl border bg-card p-3 text-sm">
          {miglioramento > 0 ? `Miglioramento: ${miglioramento.toLocaleString('it-IT')} punti in meno nella seconda parte del periodo.`
            : miglioramento < 0 ? `Il dolore è salito di ${(-miglioramento).toLocaleString('it-IT')} punti nella seconda parte del periodo.`
            : 'Dolore stabile nel periodo.'}
        </p>
      )}
      <Grafico titolo="Dolore prima e dopo le sessioni" tipo="linea" max={10} x="giorno" dati={s.primaDopo}
        serie={[{ chiave: 'prima', nome: 'Prima' }, { chiave: 'dopo', nome: 'Dopo' }]} />
      <Grafico titolo="Sessioni per settimana" tipo="barre" x="settimana" serie={[{ chiave: 'sessioni', nome: 'Sessioni' }]} dati={stato.sessioni.length ? s.settimane : []} />
      <Grafico titolo="Aderenza: % di routine completate" tipo="barre" max={100} x="settimana" serie={[{ chiave: 'aderenza', nome: 'Completate %' }]} dati={stato.sessioni.length ? s.settimane : []} />
      <Grafico titolo="Aree più problematiche" tipo="barre" orizzontale x="zona" serie={[{ chiave: 'volte', nome: 'Volte (da 4 in su)' }]}
        dati={s.aree.map(([z, volte]) => ({ zona: zonaDa(z as ZonaId).nome, volte }))} />
      <Grafico titolo="Esercizi più usati" tipo="barre" orizzontale x="nome" serie={[{ chiave: 'volte', nome: 'Volte' }]}
        dati={s.esercizi.map(([id, volte]) => ({ nome: esercizioDa(id)?.nome ?? id, volte }))} />
      <Sezione titolo="Diario delle sessioni">
        {stato.sessioni.length === 0 && <p className="text-muted-foreground">Completa una routine per vederla qui.</p>}
        {[...stato.sessioni].reverse().slice(0, 30).map((x) => (
          <details key={x.id} className="border-b pb-2">
            <summary className="min-h-11 cursor-pointer py-1">
              <strong>{x.nome}</strong>
              <span className="block text-sm text-muted-foreground">{gg(x.data)} alle {x.ora} · {Math.round(x.durata / 60)} min · dolore {x.dolorePrima} → {x.doloreDopo}</span>
            </summary>
            <p className="text-sm">{x.esercizi.map((e) => esercizioDa(e)?.nome ?? e).join(', ') || 'Nessun esercizio'}</p>
            {x.note && <p className="text-sm italic">{x.note}</p>}
            <Button variant="ghost" size="sm" onClick={() => confirm('Eliminare questa sessione?') && aggiorna((st) => ({ sessioni: st.sessioni.filter((y) => y.id !== x.id) }))}>Elimina</Button>
          </details>
        ))}
      </Sezione>
    </Pagina>
  );
}
