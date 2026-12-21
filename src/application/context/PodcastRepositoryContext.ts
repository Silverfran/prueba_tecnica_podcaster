import { createContext } from 'react';

import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

/**
 * Inyeccion de dependencias con Context API: los hooks piden "un PodcastRepository" y la
 * raiz de composicion (`app/`) decide cual. Los tests pueden inyectar uno falso.
 */
export const PodcastRepositoryContext = createContext<PodcastRepository | null>(null);
