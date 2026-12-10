'use client';

import { useState } from 'react';
import { Pagina, Scelte, Sezione } from '@/components/base';
import { notifica } from '@/components/Promemoria';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { useArchivio } from '@/lib/archivio';

const INTERVALLI = ['30', '45', '60', '90', '120', '180'];

export default function PaginaPromemoria() {
  const { stato, aggiorna } = useArchivio();
  const [permesso, setPermesso] = useState<string>(() => (typeof Notification === 'undefined' ? 'assente' : Notification.permission));
  const cambia = (id: string, p: { attivo?: boolean; ogni?: number }) => aggiorna((s) => ({ promemoria: s.promemoria.map((x) => (x.id === id ? { ...x, ...p } : x)) }));
  return (
    <Pagina titolo="Promemoria">
      <Sezione titolo="Notifiche">
        <p className="text-sm text-muted-foreground">
          Funzionano finché l’app è aperta, anche in secondo piano. Se la chiudi, o il telefono la sospende, non arrivano: per orari sicuri usa anche la sveglia del telefono. Su iPhone serve prima aggiungere l’app alla schermata Home.
        </p>
        {permesso === 'granted' ? (
          <Button variant="outline" onClick={() => notifica('Le notifiche funzionano')}>Invia una prova</Button>
        ) : permesso === 'default' ? (
          <Button onClick={() => Notification.requestPermission().then(setPermesso)}>Consenti le notifiche</Button>
        ) : (
          <p>{permesso === 'denied' ? 'Notifiche bloccate: riattivale dalle impostazioni del browser.' : 'Questo browser non supporta le notifiche.'} Vedrai comunque l’avviso dentro l’app.</p>
        )}
      </Sezione>
      <Sezione titolo="Fascia oraria">
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm">Dalle<Input type="time" value={stato.dalle} onChange={(e) => aggiorna(() => ({ dalle: e.target.value }))} /></label>
          <label className="text-sm">Alle<Input type="time" value={stato.alle} onChange={(e) => aggiorna(() => ({ alle: e.target.value }))} /></label>
        </div>
      </Sezione>
      {stato.promemoria.map((p) => (
        <Sezione key={p.id}>
          <label className="flex min-h-11 items-center justify-between gap-3 font-medium">
            {p.testo}
            <Switch checked={p.attivo} onCheckedChange={(attivo) => cambia(p.id, { attivo })} />
          </label>
          {p.attivo && <Scelte valori={INTERVALLI} scelto={String(p.ogni)} onScelta={(v) => cambia(p.id, { ogni: Number(v) })} etichetta={(v) => `${v} min`} />}
        </Sezione>
      ))}
    </Pagina>
  );
}
