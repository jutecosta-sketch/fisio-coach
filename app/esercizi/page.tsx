'use client';

import { useState } from 'react';
import { Miniatura, Pagina, Scelte, Voce } from '@/components/base';
import { Input } from '@/components/ui/input';
import { ESERCIZI } from '@/data/esercizi';
import { zonaDa } from '@/data/zone';

const CATEGORIE = ['tutte', 'stretching', 'mobilita', 'rinforzo', 'decompressione', 'respirazione', 'postura'] as const;

export default function Esercizi() {
  const [categoria, setCategoria] = useState<(typeof CATEGORIE)[number]>('tutte');
  const [testo, setTesto] = useState('');
  const t = testo.trim().toLowerCase();
  const lista = ESERCIZI.filter((e) => (categoria === 'tutte' || e.categoria === categoria)
    && (!t || e.nome.toLowerCase().includes(t) || e.zone.some((z) => zonaDa(z).nome.toLowerCase().includes(t))));
  return (
    <Pagina titolo="Esercizi" sotto={`${lista.length} esercizi`}>
      <Input aria-label="Cerca per nome o zona" placeholder="Cerca per nome o zona" value={testo} onChange={(e) => setTesto(e.target.value)} />
      <Scelte valori={CATEGORIE} scelto={categoria} onScelta={setCategoria} etichetta={(c) => (c === 'mobilita' ? 'mobilità' : c)} />
      <div className="grid gap-2">
        {lista.map((e) => <Voce key={e.id} href={`/esercizi/scheda/?id=${e.id}`} titolo={e.nome} sotto={`${e.ripetizioni} · livello ${e.livello}`} icona={<Miniatura figura={e.miniatura} />} />)}
      </div>
    </Pagina>
  );
}
