'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Avviso, Livello, Pagina, Scelte, Sezione } from '@/components/base';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ZONE, zonaDa } from '@/data/zone';
import { useArchivio } from '@/lib/archivio';
import { oggi, riepilogo } from '@/lib/logica';
import { nuovoId } from '@/lib/utils';
import type { Valutazione } from '@/lib/tipi';

const DURATE: string[] = ['meno di 2 settimane', 'da 2 a 6 settimane', 'da 6 settimane a 3 mesi', 'più di 3 mesi'];
const FREQUENZE: string[] = ['ogni tanto', 'qualche volta a settimana', 'ogni giorno', 'sempre'];

export default function Questionario() {
  const { stato, aggiorna } = useArchivio();
  const [v, setV] = useState<Valutazione>(stato.valutazione ?? {
    data: oggi(), zone: [], intensita: 5, durata: DURATE[0], frequenza: FREQUENZE[1],
    peggiora: '', migliora: '', oreSeduto: 6, attivitaSettimanale: 1, sonno: 6, stress: 5,
  });
  const [fatto, setFatto] = useState(false);
  const cambia = (p: Partial<Valutazione>) => setV((x) => ({ ...x, ...p }));
  const numero = (nome: string, chiave: 'oreSeduto' | 'attivitaSettimanale', max: number) => (
    <label className="block space-y-1 text-sm font-medium">
      {nome}
      <Input type="number" inputMode="numeric" min={0} max={max} value={v[chiave]}
        onChange={(e) => cambia({ [chiave]: Math.min(max, Math.max(0, Number(e.target.value))) })} />
    </label>
  );

  const salva = () => {
    const nuova = { ...v, data: oggi() };
    aggiorna((s) => ({
      valutazione: nuova,
      profilo: { ...s.profilo, stress: v.stress, orePc: s.profilo.orePc ?? v.oreSeduto },
      dolori: [
        ...s.dolori.filter((d) => !(d.data === oggi() && v.zone.includes(d.zona))),
        ...v.zone.map((zona) => ({ id: nuovoId(), data: oggi(), zona, livello: v.intensita, nota: '' })),
      ],
    }));
    setFatto(true);
    scrollTo(0, 0);
  };

  if (fatto) {
    const note = riepilogo(v);
    return (
      <Pagina titolo="La tua scheda">
        <Sezione>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            {[
              ['Zone', v.zone.map((z) => zonaDa(z).nome).join(', ') || 'nessuna'], ['Intensità', `${v.intensita}/10`],
              ['Durata', v.durata], ['Frequenza', v.frequenza], ['Peggiora con', v.peggiora || '–'], ['Migliora con', v.migliora || '–'],
              ['Ore seduto', v.oreSeduto], ['Attività a settimana', v.attivitaSettimanale], ['Sonno', `${v.sonno}/10`], ['Stress', `${v.stress}/10`],
            ].map(([k, x]) => (
              <div key={k}><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{x}</dd></div>
            ))}
          </dl>
        </Sezione>
        {note.length > 0 && <Sezione titolo="Cosa tenere a mente"><ul className="list-disc space-y-1 pl-5">{note.map((n) => <li key={n}>{n}</li>)}</ul></Sezione>}
        <Button asChild size="lg" className="w-full"><Link href="/">Vai ai consigli</Link></Button>
      </Pagina>
    );
  }

  return (
    <Pagina titolo="Valutazione" sotto="Serve a scegliere cosa proporti. Resta sul tuo dispositivo.">
      <Avviso />
      <Sezione titolo="Dove senti dolore?">
        <Scelte valori={ZONE.map((z) => z.id)} scelto={v.zone} etichetta={(z) => zonaDa(z).nome}
          onScelta={(z) => cambia({ zone: v.zone.includes(z) ? v.zone.filter((x) => x !== z) : [...v.zone, z] })} />
      </Sezione>
      <Sezione><Livello nome="Intensità del dolore" valore={v.intensita} onChange={(intensita) => cambia({ intensita })} /></Sezione>
      <Sezione titolo="Da quanto tempo?"><Scelte valori={DURATE} scelto={v.durata} onScelta={(durata) => cambia({ durata })} /></Sezione>
      <Sezione titolo="Con che frequenza?"><Scelte valori={FREQUENZE} scelto={v.frequenza} onScelta={(frequenza) => cambia({ frequenza })} /></Sezione>
      <Sezione titolo="Cosa cambia il dolore">
        <Textarea aria-label="Attività che peggiorano il dolore" placeholder="Cosa lo peggiora?" value={v.peggiora} onChange={(e) => cambia({ peggiora: e.target.value })} />
        <Textarea aria-label="Attività che migliorano il dolore" placeholder="Cosa lo migliora?" value={v.migliora} onChange={(e) => cambia({ migliora: e.target.value })} />
      </Sezione>
      <Sezione titolo="Abitudini">
        {numero('Ore seduto al giorno', 'oreSeduto', 18)}
        {numero('Volte di attività fisica a settimana', 'attivitaSettimanale', 14)}
        <Livello nome="Qualità del sonno" valore={v.sonno} onChange={(sonno) => cambia({ sonno })} />
        <Livello nome="Stress percepito" valore={v.stress} onChange={(stress) => cambia({ stress })} />
      </Sezione>
      <Button size="lg" className="w-full" onClick={salva}>Crea la mia scheda</Button>
      <Button asChild variant="ghost" className="w-full"><Link href="/">Salta per ora</Link></Button>
    </Pagina>
  );
}
