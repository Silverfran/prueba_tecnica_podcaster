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
