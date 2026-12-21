import type { Podcast } from '@/domain/models/Podcast';

import { PodcastCard } from '../PodcastCard/PodcastCard';

import styles from './PodcastGrid.module.css';

interface Props {
  podcasts: readonly Podcast[];
}

export function PodcastGrid({ podcasts }: Props) {
  if (podcasts.length === 0) {
    return <p className={styles.empty}>No podcasts match your search.</p>;
  }

  return (
    <ul className={styles.grid}>
      {podcasts.map((podcast) => (
        <li key={podcast.id} className={styles.item}>
          <PodcastCard podcast={podcast} />
        </li>
      ))}
    </ul>
  );
}
