'use client';

import type { ZonaId } from '@/lib/tipi';
import { zonaDa } from '@/data/zone';

type Rett = [number, number, number, number, number?]; // x, y, larghezza, altezza, raggio
type Parte = [ZonaId, Rett[]];

// le coppie (destra/sinistra) sono due rettangoli della stessa zona
const coppia = (x: number, y: number, w: number, h: number, r?: number): Rett[] => [[x, y, w, h, r], [200 - x - w, y, w, h, r]];

const FRONTE: Parte[] = [
  ['testa', [[80, 4, 40, 34, 18]]], ['mandibola', [[86, 39, 28, 11, 5]]], ['collo', [[89, 51, 22, 14, 4]]],
  ['trapezio', coppia(66, 54, 22, 12, 5)], ['spalle', coppia(46, 67, 30, 24, 11)], ['petto', [[77, 67, 46, 42, 8]]],
  ['braccia', coppia(42, 92, 22, 46, 9)], ['gomiti', coppia(38, 139, 22, 18, 7)], ['polsi', coppia(28, 200, 20, 13, 5)],
  ['mani', coppia(22, 214, 22, 28, 9)], ['anche', coppia(68, 154, 20, 30, 8)], ['inguine', [[89, 168, 22, 22, 7]]],
  ['quadricipiti', coppia(70, 191, 28, 70, 11)], ['ginocchia', coppia(73, 262, 23, 28, 10)],
  ['tibiali', coppia(74, 291, 21, 68, 9)], ['caviglie', coppia(75, 360, 19, 18, 6)], ['piedi', coppia(66, 379, 29, 20, 9)],
];

const RETRO: Parte[] = [
  ['testa', [[80, 4, 40, 34, 18]]], ['cervicale', [[88, 39, 24, 24, 5]]], ['trapezio', coppia(65, 54, 22, 22, 6)],
  ['spalle', coppia(44, 67, 20, 26, 9)], ['schiena-alta', [[88, 65, 24, 40, 4]]], ['scapole', coppia(66, 78, 21, 34, 8)],
  ['schiena-media', [[84, 106, 32, 26, 4]]], ['dorsali', coppia(66, 113, 17, 36, 6)], ['lombare', [[84, 133, 32, 24, 4]]],
  ['schiena-bassa', [[70, 158, 60, 13, 5]]], ['braccia', coppia(42, 94, 21, 44, 9)], ['gomiti', coppia(38, 139, 22, 18, 7)],
  ['polsi', coppia(28, 200, 20, 13, 5)], ['mani', coppia(22, 214, 22, 28, 9)], ['anche', coppia(58, 172, 11, 30, 5)],
  ['glutei', coppia(70, 172, 29, 34, 14)], ['sciatico', coppia(77, 208, 14, 54, 6)], ['ginocchia', coppia(73, 264, 23, 22, 9)],
  ['polpacci', coppia(73, 287, 23, 70, 11)], ['caviglie', coppia(75, 358, 19, 20, 6)], ['piedi', coppia(70, 379, 25, 18, 8)],
];

// parti solo disegnate, per dare continuità alla figura
const SFONDO: Rett[] = coppia(33, 158, 21, 41, 8);
const ADDOME: Rett = [77, 110, 46, 43, 8];

const colore = (v: number) => (v >= 7 ? '#d92d20' : v >= 4 ? '#e8720c' : '#caa106');

export function CorpoSvg({ lato, livelli, scelte, onZona }: {
  lato: 'fronte' | 'retro'; livelli: Partial<Record<ZonaId, number>>; scelte: ZonaId[]; onZona: (z: ZonaId) => void;
}) {
  return (
    <svg viewBox="0 0 200 404" className="mx-auto w-full max-w-80" role="group" aria-label={`Corpo visto ${lato === 'fronte' ? 'da davanti' : 'da dietro'}`}>
      {[...SFONDO, ...(lato === 'fronte' ? [ADDOME] : [])].map(([x, y, w, h, r], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={r} fill="var(--muted)" aria-hidden />)}
      {(lato === 'fronte' ? FRONTE : RETRO).map(([id, rett]) => {
        const livello = livelli[id];
        const scelta = scelte.includes(id);
        return (
          <g key={id} role="button" tabIndex={0} aria-pressed={scelta} aria-label={zonaDa(id).nome}
            className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-(--ring)"
            onClick={() => onZona(id)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onZona(id); } }}>
            <title>{zonaDa(id).nome}</title>
            {rett.map(([x, y, w, h, r = 4], i) => (
              <rect key={i} x={x} y={y} width={w} height={h} rx={r} strokeWidth={scelta ? 3 : 1}
                fill={livello ? colore(livello) : scelta ? 'var(--primary)' : 'var(--input)'}
                stroke={scelta ? 'var(--foreground)' : 'var(--muted-foreground)'} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
