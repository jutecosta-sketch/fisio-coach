'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dettaglio, NonTrovato, Pagina, Sezione, Voce } from '@/components/base';
import { Button } from '@/components/ui/button';
import { esercizioDa } from '@/data/esercizi';
import { useArchivio } from '@/lib/archivio';
import { calorie, minutiRoutine, tutteLeRoutine } from '@/lib/logica';

export default function Scheda() {
  const { stato, aggiorna } = useArchivio();
  const router = useRouter();
  return (
    <Dettaglio>
      {(id) => {
        const r = tutteLeRoutine(stato).find((x) => x.id === id);
        if (!r) return <NonTrovato />;
        return (
          <Pagina titolo={r.nome} sotto={r.descrizione}>
            <Sezione>
              <p>Durata circa <strong>{minutiRoutine(r)} minuti</strong> · difficoltà <strong>{r.difficolta}/3</strong> · circa <strong>{calorie(r, stato.profilo.peso)} kcal</strong></p>
              <Button asChild size="lg"><Link href={`/routine/avvia/?id=${r.id}`}>Inizia</Link></Button>
            </Sezione>
            <div className="grid gap-2">
              {r.esercizi.map((e, i) => <Voce key={i} href={`/esercizi/scheda/?id=${e}`} titolo={`${i + 1}. ${esercizioDa(e)?.nome}`} sotto={esercizioDa(e)?.ripetizioni} />)}
            </div>
            {r.personale && (
              <Button variant="outline" className="w-full" onClick={() => {
                if (!confirm(`Eliminare la routine «${r.nome}»?`)) return;
                router.push('/routine/');
                aggiorna((s) => ({ routine: s.routine.filter((x) => x.id !== r.id) }));
              }}>Elimina routine</Button>
            )}
          </Pagina>
        );
      }}
    </Dettaglio>
  );
}
