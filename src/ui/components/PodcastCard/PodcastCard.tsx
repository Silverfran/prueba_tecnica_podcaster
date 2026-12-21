import { Link } from 'react-router';

import type { Podcast } from '@/domain/models/Podcast';

import styles from './PodcastCard.module.css';

interface Props {
  podcast: Podcast;
}

export function PodcastCard({ podcast }: Props) {
  return (
    <Link to={`/podcast/${podcast.id}`} className={styles.card}>
      {/* Imagen decorativa: el titulo justo debajo ya nombra el podcast. */}
      <img
        src={podcast.imageUrl}
        alt=""
        width={100}
        height={100}
        loading="lazy"
        className={styles.image}
      />
      <span className={styles.title}>{podcast.title}</span>
      <span className={styles.author}>Author: {podcast.author}</span>
    </Link>
  );
}
