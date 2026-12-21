import type { Podcast } from '@/domain/models/Podcast';
import type { PodcastDetail } from '@/domain/models/PodcastDetail';

/**
 * El lookup de iTunes no trae la descripcion del podcast y el feed del top 100 si.
 * Se completa desde el feed cuando el podcast esta en el.
 */
export function withDescription(
  detail: PodcastDetail,
  topPodcasts: readonly Podcast[],
): PodcastDetail {
  if (detail.podcast.description !== '') return detail;
  const fromFeed = topPodcasts.find(({ id }) => id === detail.podcast.id);
  if (!fromFeed) return detail;
  return { ...detail, podcast: { ...detail.podcast, description: fromFeed.description } };
}
