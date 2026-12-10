import { useEffect } from 'react';

export const vibra = (ms: number | number[] = 200) => navigator.vibrate?.(ms);

export function useSchermoAcceso(attivo: boolean) {
  useEffect(() => {
    if (!attivo || !('wakeLock' in navigator)) return;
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
