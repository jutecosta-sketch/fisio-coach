'use client';

import { Dettaglio, NonTrovato, Pagina, Sezione } from '@/components/base';
import { Badge } from '@/components/ui/badge';
import { Video } from '@/components/Video';
import { esercizioDa } from '@/data/esercizi';
import { zonaDa } from '@/data/zone';

const Elenco = ({ titolo, voci }: { titolo: string; voci: string[] }) => (
  <Sezione titolo={titolo}><ul className="list-disc space-y-1 pl-5">{voci.map((v) => <li key={v}>{v}</li>)}</ul></Sezione>
);

export default function Scheda() {
  return (
    <Dettaglio>
      {(id) => {
        const e = esercizioDa(id);
        if (!e) return <NonTrovato />;
        return (
          <Pagina titolo={e.nome} sotto={e.descrizione}>
            <Video key={e.id} esercizio={e} />
            <div className="flex flex-wrap gap-2">
              {[e.categoria === 'mobilita' ? 'mobilità' : e.categoria, e.tipologia, `livello ${e.livello}/3`, `circa ${e.durata} s`, e.ripetizioni, ...e.zone.map((z) => zonaDa(z).nome)].map((x) => (
                <Badge key={x} variant="secondary" className="text-sm">{x}</Badge>
              ))}
            </div>
            <Sezione titolo="Come si fa"><ol className="list-decimal space-y-2 pl-5">{e.passi.map((p) => <li key={p}>{p}</li>)}</ol></Sezione>
            <Elenco titolo="Benefici" voci={e.benefici} />
            <Elenco titolo="Errori comuni" voci={e.errori} />
            <Elenco titolo="Controindicazioni" voci={e.controindicazioni} />
            <p className="text-xs text-muted-foreground">Esercizio {e.id}. Fermati se il dolore aumenta.</p>
          </Pagina>
        );
      }}
    </Dettaglio>
  );
}
