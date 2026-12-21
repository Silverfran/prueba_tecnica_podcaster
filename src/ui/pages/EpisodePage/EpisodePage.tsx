import { useParams } from 'react-router';

export function EpisodePage() {
  const { podcastId, episodeId } = useParams();
  return (
    <h1>
      Episode {episodeId} of podcast {podcastId}
    </h1>
  );
}
