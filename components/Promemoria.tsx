'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useArchivio } from '@/lib/archivio';
import { nativo, notifica, programmaPromemoria } from '@/lib/dispositivo';

/** Controlla i promemoria mentre l'app è aperta (anche in secondo piano). */
export function Promemoria() {
  const { stato } = useArchivio();
  const [avviso, setAvviso] = useState('');
  const ultimo = useRef(new Map<string, number>());

  useEffect(() => {
    if (nativo()) void programmaPromemoria(stato.promemoria, stato.dalle, stato.alle);
  }, [stato.promemoria, stato.dalle, stato.alle]);

  useEffect(() => {
    const attivi = stato.promemoria.filter((p) => p.attivo);
    const adesso = Date.now();
    attivi.forEach((p) => ultimo.current.has(p.id) || ultimo.current.set(p.id, adesso));
    ultimo.current.forEach((_, id) => attivi.some((p) => p.id === id) || ultimo.current.delete(id));
    const t = setInterval(() => {
      const ora = new Date().toTimeString().slice(0, 5);
      if (ora < stato.dalle || ora > stato.alle) return;
      for (const p of attivi) {
        if (Date.now() - ultimo.current.get(p.id)! < p.ogni * 60_000) continue;
        ultimo.current.set(p.id, Date.now());
        setAvviso(p.testo);
        if (!nativo()) notifica(p.testo).catch(() => {}); // nell'APK ci pensa Android
      }
    }, 20_000);
    return () => clearInterval(t);
  }, [stato.promemoria, stato.dalle, stato.alle]);

  if (!avviso) return null;
  return (
    <div role="status" className="fixed inset-x-4 bottom-20 z-30 mx-auto flex max-w-md items-center gap-3 rounded-2xl border bg-card p-4 shadow-lg">
      <span className="flex-1 font-medium">{avviso}</span>
      <Button size="sm" onClick={() => setAvviso('')}>Ok</Button>
    </div>
  );
}
