'use client';

import Link from 'next/link';
import { Livello, Pagina, Scelte, Sezione } from '@/components/base';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { useArchivio } from '@/lib/archivio';
import { bmi, serie } from '@/lib/logica';
import type { Profilo } from '@/lib/tipi';

const NUMERI = [['eta', 'Età', 120], ['altezza', 'Altezza (cm)', 250], ['peso', 'Peso (kg)', 300], ['orePc', 'Ore al computer', 18], ['oreSonno', 'Ore di sonno', 14]] as const;
const TESTI = [['infortuni', 'Precedenti infortuni'], ['interventi', 'Interventi chirurgici'], ['patologie', 'Patologie note'], ['note', 'Note personali']] as const;

export default function PaginaProfilo() {
  const { stato, aggiorna } = useArchivio();
  const p = stato.profilo;
  const cambia = (x: Partial<Profilo>) => aggiorna((s) => ({ profilo: { ...s.profilo, ...x } }));
  const indice = bmi(p);
  return (
    <Pagina titolo="Profilo">
      <Sezione titolo="Riepilogo">
        <dl className="grid grid-cols-3 gap-3 text-center">
          <div><dt className="text-sm text-muted-foreground">BMI</dt><dd className="text-2xl font-bold">{indice?.valore.toLocaleString('it-IT') ?? '–'}</dd><dd className="text-xs">{indice?.classe}</dd></div>
          <div><dt className="text-sm text-muted-foreground">Sessioni</dt><dd className="text-2xl font-bold">{stato.sessioni.length}</dd></div>
          <div><dt className="text-sm text-muted-foreground">Giorni di fila</dt><dd className="text-2xl font-bold">{serie(stato.sessioni)}</dd></div>
        </dl>
        <Button asChild variant="outline"><Link href="/impostazioni/">Impostazioni e backup</Link></Button>
      </Sezione>
      <Sezione titolo="Dati personali">
        <label className="text-sm font-medium">Nome<Input value={p.nome} onChange={(e) => cambia({ nome: e.target.value })} /></label>
        <span className="text-sm font-medium">Sesso</span>
        <Scelte<Profilo['sesso']> valori={['donna', 'uomo', 'altro']} scelto={p.sesso} onScelta={(sesso) => cambia({ sesso })} />
        <div className="grid grid-cols-2 gap-3">
          {NUMERI.map(([k, nome, max]) => (
            <label key={k} className="text-sm font-medium">{nome}
              <Input type="number" inputMode="decimal" min={0} max={max} value={p[k] ?? ''}
                onChange={(e) => cambia({ [k]: e.target.value === '' ? undefined : Math.min(max, Math.max(0, Number(e.target.value))) })} />
            </label>
          ))}
        </div>
      </Sezione>
      <Sezione titolo="Stile di vita">
        <span className="text-sm font-medium">Attività fisica</span>
        <Scelte valori={['bassa', 'media', 'alta'] as const} scelto={p.attivita} onScelta={(attivita) => cambia({ attivita })} />
        <label className="flex min-h-11 items-center justify-between">Lavoro sedentario<Switch checked={p.sedentario} onCheckedChange={(sedentario) => cambia({ sedentario })} /></label>
        <Livello nome="Livello di stress" valore={p.stress} onChange={(stress) => cambia({ stress })} />
      </Sezione>
      <Sezione titolo="Salute">
        {TESTI.map(([k, nome]) => <label key={k} className="text-sm font-medium">{nome}<Textarea value={p[k]} onChange={(e) => cambia({ [k]: e.target.value })} /></label>)}
      </Sezione>
    </Pagina>
  );
}
