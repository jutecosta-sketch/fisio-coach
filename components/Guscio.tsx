'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { Home, LineChart, ListChecks, PersonStanding, UserRound } from 'lucide-react';
import { FornitoreArchivio, useArchivio } from '@/lib/archivio';
import { nativo } from '@/lib/dispositivo';
import { cn } from '@/lib/utils';
import { Promemoria } from './Promemoria';
import './Installa';

const VOCI = [
  { href: '/', nome: 'Home', icona: Home },
  { href: '/mappa/', nome: 'Mappa', icona: PersonStanding },
  { href: '/routine/', nome: 'Routine', icona: ListChecks },
  { href: '/progressi/', nome: 'Progressi', icona: LineChart },
  { href: '/profilo/', nome: 'Profilo', icona: UserRound },
];

function Contenuto({ children }: { children: React.ReactNode }) {
  const { errore } = useArchivio();
  return (
    <>
      <div className="mx-auto max-w-xl">
        {errore && <p role="alert" className="m-4 rounded-xl bg-destructive p-3 text-white">{errore}</p>}
        {children}
      </div>
      <Promemoria />
    </>
  );
}

export function Guscio({ children }: { children: React.ReactNode }) {
  const percorso = usePathname();
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && !nativo() && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register(`${process.env.NEXT_PUBLIC_BASE_PATH}/sw.js`).catch(() => {});
    }
  }, []);
  return (
    <FornitoreArchivio>
      <Contenuto>{children}</Contenuto>
      <nav aria-label="Principale" className="fixed inset-x-0 bottom-0 z-20 border-t bg-card pb-[env(safe-area-inset-bottom)]">
        <ul className="mx-auto flex max-w-xl">
          {VOCI.map(({ href, nome, icona: Icona }) => {
            const attiva = href === '/' ? percorso === '/' : percorso.startsWith(href.slice(0, -1));
            return (
              <li key={href} className="flex-1">
                <Link href={href} aria-current={attiva ? 'page' : undefined}
                  className={cn('flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium', attiva ? 'text-primary' : 'text-muted-foreground')}>
                  <Icona className="size-6" />
                  {nome}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </FornitoreArchivio>
  );
}
