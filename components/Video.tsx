'use client';

import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { linkVideo, useArchivio } from '@/lib/archivio';
import type { Esercizio } from '@/lib/tipi';
import { Miniatura } from './base';

const idYoutube = (url: string) => url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/)?.[1];

export function Video({ esercizio }: { esercizio: Esercizio }) {
  const { stato, aggiorna } = useArchivio();
  const [anteprima, setAnteprima] = useState(false);
  const [bozza, setBozza] = useState(stato.video[esercizio.id] ?? '');
  const url = linkVideo(stato, esercizio);
  const id = idYoutube(url);
  return (
    <div className="space-y-3">
      {anteprima && id ? (
        <iframe className="aspect-video w-full rounded-xl" src={`https://www.youtube-nocookie.com/embed/${id}`} title={`Video: ${esercizio.nome}`} allow="encrypted-media; picture-in-picture" allowFullScreen />
      ) : id ? (
        <button type="button" onClick={() => setAnteprima(true)} className="relative block w-full" aria-label="Mostra anteprima del video">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="aspect-video w-full rounded-xl object-cover" />
          <Play className="absolute inset-0 m-auto size-14 rounded-full bg-black/70 p-3 text-white" />
        </button>
      ) : (
        <Miniatura figura={esercizio.miniatura} grande />
      )}
      <Button asChild variant="outline" className="w-full">
        <a href={url} target="_blank" rel="noreferrer"><ExternalLink /> {id ? 'Apri su YouTube' : 'Cerca il video su YouTube'}</a>
      </Button>
      <details>
        <summary className="min-h-11 cursor-pointer py-2 text-sm">Scegli il tuo video</summary>
        <Input aria-label="Collegamento YouTube" type="url" placeholder="Incolla il collegamento di YouTube" value={bozza}
          onChange={(e) => {
            const v = e.target.value.trim();
            setBozza(v);
            setAnteprima(false);
            aggiorna((s) => ({ video: { ...s.video, [esercizio.id]: v.startsWith('https://') ? v : '' } }));
          }} />
      </details>
    </div>
  );
}
