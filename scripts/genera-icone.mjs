// Disegna le icone PNG (cuore bianco con tracciato su fondo verde-blu) senza librerie.
import { writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';

function png(lato, { fondo = true, scala = 1 } = {}) {
  const righe = Buffer.alloc((lato * 4 + 1) * lato);
  const linea = [[0.2, 0.5], [0.36, 0.5], [0.44, 0.35], [0.55, 0.66], [0.62, 0.5], [0.8, 0.5]];
  const distanza = (px, py, [ax, ay], [bx, by]) => {
    const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
    return Math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay));
  };
  for (let y = 0; y < lato; y++) {
    for (let x = 0; x < lato; x++) {
      const u = ((x + 0.5) / lato - 0.5) / scala + 0.5, v = ((y + 0.5) / lato - 0.5) / scala + 0.5;
      const mix = Math.max(0, Math.min(1, (u + v) / 2));
      let c = [15 + 14 * mix, 140 - 29 * mix, 90 + 106 * mix];
      // cuore: curva implicita (x²+y²-1)³ - x²y³ ≤ 0
      let alfa = fondo ? 255 : 0;
      const hx = (u - 0.5) / 0.28, hy = (0.47 - v) / 0.28;
      if ((hx * hx + hy * hy - 1) ** 3 - hx * hx * hy ** 3 <= 0) {
        alfa = 255;
        c = linea.slice(1).some((p, i) => distanza(u, v, linea[i], p) < 0.025) ? c : [255, 255, 255];
      }
      righe.set([...c.map(Math.round), alfa], y * (lato * 4 + 1) + 1 + x * 4);
    }
  }
  const pezzo = (tipo, dati) => {
    const corpo = Buffer.concat([Buffer.from(tipo), dati]);
    const b = Buffer.alloc(corpo.length + 8);
    b.writeUInt32BE(dati.length, 0);
    corpo.copy(b, 4);
    b.writeUInt32BE(crc32(corpo), corpo.length + 4);
    return b;
  };
  const testa = Buffer.alloc(13);
  testa.writeUInt32BE(lato, 0);
  testa.writeUInt32BE(lato, 4);
  testa.set([8, 6], 8);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), pezzo('IHDR', testa), pezzo('IDAT', deflateSync(righe)), pezzo('IEND', Buffer.alloc(0))]);
}

for (const lato of [180, 192, 512]) writeFileSync(`public/icona-${lato}.png`, png(lato));

// icone dell'APK: classiche, più il primo piano per le icone adattive
const res = 'android/app/src/main/res';
for (const [dpi, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  for (const nome of ['ic_launcher', 'ic_launcher_round']) writeFileSync(`${res}/mipmap-${dpi}/${nome}.png`, png(48 * k));
  writeFileSync(`${res}/mipmap-${dpi}/ic_launcher_foreground.png`, png(108 * k, { fondo: false, scala: 0.8 }));
}
