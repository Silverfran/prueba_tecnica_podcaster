import { useContext } from 'react';

import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

import { PodcastRepositoryContext } from '../context/PodcastRepositoryContext';

export function usePodcastRepository(): PodcastRepository {
  const repository = useContext(PodcastRepositoryContext);
  // Falla con un mensaje claro si falta el provider, en lugar de un error confuso mas adelante.
  if (!repository) {
    throw new Error('usePodcastRepository must be used inside a PodcastRepositoryProvider');
  }
  return repository;
}
