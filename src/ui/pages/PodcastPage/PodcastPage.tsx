import { useParams } from 'react-router';

export function PodcastPage() {
  const { podcastId } = useParams();
  return <h1>Podcast {podcastId}</h1>;
}
