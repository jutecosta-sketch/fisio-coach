'use client';

import { useState } from 'react';
import { Pagina, Scelte, Sezione } from '@/components/base';
import { Installa } from '@/components/Installa';
import { Button } from '@/components/ui/button';
import { STATO_INIZIALE, leggiStato, useArchivio } from '@/lib/archivio';
import { oggi } from '@/lib/logica';

export default function Impostazioni() {
  const { stato, aggiorna } = useArchivio();
  const [messaggio, setMessaggio] = useState('');

  const esporta = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(stato)], { type: 'application/json' }));
    a.download = `fisio-coach-${oggi()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importa = async (file?: File) => {
    if (!file) return;
    try {
      const nuovo = leggiStato(await file.text());
      if (!confirm('Sostituire tutti i dati attuali con quelli del backup?')) return;
      aggiorna(() => nuovo);
      setMessaggio('Backup importato.');
    } catch {
      setMessaggio('File non valido: nessun dato è stato cambiato.');
    }
  };

  return (
    <Pagina titolo="Impostazioni">
      <Sezione titolo="Aspetto">
        <Scelte valori={['sistema', 'chiaro', 'scuro'] as const} scelto={stato.tema} onScelta={(tema) => aggiorna(() => ({ tema }))} />
      </Sezione>
      <Sezione titolo="Backup">
        <p className="text-sm text-muted-foreground">I dati sono solo su questo dispositivo. Esporta ogni tanto una copia.</p>
        <Button onClick={esporta}>Esporta backup</Button>
        <label className="text-sm font-medium">Importa backup
          <input type="file" accept="application/json,.json" className="mt-1 block min-h-11 w-full" onChange={(e) => { importa(e.target.files?.[0]); e.target.value = ''; }} />
        </label>
        {messaggio && <p role="status">{messaggio}</p>}
      </Sezione>
      <Installa />
      <Sezione titolo="Cancella tutto">
        <Button variant="destructive" onClick={() => confirm('Cancellare TUTTI i dati? Non si può annullare.') && aggiorna(() => STATO_INIZIALE)}>Cancella i miei dati</Button>
      </Sezione>
    </Pagina>
  );
}
