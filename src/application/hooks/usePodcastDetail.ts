import { useCallback } from 'react';

import type { Podcast } from '@/domain/models/Podcast';
import type { PodcastDetail } from '@/domain/models/PodcastDetail';

import { withDescription } from '../withDescription';

import { useAsyncData, type AsyncData } from './useAsyncData';
import { usePodcastRepository } from './usePodcastRepository';

const NO_PODCASTS: Podcast[] = [];

/**
 * Detalle del podcast con su descripcion. Las dos peticiones van en paralelo y ambas estan
 * en cache, asi que viniendo de la vista principal no cuesta una peticion extra. Si falla el
 * top 100, el detalle se muestra igual, solo que sin descripcion.
 */
export function usePodcastDetail(podcastId: string): AsyncData<PodcastDetail> {
  const repository = usePodcastRepository();

  const load = useCallback(async () => {
    const [detail, topPodcasts] = await Promise.all([
      repository.getPodcastDetail(podcastId),
      repository.getTopPodcasts().catch((error: unknown) => {
        console.error(error);
        return NO_PODCASTS;
      }),
    ]);
    return withDescription(detail, topPodcasts);
  }, [repository, podcastId]);

  return useAsyncData(load);
}
