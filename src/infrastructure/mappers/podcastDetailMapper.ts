import { PodcastNotFoundError } from '@/domain/errors';
import type { Episode } from '@/domain/models/Episode';
import type { PodcastDetail } from '@/domain/models/PodcastDetail';

import {
  isEpisodeResult,
  isPodcastResult,
  type EpisodeLookupResultDto,
  type PodcastLookupResponseDto,
} from '../api/itunesTypes';

function mapEpisode(dto: EpisodeLookupResultDto, podcastId: string): Episode {
  return {
    id: String(dto.trackId),
    podcastId,
    title: dto.trackName,
    publishedAt: dto.releaseDate,
    durationMs: dto.trackTimeMillis ?? null,
    description: dto.description ?? dto.shortDescription ?? '',
    audioUrl: dto.episodeUrl,
  };
}

/**
 * El lookup devuelve el podcast como primer resultado y despues los episodios.
 * Se distinguen por `wrapperType` y nunca por posicion, asi el podcast no puede
 * terminar listado como un episodio.
 */
export function mapPodcastLookup(
  response: PodcastLookupResponseDto,
  podcastId: string,
): PodcastDetail {
  const podcast = response.results.find(isPodcastResult);
  if (!podcast) throw new PodcastNotFoundError(podcastId);

  const episodes = response.results
    .filter(isEpisodeResult)
    .map((dto) => mapEpisode(dto, podcastId))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return {
    podcast: {
      id: podcastId,
      title: podcast.collectionName,
      author: podcast.artistName,
      imageUrl: podcast.artworkUrl600 ?? podcast.artworkUrl100 ?? '',
      // El lookup no trae descripcion; usePodcastDetail la completa desde el top 100.
      description: '',
    },
    // trackCount es el total de episodios del podcast, no los 20 que se piden.
    episodeCount: podcast.trackCount,
    episodes,
  };
}
