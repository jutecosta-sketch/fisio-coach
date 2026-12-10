import { Pagina, Voce } from '@/components/base';
import { PERCORSI } from '@/data/percorsi';

export default function Percorsi() {
  return (
    <Pagina titolo="Percorsi" sotto="Un programma in tre fasi per ogni area.">
      <div className="grid gap-2">
        {PERCORSI.map((p) => <Voce key={p.id} href={`/percorsi/scheda/?id=${p.id}`} titolo={p.nome} sotto={p.intro} />)}
      </div>
    </Pagina>
  );
}
