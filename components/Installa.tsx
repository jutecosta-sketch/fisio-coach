'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { nativo } from '@/lib/dispositivo';
import { Sezione } from './base';

type Richiesta = Event & { prompt: () => Promise<void> };
let richiesta: Richiesta | null = null;
// l'evento arriva presto: va catturato appena il codice viene caricato
if (typeof window !== 'undefined') {
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    richiesta = e as Richiesta;
    dispatchEvent(new Event('installabile'));
  });
}

export function Installa() {
  const [pronta, setPronta] = useState(false);
  useEffect(() => {
    const aggiorna = () => setPronta(!!richiesta);
    aggiorna();
    addEventListener('installabile', aggiorna);
    return () => removeEventListener('installabile', aggiorna);
  }, []);
  if (nativo() || matchMedia('(display-mode: standalone)').matches) return null;
  return (
    <Sezione titolo="Installa sul telefono">
      {pronta ? (
        <Button onClick={() => richiesta!.prompt().then(() => { richiesta = null; setPronta(false); })}>Installa l’app</Button>
      ) : (
        <p className="text-sm text-muted-foreground">
          <strong>Android (Chrome):</strong> menu ⋮ → «Installa app». <strong>iPhone (Safari):</strong> Condividi → «Aggiungi alla schermata Home».
        </p>
      )}
    </Sezione>
  );
}
