import { useState } from 'react';

import { useFilteredPodcasts } from '@/application/hooks/useFilteredPodcasts';
import { useTopPodcasts } from '@/application/hooks/useTopPodcasts';
import type { Podcast } from '@/domain/models/Podcast';
import { PodcastFilter } from '@/ui/components/PodcastFilter/PodcastFilter';
import { PodcastGrid } from '@/ui/components/PodcastGrid/PodcastGrid';

import styles from './HomePage.module.css';

// Referencia estable mientras carga, para que el filtro memoizado no se recalcule.
const NO_PODCASTS: readonly Podcast[] = [];

export function HomePage() {
  const topPodcasts = useTopPodcasts();
  const [query, setQuery] = useState('');
  const podcasts = topPodcasts.status === 'success' ? topPodcasts.data : NO_PODCASTS;
  const visiblePodcasts = useFilteredPodcasts(podcasts, query);

  return (
    <section className={styles.page} aria-busy={topPodcasts.status === 'loading'}>
      <h1 className="visually-hidden">Top music podcasts</h1>

      {topPodcasts.status === 'error' && (
        <p role="alert" className={styles.error}>
          The podcasts could not be loaded. Please try again later.
        </p>
      )}

      {topPodcasts.status === 'success' && (
        <>
          <PodcastFilter value={query} resultCount={visiblePodcasts.length} onChange={setQuery} />
          <PodcastGrid podcasts={visiblePodcasts} />
        </>
      )}
    </section>
  );
}
