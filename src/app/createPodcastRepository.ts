import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';
import { allOriginsProxy, sameOriginProxy } from '@/infrastructure/api/corsProxy';
import { createJsonFetcher } from '@/infrastructure/api/fetchJson';
import { ONE_DAY_MS } from '@/infrastructure/cache/Cache';
import { LocalStorageCache } from '@/infrastructure/cache/LocalStorageCache';
import { CachedPodcastRepository } from '@/infrastructure/repositories/CachedPodcastRepository';
import { ItunesPodcastRepository } from '@/infrastructure/repositories/ItunesPodcastRepository';

/**
 * Raiz de composicion: el unico lugar que conoce las clases concretas.
 * Las peticiones prueban primero la ruta propia /itunes y despues allorigins.
 */
export function createPodcastRepository(): PodcastRepository {
  const itunes = new ItunesPodcastRepository(createJsonFetcher([sameOriginProxy, allOriginsProxy]));
  const cache = new LocalStorageCache({ ttlMs: ONE_DAY_MS });
  return new CachedPodcastRepository(itunes, cache);
}
