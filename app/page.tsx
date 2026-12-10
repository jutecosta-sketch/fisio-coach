'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Bell, BookOpen, Dumbbell, Flame, Monitor, Route, Settings, Target } from 'lucide-react';
import { Pagina, Sezione, Voce } from '@/components/base';
import { Button } from '@/components/ui/button';
import { useArchivio } from '@/lib/archivio';
import { doloreMedio, minutiRoutine, oggi, serie, sposta, tutteLeRoutine } from '@/lib/logica';
import { consigli, contestoDa, percorsiConsigliati } from '@/lib/regole';

function Numero({ nome, valore }: { nome: string; valore: React.ReactNode }) {
  return (
    <Sezione className="gap-1">
      <span className="text-sm text-muted-foreground">{nome}</span>
      <span className="text-3xl font-bold tabular-nums">{valore}</span>
    </Sezione>
  );
}

const MENU = [
  ['/percorsi/', 'Percorsi per area', Route], ['/esercizi/', 'Esercizi', Dumbbell], ['/programmi/', 'Programmi posturali', Monitor],
  ['/obiettivi/', 'Obiettivi', Target], ['/promemoria/', 'Promemoria', Bell], ['/questionario/', 'Valutazione', BookOpen],
  ['/impostazioni/', 'Impostazioni e backup', Settings],
] as const;

export default function Home() {
  const { stato } = useArchivio();
  const router = useRouter();
  // al primo avvio si parte dalla valutazione (una volta per apertura, si può saltare)
  useEffect(() => {
    if (stato.valutazione || sessionStorage.getItem('valutazione-proposta')) return;
    sessionStorage.setItem('valutazione-proposta', 'si');
    router.replace('/questionario/');
  }, [stato.valutazione, router]);
  const settimana = doloreMedio(stato, 7);
  const mese = doloreMedio(stato, 30);
  const precedente = doloreMedio(stato, 7, sposta(oggi(), -7));
  const delta = settimana != null && precedente != null ? Math.round((precedente - settimana) * 10) / 10 : null;
  const contesto = contestoDa(stato);
  const suggeriti = consigli(contesto);
  const primaRoutine = suggeriti.find((s) => s.href.startsWith('/routine/'));
  const routine = tutteLeRoutine(stato).find((r) => primaRoutine?.href.endsWith(`=${r.id}`));
  const ultima = stato.sessioni.at(-1);
  const fmt = (v: number | null) => (v == null ? '–' : v.toLocaleString('it-IT'));

  return (
    <Pagina titolo={stato.profilo.nome ? `Ciao ${stato.profilo.nome}` : 'Ciao'}
      sotto={new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })}>
      {!stato.valutazione && (
        <Sezione titolo="Inizia da qui">
          <p className="text-muted-foreground">Due minuti di domande per darti consigli adatti a te.</p>
          <Button asChild><Link href="/questionario/">Fai la valutazione iniziale</Link></Button>
        </Sezione>
      )}
      {routine && (
        <Sezione className="border-0 bg-gradient-to-br from-emerald-700 to-sky-700 text-white">
          <span className="text-sm opacity-90">Routine suggerita oggi</span>
          <h2 className="text-2xl font-bold">{routine.nome}</h2>
          <p className="opacity-90">{primaRoutine!.motivo} · {minutiRoutine(routine)} min</p>
          <Button asChild className="bg-white text-emerald-900 hover:bg-white/90">
            <Link href={`/routine/avvia/?id=${routine.id}`}>Inizia ora</Link>
          </Button>
        </Sezione>
      )}
      <div className="grid grid-cols-2 gap-3">
        <Numero nome="Dolore, 7 giorni" valore={fmt(settimana)} />
        <Numero nome="Dolore, 30 giorni" valore={fmt(mese)} />
        <Numero nome="Giorni di fila" valore={<span className="flex items-center gap-2"><Flame className="size-7 text-orange-500" />{serie(stato.sessioni)}</span>} />
        <Numero nome="Esercizi fatti" valore={stato.sessioni.reduce((n, s) => n + s.esercizi.length, 0)} />
      </div>
      <Sezione titolo="Andamento">
        <p className="text-muted-foreground">
          {delta == null ? 'Servono due settimane di registrazioni per confrontare.'
            : delta > 0 ? `Il dolore è sceso di ${fmt(delta)} punti rispetto alla settimana scorsa.`
            : delta < 0 ? `Il dolore è salito di ${fmt(-delta)} punti: rallenta e privilegia le routine delicate.`
            : 'Stabile rispetto alla settimana scorsa.'}
        </p>
        <p className="text-sm">
          <span className="font-medium">Ultima attività: </span>
          {ultima ? `${ultima.nome}, ${new Date(`${ultima.data}T${ultima.ora}`).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })} alle ${ultima.ora}` : 'ancora nessuna'}
        </p>
      </Sezione>
      <Sezione titolo="Consigli per te">
        {suggeriti.map((s) => <Voce key={s.href} href={s.href} titolo={s.testo} sotto={s.motivo} />)}
        {percorsiConsigliati(contesto).map((p) => <Voce key={p.id} href={`/percorsi/scheda/?id=${p.id}`} titolo={`Percorso: ${p.nome}`} sotto={p.intro} />)}
      </Sezione>
      <div className="grid gap-2">
        {MENU.map(([href, nome, Icona]) => <Voce key={href} href={href} titolo={nome} icona={<Icona className="size-6 text-primary" />} />)}
      </div>
      <p className="text-xs text-muted-foreground">I contenuti sono informativi e non sostituiscono il parere di un medico o fisioterapista.</p>
    </Pagina>
  );
}
