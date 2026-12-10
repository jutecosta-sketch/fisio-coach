'use client';

import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Sezione } from './base';

const asse = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } };
const fumetto = { contentStyle: { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, color: 'var(--foreground)' }, itemStyle: { color: 'var(--foreground)' } };

type Dati = Record<string, string | number>[];
type Serie = { chiave: string; nome: string };

export function Grafico({ titolo, dati, x, serie, tipo, max, orizzontale }: {
  titolo: string; dati: Dati; x: string; serie: Serie[]; tipo: 'linea' | 'barre'; max?: number; orizzontale?: boolean;
}) {
  const colore = (i: number) => `var(--serie-${i + 1})`;
  const dominio: [number, number | 'auto'] = [0, max ?? 'auto'];
  return (
    <Sezione titolo={titolo}>
      {dati.length === 0 ? <p className="text-muted-foreground">Ancora nessun dato.</p> : (
        <>
          <div className="w-full" style={{ height: orizzontale ? dati.length * 40 + 30 : 220 }}>
            <ResponsiveContainer>
              {tipo === 'linea' ? (
                <LineChart data={dati} margin={{ left: -28, right: 8, top: 8 }}>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis dataKey={x} {...asse} minTickGap={16} />
                  <YAxis domain={dominio} {...asse} />
                  <Tooltip {...fumetto} />
                  {serie.length > 1 && <Legend />}
                  {serie.map((s, i) => <Line key={s.chiave} dataKey={s.chiave} name={s.nome} stroke={colore(i)} strokeWidth={2} dot={{ r: 4, fill: colore(i) }} isAnimationActive={false} />)}
                </LineChart>
              ) : (
                <BarChart data={dati} layout={orizzontale ? 'vertical' : 'horizontal'} margin={{ left: orizzontale ? 0 : -28, right: 8 }}>
                  <CartesianGrid stroke="var(--border)" vertical={!!orizzontale} horizontal={!orizzontale} />
                  {orizzontale ? <XAxis type="number" allowDecimals={false} {...asse} /> : <XAxis dataKey={x} {...asse} />}
                  {orizzontale ? <YAxis type="category" dataKey={x} width={130} {...asse} /> : <YAxis domain={dominio} allowDecimals={false} {...asse} />}
                  <Tooltip {...fumetto} cursor={{ fill: 'var(--muted)' }} />
                  {serie.map((s, i) => <Bar key={s.chiave} dataKey={s.chiave} name={s.nome} fill={colore(i)} radius={orizzontale ? [0, 4, 4, 0] : [4, 4, 0, 0]} maxBarSize={24} isAnimationActive={false} />)}
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
          <details>
            <summary className="min-h-11 cursor-pointer py-2 text-sm text-muted-foreground">Vedi i numeri</summary>
            <table className="w-full text-sm">
              <thead><tr><th className="text-left">Voce</th>{serie.map((s) => <th key={s.chiave} className="text-right">{s.nome}</th>)}</tr></thead>
              <tbody>{dati.map((d, i) => <tr key={i}><td>{d[x]}</td>{serie.map((s) => <td key={s.chiave} className="text-right tabular-nums">{d[s.chiave]}</td>)}</tr>)}</tbody>
            </table>
          </details>
        </>
      )}
    </Sezione>
  );
}
