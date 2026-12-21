import { useCallback, useState, type ReactNode } from 'react';

import { IsLoadingContext, StartLoadingContext } from '@/application/context/LoadingContext';

/**
 * Cuenta las cargas en curso. Es un contador y no un booleano porque una vista puede
 * esperar varias peticiones a la vez (el detalle del podcast y el top 100).
 */
export function LoadingProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState(0);

  const startLoading = useCallback(() => {
    setPending((count) => count + 1);
    let ended = false;
    return () => {
      // Idempotente: una carga puede terminar al resolverse y tambien al desmontarse su vista.
      if (ended) return;
      ended = true;
      setPending((count) => count - 1);
    };
  }, []);

  return (
    <StartLoadingContext value={startLoading}>
      <IsLoadingContext value={pending > 0}>{children}</IsLoadingContext>
    </StartLoadingContext>
  );
}
