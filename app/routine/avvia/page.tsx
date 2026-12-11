'use client';

import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Dettaglio, Livello, NonTrovato, Pagina, Sezione } from '@/components/base';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { esercizioDa } from '@/data/esercizi';
import { linkVideo, useArchivio } from '@/lib/archivio';
import { useSchermoAcceso, vibra } from '@/lib/dispositivo';
import { oggi, tutteLeRoutine } from '@/lib/logica';
import { nuovoId } from '@/lib/utils';
import type { Routine } from '@/lib/tipi';

function Esecuzione({ routine }: { routine: Routine }) {
  const { stato, aggiorna } = useArchivio();
  const [fase, setFase] = useState<'prima' | 'esercizi' | 'dopo' | 'fine'>('prima');
  const [prima, setPrima] = useState(5);
  const [dopo, setDopo] = useState(5);
  const [note, setNote] = useState('');
  const [indice, setIndice] = useState(0);
  const [fatti, setFatti] = useState<string[]>([]);
  const [inizio, setInizio] = useState(0);
  const [secondi, setSecondi] = useState(0); // durata totale
  const [scadenza, setScadenza] = useState(0); // 0 = timer fermo
  const [resta, setResta] = useState(0);
  const esercizio = esercizioDa(routine.esercizi[indice])!;
  useSchermoAcceso(fase === 'esercizi');

  useEffect(() => {
    if (!scadenza) return;
    const t = setInterval(() => {
      const r = Math.max(0, Math.ceil((scadenza - Date.now()) / 1000));
      setResta(r);
      if (r === 0) { setScadenza(0); vibra([200, 100, 200]); }
    }, 250);
    return () => clearInterval(t);
  }, [scadenza]);

  const mostra = (i: number) => { setIndice(i); setScadenza(0); setResta(esercizioDa(routine.esercizi[i])!.durata); };
  const avanti = (fatto: boolean) => {
    const nuovi = fatto ? [...fatti, esercizio.id] : fatti;
    setFatti(nuovi);
    vibra();
    if (indice + 1 < routine.esercizi.length) return mostra(indice + 1);
    setScadenza(0);
    setSecondi(Math.round((Date.now() - inizio) / 1000));
    setDopo(prima);
    setFase('dopo');
  };

  const salva = () => {
    aggiorna((s) => ({
      sessioni: [...s.sessioni, {
        id: nuovoId(), data: oggi(), ora: new Date().toTimeString().slice(0, 5), routineId: routine.id, nome: routine.nome,
        esercizi: fatti, completata: fatti.length === routine.esercizi.length, dolorePrima: prima, doloreDopo: dopo, durata: secondi, note,
      }],
    }));
    setFase('fine');
  };

  if (fase === 'prima') {
    return (
      <Pagina titolo={routine.nome}>
        <Sezione>
          <Livello nome="Dolore prima di iniziare" min={0} valore={prima} onChange={setPrima} />
          <p className="text-sm text-muted-foreground">Muoviti senza forzare. Fermati se compaiono dolore acuto, formicolio o vertigini.</p>
          <Button size="lg" onClick={() => { setInizio(Date.now()); mostra(0); setFase('esercizi'); }}>Inizia</Button>
        </Sezione>
      </Pagina>
    );
  }
  if (fase === 'esercizi') {
    return (
      <Pagina titolo={esercizio.nome} sotto={`Esercizio ${indice + 1} di ${routine.esercizi.length}`}>
        <Progress value={(indice / routine.esercizi.length) * 100} aria-label="Avanzamento" />
        <Sezione className="items-center text-center">
          <span role="timer" className="text-7xl font-bold tabular-nums">{Math.floor(resta / 60)}:{String(resta % 60).padStart(2, '0')}</span>
          <span className="text-muted-foreground">{esercizio.ripetizioni}</span>
          <Button size="lg" className="w-full" onClick={() => {
            if (scadenza) return setScadenza(0);
            const r = resta || esercizio.durata;
            setResta(r);
            setScadenza(Date.now() + r * 1000);
          }}>{scadenza ? 'Pausa' : resta === esercizio.durata ? 'Avvia il timer' : resta ? 'Riprendi' : 'Ripeti il timer'}</Button>
        </Sezione>
        <Button asChild variant="outline" className="w-full">
          <a href={linkVideo(stato, esercizio)} target="_blank" rel="noreferrer"><ExternalLink /> Guarda il video su YouTube</a>
        </Button>
        <Sezione><ol className="list-decimal space-y-2 pl-5">{esercizio.passi.map((p) => <li key={p}>{p}</li>)}</ol></Sezione>
        <div className="grid grid-cols-2 gap-3">
          <Button size="lg" variant="outline" onClick={() => avanti(false)}>Salta</Button>
          <Button size="lg" onClick={() => avanti(true)}>Fatto</Button>
        </div>
      </Pagina>
    );
  }
  if (fase === 'dopo') {
    return (
      <Pagina titolo="Com’è andata?">
        <Sezione>
          <Livello nome="Dolore adesso" min={0} valore={dopo} onChange={setDopo} />
          <Textarea aria-label="Note sulla sessione" placeholder="Note (facoltative)" value={note} onChange={(e) => setNote(e.target.value)} />
          <Button size="lg" onClick={salva}>Salva la sessione</Button>
        </Sezione>
      </Pagina>
    );
  }
  return (
    <Pagina titolo="Ben fatto!" sotto={`${fatti.length} esercizi su ${routine.esercizi.length}.`}>
      {dopo > prima && <p className="rounded-xl border border-destructive p-3">Il dolore è aumentato: la prossima volta scegli qualcosa di più delicato. Se succede ancora, senti un professionista.</p>}
      <Button asChild size="lg" className="w-full"><Link href="/">Torna alla home</Link></Button>
    </Pagina>
  );
}

export default function Avvia() {
  const { stato } = useArchivio();
  return (
    <Dettaglio>
      {(id) => {
        const r = tutteLeRoutine(stato).find((x) => x.id === id);
        return r ? <Esecuzione key={r.id} routine={r} /> : <NonTrovato />;
      }}
    </Dettaglio>
  );
}
