import type { Podcast } from '../models/Podcast';

/**
 * Puerto de inversion de dependencias: hooks y vistas dependen solo de esta interfaz.
 * La implementacion de iTunes y la cache viven en `infrastructure/` y se inyectan
 * con React Context. La interfaz crece con cada vista.
 */
export interface PodcastRepository {
  getTopPodcasts(): Promise<Podcast[]>;
}
