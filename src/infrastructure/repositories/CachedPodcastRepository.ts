import type { Podcast } from '@/domain/models/Podcast';
import type { PodcastDetail } from '@/domain/models/PodcastDetail';
import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

import type { Cache } from '../cache/Cache';

const TOP_PODCASTS_KEY = 'top-podcasts';
// Cada podcast se guarda con su propia clave y su propia caducidad.
const podcastDetailKey = (podcastId: string) => `podcast-detail:${podcastId}`;

/**
 * Decorador que agrega cache a cualquier PodcastRepository sin modificarlo (principio
 * abierto/cerrado). Tiene dos niveles:
 * - persistente: el resultado vive en la Cache hasta que caduca
 * - en vuelo: llamadas simultaneas al mismo recurso comparten una sola peticion
 *   (React StrictMode monta los efectos dos veces en desarrollo)
 */
export class CachedPodcastRepository implements PodcastRepository {
  private readonly inner: PodcastRepository;
  private readonly cache: Cache;
  private readonly inFlight = new Map<string, Promise<unknown>>();

  constructor(inner: PodcastRepository, cache: Cache) {
    this.inner = inner;
    this.cache = cache;
  }

  getTopPodcasts(): Promise<Podcast[]> {
    return this.cached(TOP_PODCASTS_KEY, () => this.inner.getTopPodcasts());
  }

  getPodcastDetail(podcastId: string): Promise<PodcastDetail> {
    return this.cached(podcastDetailKey(podcastId), () => this.inner.getPodcastDetail(podcastId));
  }

  private cached<T>(key: string, load: () => Promise<T>): Promise<T> {
    // Conversion segura: bajo esta clave solo escribe este metodo, siempre con un T.
    const hit = this.cache.get(key) as T | undefined;
    if (hit !== undefined) return Promise.resolve(hit);

    const pending = this.inFlight.get(key) as Promise<T> | undefined;
    if (pending) return pending;

    // Los errores no se guardan: un fallo puntual no debe quedarse un dia entero en cache.
    const request = load()
      .then((value) => {
        this.cache.set(key, value);
        return value;
      })
      .finally(() => this.inFlight.delete(key));
    this.inFlight.set(key, request);
    return request;
  }
}
