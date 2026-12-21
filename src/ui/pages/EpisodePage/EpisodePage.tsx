import { useParams } from 'react-router';

import { usePodcastOutletContext } from '@/ui/layouts/PodcastLayout/podcastOutletContext';

/** Provisional hasta construir la vista de episodio. */
export function EpisodePage() {
  const { episodeId } = useParams();
  const { podcast } = usePodcastOutletContext();
  return (
    <h1>
      Episode {episodeId} of {podcast.title}
    </h1>
  );
}
