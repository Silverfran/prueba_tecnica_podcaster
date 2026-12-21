import { useOutletContext } from 'react-router';

import type { PodcastDetail } from '@/domain/models/PodcastDetail';

/** Acceso tipado al detalle que PodcastLayout carga una sola vez para sus rutas hijas. */
export function usePodcastOutletContext(): PodcastDetail {
  return useOutletContext<PodcastDetail>();
}
