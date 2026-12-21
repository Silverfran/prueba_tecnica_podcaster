import type { Episode } from './Episode';
import type { Podcast } from './Podcast';

export interface PodcastDetail {
  podcast: Podcast;
  /** Total de episodios que tiene el podcast, no solo los que se obtuvieron. */
  episodeCount: number;
  /** Del mas reciente al mas antiguo. */
  episodes: Episode[];
}
