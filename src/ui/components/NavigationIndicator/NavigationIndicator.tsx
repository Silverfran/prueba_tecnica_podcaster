import { useIsLoading } from '@/application/hooks/useIsLoading';

import styles from './NavigationIndicator.module.css';

/** Punto animado que aparece en la cabecera mientras la vista siguiente carga sus datos. */
export function NavigationIndicator() {
  const isLoading = useIsLoading();
  if (!isLoading) return null;

  return <span role="status" aria-label="Loading" className={styles.indicator} />;
}
