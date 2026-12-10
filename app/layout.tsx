import type { Metadata, Viewport } from 'next';
import { Guscio } from '@/components/Guscio';
import './globals.css';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'Fisio Coach Personale',
  description: 'Esercizi, routine e diario del dolore. I dati restano sul telefono.',
  manifest: `${base}/manifest.json`,
  icons: { icon: `${base}/icona-192.png`, apple: `${base}/icona-180.png` },
  appleWebApp: { capable: true, title: 'Fisio Coach', statusBarStyle: 'default' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0f7a5a' };

// applica il tema prima del disegno, per evitare il lampo chiaro
const tema = `try{var t=JSON.parse(localStorage.getItem('fisio-coach')||'{}').tema;if(t==='scuro'||((!t||t==='sistema')&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: tema }} />
      </head>
      <body>
        <Guscio>{children}</Guscio>
      </body>
    </html>
  );
}
