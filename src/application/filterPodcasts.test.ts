import { describe, expect, it } from 'vitest';

import type { Podcast } from '@/domain/models/Podcast';

import { filterPodcasts } from './filterPodcasts';

const podcast = (id: string, title: string, author: string): Podcast => ({
  id,
  title,
  author,
  imageUrl: '',
  description: '',
});

const podcasts = [
  podcast('1', 'All Songs Considered', 'NPR'),
  podcast('2', 'Clublife by Tiësto', 'Tiësto'),
  podcast('3', 'Song Exploder', 'Song Exploder'),
];

const ids = (list: Podcast[]) => list.map(({ id }) => id);

describe('filterPodcasts', () => {
  it('returns every podcast for an empty or blank query', () => {
    expect(ids(filterPodcasts(podcasts, '   '))).toEqual(['1', '2', '3']);
  });

  it('matches the title, ignoring case', () => {
    expect(ids(filterPodcasts(podcasts, 'SONG'))).toEqual(['1', '3']);
  });

  it('matches the author', () => {
    expect(ids(filterPodcasts(podcasts, 'npr'))).toEqual(['1']);
  });

  it('ignores accents in both directions', () => {
    expect(ids(filterPodcasts(podcasts, 'tiesto'))).toEqual(['2']);
    expect(ids(filterPodcasts(podcasts, 'Tiësto'))).toEqual(['2']);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterPodcasts(podcasts, 'jazz')).toEqual([]);
  });
});
