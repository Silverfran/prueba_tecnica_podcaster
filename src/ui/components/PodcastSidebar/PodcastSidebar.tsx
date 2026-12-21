import { Link } from 'react-router';

import type { Podcast } from '@/domain/models/Podcast';

import { Card } from '../Card/Card';

import styles from './PodcastSidebar.module.css';

interface Props {
  podcast: Podcast;
}

/**
 * Compartida por las vistas de podcast y de episodio. Imagen, titulo y autor enlazan al
 * detalle del podcast, como pide el enunciado para la vista de episodio.
 */
export function PodcastSidebar({ podcast }: Props) {
  const podcastPath = `/podcast/${podcast.id}`;

  return (
    <aside aria-label="Podcast">
      <Card className={styles.sidebar}>
        {/* Fuera del orden de tabulacion: el titulo de abajo ya ofrece el mismo enlace. */}
        <Link to={podcastPath} className={styles.imageLink} tabIndex={-1} aria-hidden="true">
          <img src={podcast.imageUrl} alt="" width={180} height={180} className={styles.image} />
        </Link>

        <div className={styles.section}>
          <Link to={podcastPath} className={styles.title}>
            {podcast.title}
          </Link>
          <Link to={podcastPath} className={styles.author}>
            by {podcast.author}
          </Link>
        </div>

        {podcast.description !== '' && (
          <div className={styles.section}>
            <p className={styles.descriptionLabel}>Description:</p>
            <p className={styles.description}>{podcast.description}</p>
          </div>
        )}
      </Card>
    </aside>
  );
}
