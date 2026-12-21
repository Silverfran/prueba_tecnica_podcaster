const ITUNES_BASE_URL = 'https://itunes.apple.com';

/** Top 100 podcasts del genero 1310 (musica), segun el enunciado. */
export const TOP_PODCASTS_URL = `${ITUNES_BASE_URL}/us/rss/toppodcasts/limit=100/genre=1310/json`;

/** Un podcast con sus ultimos episodios; el limite es el que indica el enunciado. */
export function podcastLookupUrl(podcastId: string): string {
  const params = new URLSearchParams({
    id: podcastId,
    media: 'podcast',
    entity: 'podcastEpisode',
    limit: '20',
  });
  return `${ITUNES_BASE_URL}/lookup?${params.toString()}`;
}
