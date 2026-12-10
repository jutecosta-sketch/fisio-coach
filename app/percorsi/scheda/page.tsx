'use client';

import { Dettaglio, NonTrovato, Pagina, Sezione, Voce } from '@/components/base';
import { esercizioDa } from '@/data/esercizi';
import { PERCORSI } from '@/data/percorsi';
import { ROUTINE } from '@/data/routine';
import { zonaDa } from '@/data/zone';

export default function Scheda() {
  return (
    <Dettaglio>
      {(id) => {
        const p = PERCORSI.find((x) => x.id === id);
        if (!p) return <NonTrovato />;
        return (
          <Pagina titolo={p.nome} sotto={p.intro}>
            <p className="rounded-xl border p-3 text-sm">Passa alla fase successiva solo se il dolore non aumenta. Se peggiora o non migliora in 4-6 settimane, fatti visitare.</p>
            {p.fasi.map((f) => (
              <Sezione key={f.nome} titolo={f.nome}>
                <p className="text-sm text-muted-foreground">{f.obiettivo}</p>
                {f.esercizi.map((e) => <Voce key={e} href={`/esercizi/scheda/?id=${e}`} titolo={esercizioDa(e)!.nome} sotto={esercizioDa(e)!.ripetizioni} />)}
              </Sezione>
            ))}
            <Sezione titolo="Routine collegate">
              {ROUTINE.filter((r) => p.routine.includes(r.id)).map((r) => <Voce key={r.id} href={`/routine/scheda/?id=${r.id}`} titolo={r.nome} />)}
            </Sezione>
            <Sezione titolo="Da evitare">
              <ul className="list-disc pl-5 text-sm">{[...new Set(p.zone.flatMap((z) => zonaDa(z).evita))].map((x) => <li key={x}>{x}</li>)}</ul>
            </Sezione>
          </Pagina>
        );
      }}
    </Dettaglio>
  );
}
