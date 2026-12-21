import { useCallback } from 'react';

import type { Podcast } from '@/domain/models/Podcast';

import { useAsyncData, type AsyncData } from './useAsyncData';
import { usePodcastRepository } from './usePodcastRepository';

export function useTopPodcasts(): AsyncData<Podcast[]> {
  const repository = usePodcastRepository();
  const load = useCallback(() => repository.getTopPodcasts(), [repository]);
  return useAsyncData(load);
}
