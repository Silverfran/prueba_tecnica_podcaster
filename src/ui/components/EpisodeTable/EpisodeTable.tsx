import { Link } from 'react-router';

import type { Episode } from '@/domain/models/Episode';
import { formatDate } from '@/ui/format/formatDate';
import { formatDuration } from '@/ui/format/formatDuration';

import { Card } from '../Card/Card';

import styles from './EpisodeTable.module.css';

interface Props {
  episodes: readonly Episode[];
}

export function EpisodeTable({ episodes }: Props) {
  return (
    <Card>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Title</th>
            <th scope="col" className={styles.date}>
              Date
            </th>
            <th scope="col" className={styles.duration}>
              Duration
            </th>
          </tr>
        </thead>
        <tbody>
          {episodes.map((episode) => (
            <tr key={episode.id}>
              <td>
                <Link
                  to={`/podcast/${episode.podcastId}/episode/${episode.id}`}
                  className={styles.link}
                >
                  {episode.title}
                </Link>
              </td>
              <td className={styles.date}>
                <time dateTime={episode.publishedAt}>{formatDate(episode.publishedAt)}</time>
              </td>
              <td className={styles.duration}>{formatDuration(episode.durationMs)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
