/**
 * Forma de la respuesta (DTO) del feed de top podcasts de iTunes, limitada a los campos
 * que usa la app. Los campos que el feed puede omitir son opcionales.
 */

interface Label {
  label: string;
}

export interface TopPodcastEntryDto {
  'im:name': Label;
  'im:artist': Label;
  'im:image': (Label & { attributes: { height: string } })[];
  summary?: Label;
  id: Label & { attributes: { 'im:id': string } };
}

export interface TopPodcastsResponseDto {
  feed: { entry?: TopPodcastEntryDto[] };
}

/** Validacion en tiempo de ejecucion en el borde de la API, antes de confiar en el tipo. */
export function isTopPodcastsResponse(value: unknown): value is TopPodcastsResponseDto {
  if (typeof value !== 'object' || value === null || !('feed' in value)) return false;
  const { feed } = value;
  if (typeof feed !== 'object' || feed === null) return false;
  return !('entry' in feed) || Array.isArray(feed.entry);
}

/** Primer resultado del lookup: el propio podcast. */
export interface PodcastLookupResultDto {
  wrapperType: 'track';
  kind: 'podcast';
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl600?: string;
  artworkUrl100?: string;
  trackCount: number;
}

/** Resto de resultados del lookup: los episodios. */
export interface EpisodeLookupResultDto {
  wrapperType: 'podcastEpisode';
  kind: 'podcast-episode';
  trackId: number;
  collectionId: number;
  trackName: string;
  releaseDate: string;
  trackTimeMillis?: number;
  description?: string;
  shortDescription?: string;
  episodeUrl: string;
}

/** Resultado sin clasificar: se tipa de forma laxa hasta saber de que tipo es. */
export interface LookupResultDto {
  wrapperType?: unknown;
  kind?: unknown;
}

export interface PodcastLookupResponseDto {
  resultCount: number;
  results: LookupResultDto[];
}

export function isPodcastLookupResponse(value: unknown): value is PodcastLookupResponseDto {
  return (
    typeof value === 'object' &&
    value !== null &&
    'results' in value &&
    Array.isArray(value.results)
  );
}

export function isPodcastResult(result: LookupResultDto): result is PodcastLookupResultDto {
  return result.wrapperType === 'track' && result.kind === 'podcast';
}

export function isEpisodeResult(result: LookupResultDto): result is EpisodeLookupResultDto {
  return result.wrapperType === 'podcastEpisode';
}
