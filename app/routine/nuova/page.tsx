'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { Pagina, Sezione } from '@/components/base';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ESERCIZI, esercizioDa } from '@/data/esercizi';
import { useArchivio } from '@/lib/archivio';
import { nuovoId } from '@/lib/utils';

export default function Nuova() {
  const { aggiorna } = useArchivio();
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [scelti, setScelti] = useState<string[]>([]);
  const salva = () => {
    const id = `mia-${nuovoId()}`;
    aggiorna((s) => ({ routine: [...s.routine, { id, nome: nome.trim(), descrizione: 'La mia routine', difficolta: 1, esercizi: scelti, personale: true }] }));
    router.push(`/routine/scheda/?id=${id}`);
  };
  return (
    <Pagina titolo="Nuova routine">
      <Input aria-label="Nome della routine" placeholder="Nome della routine" value={nome} onChange={(e) => setNome(e.target.value)} />
      <Sezione titolo={`Ordine (${scelti.length})`}>
        {scelti.length === 0 && <p className="text-muted-foreground">Aggiungi gli esercizi qui sotto.</p>}
        {scelti.map((id, i) => (
          <div key={id} className="flex items-center gap-2">
            <span className="flex-1">{i + 1}. {esercizioDa(id)!.nome}</span>
            <Button variant="ghost" size="icon" aria-label="Sposta su" disabled={i === 0}
              onClick={() => setScelti((s) => s.map((x, j) => (j === i - 1 ? s[i] : j === i ? s[i - 1] : x)))}><ArrowUp /></Button>
            <Button variant="ghost" size="icon" aria-label="Togli" onClick={() => setScelti((s) => s.filter((x) => x !== id))}><X /></Button>
          </div>
        ))}
        <Button disabled={!nome.trim() || !scelti.length} onClick={salva}>Salva routine</Button>
      </Sezione>
      <Sezione titolo="Aggiungi">
        {ESERCIZI.filter((e) => !scelti.includes(e.id)).map((e) => (
          <Button key={e.id} variant="outline" className="h-auto min-h-11 justify-start whitespace-normal text-left" onClick={() => setScelti((s) => [...s, e.id])}>+ {e.nome}</Button>
        ))}
      </Sezione>
    </Pagina>
  );
}
