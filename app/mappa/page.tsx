'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Livello, Pagina, Scelte, Sezione, Voce } from '@/components/base';
import { CorpoSvg } from '@/components/CorpoSvg';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ESERCIZI } from '@/data/esercizi';
import { ZONE, zonaDa } from '@/data/zone';
import { linkVideo, useArchivio } from '@/lib/archivio';
import { doloreAttuale, oggi, percorsiPerZona, tutteLeRoutine } from '@/lib/logica';
import { nuovoId } from '@/lib/utils';
import type { ZonaId } from '@/lib/tipi';

export default function Mappa() {
  const { stato, aggiorna } = useArchivio();
  const [lato, setLato] = useState<'fronte' | 'retro'>('fronte');
  const [scelte, setScelte] = useState<ZonaId[]>([]);
  const [valori, setValori] = useState<Partial<Record<ZonaId, { livello: number; nota: string }>>>({});
  const [salvato, setSalvato] = useState(false);
  const attuali = doloreAttuale(stato.dolori);
  const livelli = Object.fromEntries([...attuali].map(([z, d]) => [z, d.livello]));
  const valore = (z: ZonaId) => valori[z] ?? { livello: attuali.get(z)?.livello ?? 5, nota: '' };

  const tocca = (z: ZonaId) => {
    setSalvato(false);
    setScelte((s) => (s.includes(z) ? s.filter((x) => x !== z) : [...s, z]));
  };

  const salva = () => {
    aggiorna((s) => ({
      dolori: [
        ...s.dolori.filter((d) => !(d.data === oggi() && scelte.includes(d.zona))),
        ...scelte.map((zona) => ({ id: nuovoId(), data: oggi(), zona, ...valore(zona) })),
      ],
    }));
    setSalvato(true);
  };

  return (
    <Pagina titolo="Mappa del dolore" sotto="Tocca una o più zone.">
      <Sezione>
        <Scelte valori={['fronte', 'retro'] as const} scelto={lato} onScelta={setLato} etichetta={(v) => (v === 'fronte' ? 'Davanti' : 'Dietro')} />
        <CorpoSvg lato={lato} livelli={livelli} scelte={scelte} onZona={tocca} />
        <p className="text-center text-xs text-muted-foreground">Giallo 1-3 · arancione 4-6 · rosso 7-10</p>
        <details>
          <summary className="min-h-11 cursor-pointer py-2 font-medium">Scegli dall’elenco</summary>
          <Scelte valori={ZONE.map((z) => z.id)} scelto={scelte} onScelta={tocca} etichetta={(z) => zonaDa(z).nome} />
        </details>
      </Sezione>

      {scelte.map((id) => {
        const zona = zonaDa(id);
        const esercizi = ESERCIZI.filter((e) => e.zone.includes(id)).slice(0, 4);
        const percorsi = percorsiPerZona(id);
        const routine = tutteLeRoutine(stato).filter((r) => percorsi.some((p) => p.routine.includes(r.id))).slice(0, 3);
        const v = valore(id);
        const cambia = (p: Partial<typeof v>) => { setSalvato(false); setValori((x) => ({ ...x, [id]: { ...v, ...p } })); };
        return (
          <Sezione key={id} titolo={zona.nome} className="entra">
            <Livello nome={`Dolore: ${zona.nome}`} valore={v.livello} onChange={(livello) => cambia({ livello })} />
            <Textarea aria-label={`Note: ${zona.nome}`} placeholder="Note (quando, come, cosa lo scatena)" value={v.nota} onChange={(e) => cambia({ nota: e.target.value })} />
            {zona.avviso && <p className="rounded-xl border border-destructive p-3 text-sm"><strong>Attenzione: </strong>{zona.avviso}</p>}
            <p className="text-sm"><strong>Possibili problematiche: </strong>{zona.problemi.join(', ')}.</p>
            <p className="text-sm"><strong>Tempi indicativi di recupero: </strong>{zona.recupero}.</p>
            <p className="text-sm"><strong>Da evitare: </strong>{zona.evita.join(' · ')}</p>
            <h3 className="font-semibold">Esercizi consigliati</h3>
            {esercizi.map((e) => <Voce key={e.id} href={`/esercizi/scheda/?id=${e.id}`} titolo={e.nome} sotto={e.descrizione} />)}
            <h3 className="font-semibold">Routine e percorsi</h3>
            {routine.map((r) => <Voce key={r.id} href={`/routine/scheda/?id=${r.id}`} titolo={r.nome} />)}
            {percorsi.map((p) => <Voce key={p.id} href={`/percorsi/scheda/?id=${p.id}`} titolo={`Percorso: ${p.nome}`} />)}
            <h3 className="font-semibold">Video consigliati</h3>
            {esercizi.slice(0, 3).map((e) => (
              <a key={e.id} href={linkVideo(stato, e)} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 font-medium text-blu">
                <ExternalLink className="size-4" /> {e.nome}
              </a>
            ))}
          </Sezione>
        );
      })}

      {scelte.length > 0 && <Button size="lg" className="w-full" onClick={salva}>{salvato ? 'Salvato ✓' : 'Salva il dolore di oggi'}</Button>}

      {stato.dolori.length > 0 && (
        <Sezione titolo="Storico">
          <ul className="space-y-2 text-sm">
            {[...stato.dolori].reverse().slice(0, 20).map((d) => (
              <li key={d.id} className="flex items-start gap-2 border-b pb-2">
                <span className="flex-1">
                  <strong>{zonaDa(d.zona).nome}</strong> {d.livello}/10
                  <span className="block text-muted-foreground">{d.data.split('-').reverse().join('/')}{d.nota && ` · ${d.nota}`}</span>
                </span>
                <Button variant="ghost" size="sm" onClick={() => confirm('Eliminare questa registrazione?') && aggiorna((s) => ({ dolori: s.dolori.filter((x) => x.id !== d.id) }))}>Elimina</Button>
              </li>
            ))}
          </ul>
        </Sezione>
      )}
    </Pagina>
  );
}
