import type { ReactNode } from 'react';

import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

import { LoadingProvider } from './LoadingProvider';
import { PodcastRepositoryProvider } from './PodcastRepositoryProvider';

interface Props {
  repository?: PodcastRepository;
  children: ReactNode;
}

/** Todos los providers globales en un solo lugar, compartidos por la app y los tests. */
export function AppProviders({ repository, children }: Props) {
  return (
    <PodcastRepositoryProvider {...(repository ? { repository } : {})}>
      <LoadingProvider>{children}</LoadingProvider>
    </PodcastRepositoryProvider>
  );
}
