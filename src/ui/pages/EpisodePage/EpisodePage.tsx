import { Link, useParams } from 'react-router';

import { AudioPlayer } from '@/ui/components/AudioPlayer/AudioPlayer';
import { Card } from '@/ui/components/Card/Card';
import { RichText } from '@/ui/components/RichText/RichText';
import { usePodcastOutletContext } from '@/ui/layouts/PodcastLayout/podcastOutletContext';

import styles from './EpisodePage.module.css';

/**
 * El episodio sale del detalle que PodcastLayout ya cargo: la API de iTunes no tiene un
 * endpoint para un episodio suelto.
 */
export function EpisodePage() {
  const { episodeId } = useParams();
  const { podcast, episodes } = usePodcastOutletContext();
  const episode = episodes.find(({ id }) => id === episodeId);

  if (!episode) {
    return (
      <Card>
        <p role="alert" className={styles.message}>
          This episode is not among the latest episodes of {podcast.title}.{' '}
          <Link to={`/podcast/${podcast.id}`}>See all episodes</Link>
        </p>
      </Card>
    );
  }

  return (
    <Card className={styles.episode}>
      <h1 className={styles.title}>{episode.title}</h1>
      {episode.description !== '' && <RichText text={episode.description} />}
      {/* La key reinicia el reproductor al cambiar de episodio en lugar de conservar su estado. */}
      <AudioPlayer key={episode.id} src={episode.audioUrl} title={episode.title} />
    </Card>
  );
}
