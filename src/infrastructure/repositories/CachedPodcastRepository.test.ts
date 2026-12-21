import { describe, expect, it, vi } from 'vitest';

import type { Podcast } from '@/domain/models/Podcast';
import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

import { ONE_DAY_MS } from '../cache/Cache';
import { LocalStorageCache } from '../cache/LocalStorageCache';

import { CachedPodcastRepository } from './CachedPodcastRepository';

const podcasts: Podcast[] = [
  { id: '1', title: 'Song Exploder', author: 'Song Exploder', imageUrl: '', description: '' },
];

function setup() {
  let now = 0;
  const inner = { getTopPodcasts: vi.fn().mockResolvedValue(podcasts) } satisfies PodcastRepository;
  const cache = new LocalStorageCache({ ttlMs: ONE_DAY_MS, now: () => now });
  const repository = new CachedPodcastRepository(inner, cache);
  const advance = (ms: number) => {
    now += ms;
  };
  return { inner, repository, advance };
}

describe('CachedPodcastRepository', () => {
  it('requests the top podcasts once and serves them from cache for a day', async () => {
    const { inner, repository, advance } = setup();

    await expect(repository.getTopPodcasts()).resolves.toEqual(podcasts);
    advance(ONE_DAY_MS - 1);
    await expect(repository.getTopPodcasts()).resolves.toEqual(podcasts);

    expect(inner.getTopPodcasts).toHaveBeenCalledTimes(1);
  });

  it('requests them again once the cached copy is older than a day', async () => {
    const { inner, repository, advance } = setup();

    await repository.getTopPodcasts();
    advance(ONE_DAY_MS + 1);
    await repository.getTopPodcasts();

    expect(inner.getTopPodcasts).toHaveBeenCalledTimes(2);
  });

  it('shares one request between concurrent calls', async () => {
    const { inner, repository } = setup();

    await Promise.all([repository.getTopPodcasts(), repository.getTopPodcasts()]);

    expect(inner.getTopPodcasts).toHaveBeenCalledTimes(1);
  });

  it('does not cache failures', async () => {
    const { inner, repository } = setup();
    inner.getTopPodcasts.mockRejectedValueOnce(new Error('network down'));

    await expect(repository.getTopPodcasts()).rejects.toThrow('network down');
    await expect(repository.getTopPodcasts()).resolves.toEqual(podcasts);
  });
});
