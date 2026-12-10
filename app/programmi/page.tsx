'use client';

import { Miniatura, Pagina, Sezione, Voce } from '@/components/base';
import { Switch } from '@/components/ui/switch';
import { esercizioDa } from '@/data/esercizi';
import { PROGRAMMI } from '@/data/programmi';
import { useArchivio } from '@/lib/archivio';
import { oggi } from '@/lib/logica';

export default function Programmi() {
  const { stato, aggiorna } = useArchivio();
  return (
    <Pagina titolo="Programmi posturali" sotto="La checklist si azzera ogni giorno.">
      {PROGRAMMI.map((p) => {
        const chiave = `${p.id}|${oggi()}`;
        const fatte = stato.checklist[chiave] ?? [];
        return (
          <details key={p.id} className="rounded-2xl border bg-card p-3">
            <summary className="flex min-h-14 cursor-pointer items-center gap-3">
              <Miniatura figura={p.figura} />
              <span><strong className="block">{p.nome}</strong><span className="text-sm text-muted-foreground">{p.contesto} · {fatte.length}/{p.checklist.length} oggi</span></span>
            </summary>
            <div className="mt-3 space-y-3">
              <Miniatura figura={p.figura} grande />
              {p.spiegazione.map((s) => <p key={s}>{s}</p>)}
              <Sezione titolo="Checklist di oggi">
                {p.checklist.map((voce) => (
                  <label key={voce} className="flex min-h-11 items-center justify-between gap-3">
                    <span>{voce}</span>
                    <Switch checked={fatte.includes(voce)} onCheckedChange={(si) => aggiorna((s) => {
                      const ora = s.checklist[chiave] ?? [];
                      return { checklist: { ...s.checklist, [chiave]: si ? [...ora, voce] : ora.filter((x) => x !== voce) } };
                    })} />
                  </label>
                ))}
              </Sezione>
              {p.esercizi.map((e) => <Voce key={e} href={`/esercizi/scheda/?id=${e}`} titolo={esercizioDa(e)!.nome} />)}
            </div>
          </details>
        );
      })}
    </Pagina>
  );
}
