import { useMemo } from 'react';

import type { Podcast } from '@/domain/models/Podcast';

import { filterPodcasts } from '../filterPodcasts';

/** Filtra en cada pulsacion; memoizado para no recalcular en renders que no cambian la busqueda. */
export function useFilteredPodcasts(podcasts: readonly Podcast[], query: string): Podcast[] {
  return useMemo(() => filterPodcasts(podcasts, query), [podcasts, query]);
}
