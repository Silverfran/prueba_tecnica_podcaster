import { Card } from '@/ui/components/Card/Card';
import { EpisodeTable } from '@/ui/components/EpisodeTable/EpisodeTable';
import { usePodcastOutletContext } from '@/ui/layouts/PodcastLayout/podcastOutletContext';

import styles from './PodcastPage.module.css';

export function PodcastPage() {
  const { episodeCount, episodes } = usePodcastOutletContext();

  return (
    <>
      <Card>
        <h1 className={styles.count}>Episodes: {episodeCount}</h1>
      </Card>
      <EpisodeTable episodes={episodes} />
    </>
  );
}
