/** Error de dominio: la vista lo distingue de un fallo de red para mostrar un mensaje propio. */
export class PodcastNotFoundError extends Error {
  readonly podcastId: string;

  constructor(podcastId: string) {
    super(`Podcast ${podcastId} was not found`);
    this.name = 'PodcastNotFoundError';
    this.podcastId = podcastId;
  }
}
