import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

import type { PodcastDetail } from '@/domain/models/PodcastDetail';
import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';
import { fakeRepository } from '@/test/fakeRepository';

import { PodcastRepositoryContext } from '../context/PodcastRepositoryContext';

import { usePodcastDetail } from './usePodcastDetail';

const detail: PodcastDetail = {
  podcast: { id: '2', title: 'Song Exploder', author: 'Hrishi', imageUrl: '', description: '' },
  episodeCount: 66,
  episodes: [],
};

function renderWithRepository(repository: PodcastRepository) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <PodcastRepositoryContext value={repository}>{children}</PodcastRepositoryContext>
  );
  return renderHook(() => usePodcastDetail('2'), { wrapper });
}

describe('usePodcastDetail', () => {
  it('combines the detail with the description from the top podcasts', async () => {
    const repository = fakeRepository({
      getPodcastDetail: () => Promise.resolve(detail),
      getTopPodcasts: () => Promise.resolve([{ ...detail.podcast, description: 'Song stories' }]),
    });

    const { result } = renderWithRepository(repository);

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });
    expect(result.current).toMatchObject({
      data: { podcast: { description: 'Song stories' }, episodeCount: 66 },
    });
  });

  it('still shows the detail when the top podcasts cannot be loaded', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const repository = fakeRepository({
      getPodcastDetail: () => Promise.resolve(detail),
      getTopPodcasts: () => Promise.reject(new Error('feed down')),
    });

    const { result } = renderWithRepository(repository);

    await waitFor(() => {
      expect(result.current).toEqual({ status: 'success', data: detail });
    });
  });
});
