'use client';

import Link from 'next/link';
import { Pagina, Voce } from '@/components/base';
import { Button } from '@/components/ui/button';
import { useArchivio } from '@/lib/archivio';
import { minutiRoutine, tutteLeRoutine } from '@/lib/logica';

export default function Routine() {
  const { stato } = useArchivio();
  return (
    <Pagina titolo="Routine">
      <Button asChild variant="outline" className="w-full"><Link href="/routine/nuova/">Crea la tua routine</Link></Button>
      <div className="grid gap-2">
        {tutteLeRoutine(stato).map((r) => (
          <Voce key={r.id} href={`/routine/scheda/?id=${r.id}`} titolo={r.nome}
            sotto={`${minutiRoutine(r)} min · ${r.esercizi.length} esercizi · difficoltà ${r.difficolta}/3${r.personale ? ' · tua' : ''}`} />
        ))}
      </div>
    </Pagina>
  );
}
