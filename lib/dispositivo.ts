// Funzioni del telefono: nell'APK passano da Android, nel browser dalle API web.
import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Share } from '@capacitor/share';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { useEffect } from 'react';
import { orariPromemoria } from './logica';
import type { Promemoria } from './tipi';

export const nativo = () => Capacitor.isNativePlatform();

export const vibra = (ms: number | number[] = 200) => navigator.vibrate?.(ms);

export function useSchermoAcceso(attivo: boolean) {
  useEffect(() => {
    if (!attivo) return;
    if (nativo()) {
      KeepAwake.keepAwake().catch(() => {});
      return () => { KeepAwake.allowSleep().catch(() => {}); };
    }
    if (!('wakeLock' in navigator)) return;
    let blocco: WakeLockSentinel | undefined;
    let finito = false;
    const chiedi = () => {
      if (document.visibilityState !== 'visible') return;
      navigator.wakeLock.request('screen').then((b) => { if (finito) void b.release(); else blocco = b; }).catch(() => {});
    };
    chiedi();
    document.addEventListener('visibilitychange', chiedi);
    return () => {
      finito = true;
      document.removeEventListener('visibilitychange', chiedi);
      blocco?.release().catch(() => {});
    };
  }, [attivo]);
}

/** Salva un file: download nel browser, finestra di condivisione nell'APK. */
export async function salvaFile(nome: string, testo: string) {
  if (nativo()) {
    const { uri } = await Filesystem.writeFile({ path: nome, data: testo, directory: Directory.Cache, encoding: Encoding.UTF8 });
    await Share.share({ title: nome, files: [uri] });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([testo], { type: 'application/json' }));
  a.download = nome;
  a.click();
  URL.revokeObjectURL(a.href);
}

export async function permessoNotifiche(chiedi = false): Promise<string> {
  if (nativo()) {
    const r = chiedi ? await LocalNotifications.requestPermissions() : await LocalNotifications.checkPermissions();
    return r.display.startsWith('prompt') ? 'default' : r.display;
  }
  if (typeof Notification === 'undefined') return 'assente';
  return chiedi ? Notification.requestPermission() : Notification.permission;
}

export async function notifica(testo: string) {
  if ((await permessoNotifiche()) !== 'granted') return;
  if (nativo()) {
    await LocalNotifications.schedule({ notifications: [{ id: 1, title: 'Fisio Coach', body: testo }] });
    return;
  }
  const reg = await navigator.serviceWorker?.getRegistration();
  if (reg) await reg.showNotification('Fisio Coach', { body: testo, tag: testo });
  else new Notification('Fisio Coach', { body: testo, tag: testo });
}

let coda = Promise.resolve();

/** APK: affida ad Android le notifiche giornaliere, così arrivano anche ad app chiusa. */
export function programmaPromemoria(promemoria: Promemoria[], dalle: string, alle: string) {
  // in coda: due modifiche ravvicinate non devono intrecciare cancellazioni e nuovi orari
  coda = coda.then(async () => {
    const { notifications } = await LocalNotifications.getPending();
    if (notifications.length) await LocalNotifications.cancel({ notifications });
    if ((await permessoNotifiche()) !== 'granted') return;
    const nuove = promemoria.flatMap((p, i) => (p.attivo ? orariPromemoria(dalle, alle, p.ogni) : []).map((on, k) => ({
      id: (i + 1) * 100 + k, title: 'Fisio Coach', body: p.testo, schedule: { on, allowWhileIdle: true },
    })));
    if (nuove.length) await LocalNotifications.schedule({ notifications: nuove });
  }).catch(() => {});
  return coda;
}
