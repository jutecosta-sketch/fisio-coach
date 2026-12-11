'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Activity, Bone, ChevronRight, Dumbbell, Footprints, Hand, PersonStanding, Shield, Wind } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import type { Figura } from '@/lib/tipi';

export function Pagina({ titolo, sotto, children }: { titolo: string; sotto?: string; children: React.ReactNode }) {
  return (
    <main className="entra space-y-4 px-4 pt-6 pb-28">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">{titolo}</h1>
        {sotto && <p className="text-muted-foreground">{sotto}</p>}
      </header>
      {children}
    </main>
  );
}

export function Sezione({ titolo, children, className }: { titolo?: string; children: React.ReactNode; className?: string }) {
  return (
    <Card className={cn('gap-3 rounded-2xl p-4', className)}>
      {titolo && <h2 className="text-lg font-semibold">{titolo}</h2>}
      {children}
    </Card>
  );
}

export function Voce({ href, titolo, sotto, icona }: { href: string; titolo: string; sotto?: string; icona?: React.ReactNode }) {
  return (
    <Link href={href} className="flex min-h-14 items-center gap-3 rounded-xl border bg-card p-3 active:bg-accent">
      {icona}
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{titolo}</span>
        {sotto && <span className="block text-sm text-muted-foreground">{sotto}</span>}
      </span>
      <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
    </Link>
  );
}

export function Scelte<T extends string>({ valori, scelto, onScelta, etichetta }: {
  valori: readonly T[]; scelto: T | readonly T[]; onScelta: (v: T) => void; etichetta?: (v: T) => string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {valori.map((v) => {
        const attivo = Array.isArray(scelto) ? scelto.includes(v) : scelto === v;
        return (
          <button key={v} type="button" aria-pressed={attivo} onClick={() => onScelta(v)}
            className={cn('min-h-11 rounded-full border px-4 text-sm font-medium', attivo ? 'border-primary bg-primary text-primary-foreground' : 'bg-card')}>
            {etichetta ? etichetta(v) : v}
          </button>
        );
      })}
    </div>
  );
}

export function Livello({ nome, valore, onChange, min = 1 }: { nome: string; valore: number; onChange: (v: number) => void; min?: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-medium">
        <span>{nome}</span>
        <span className="text-base tabular-nums">{valore}/10</span>
      </div>
      <Slider aria-label={nome} min={min} max={10} step={1} value={[valore]} onValueChange={([v]) => onChange(v)} />
    </div>
  );
}

const FIGURE: Record<Figura, typeof Activity> = {
  collo: PersonStanding, spalle: Dumbbell, schiena: Shield, anche: Activity, gambe: Footprints,
  piedi: Footprints, mani: Hand, respiro: Wind, terra: Bone,
};

export function Miniatura({ figura, grande }: { figura: Figura; grande?: boolean }) {
  const Icona = FIGURE[figura];
  return (
    <span aria-hidden className={cn('grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-600 to-sky-600 text-white', grande ? 'h-40 w-full' : 'size-14')}>
      <Icona className={grande ? 'size-20' : 'size-7'} strokeWidth={1.5} />
    </span>
  );
}

function ConId({ children }: { children: (id: string) => React.ReactNode }) {
  return <>{children(useSearchParams().get('id') ?? '')}</>;
}

/** Pagine di dettaglio: l'identificativo sta in ?id=, così funzionano anche le routine create dall'utente. */
export function Dettaglio({ children }: { children: (id: string) => React.ReactNode }) {
  return (
    <Suspense>
      <ConId>{children}</ConId>
    </Suspense>
  );
}

export const NonTrovato = () => <Pagina titolo="Non trovato" sotto="Questo contenuto non esiste più.">{null}</Pagina>;

export const Avviso = () => (
  <p role="note" className="rounded-xl border p-3 text-sm text-muted-foreground">
    <strong className="text-foreground">Solo per uso personale.</strong> Non è un dispositivo medico, non fa diagnosi e
    i contenuti non sono validati da un professionista. Se il dolore è forte o dura, rivolgiti a un medico o fisioterapista.
  </p>
);
