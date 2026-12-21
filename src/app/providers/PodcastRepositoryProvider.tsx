import { useState, type ReactNode } from 'react';

import { PodcastRepositoryContext } from '@/application/context/PodcastRepositoryContext';
import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

import { createPodcastRepository } from '../createPodcastRepository';

interface Props {
  /** Reemplazo para los tests; por defecto, el repositorio de iTunes con cache. */
  repository?: PodcastRepository;
  children: ReactNode;
}

export function PodcastRepositoryProvider({ repository, children }: Props) {
  // Se crea una sola vez por instancia de la app, asi el mapa de peticiones en vuelo es compartido.
  const [value] = useState(() => repository ?? createPodcastRepository());
  return <PodcastRepositoryContext value={value}>{children}</PodcastRepositoryContext>;
}
