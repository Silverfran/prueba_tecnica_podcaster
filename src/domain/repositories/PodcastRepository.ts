import type { Podcast } from '../models/Podcast';
import type { PodcastDetail } from '../models/PodcastDetail';

/**
 * Puerto de inversion de dependencias: hooks y vistas dependen solo de esta interfaz.
 * La implementacion de iTunes y la cache viven en `infrastructure/` y se inyectan
 * con React Context. La interfaz crece con cada vista.
 */
export interface PodcastRepository {
  getTopPodcasts(): Promise<Podcast[]>;
  /**
   * Podcast con sus ultimos episodios. Rechaza con PodcastNotFoundError si el id no existe.
   * La descripcion puede venir vacia: la API de busqueda de iTunes no la incluye.
   */
  getPodcastDetail(podcastId: string): Promise<PodcastDetail>;
}
