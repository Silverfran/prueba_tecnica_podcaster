import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

import type { Podcast } from '@/domain/models/Podcast';
import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';
import { fakeRepository } from '@/test/fakeRepository';

import { PodcastRepositoryContext } from '../context/PodcastRepositoryContext';

import { useTopPodcasts } from './useTopPodcasts';

const podcasts: Podcast[] = [
  { id: '1', title: 'Song Exploder', author: 'Song Exploder', imageUrl: '', description: '' },
];

function renderWithRepository(repository: PodcastRepository) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <PodcastRepositoryContext value={repository}>{children}</PodcastRepositoryContext>
  );
  return renderHook(() => useTopPodcasts(), { wrapper });
}

describe('useTopPodcasts', () => {
  it('starts loading and then exposes the podcasts', async () => {
    const { result } = renderWithRepository(
      fakeRepository({ getTopPodcasts: () => Promise.resolve(podcasts) }),
    );

    expect(result.current).toEqual({ status: 'loading' });
    await waitFor(() => {
      expect(result.current).toEqual({ status: 'success', data: podcasts });
    });
  });

  it('exposes the error and logs it to the console', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const failure = new Error('network down');

    const { result } = renderWithRepository(
      fakeRepository({ getTopPodcasts: () => Promise.reject(failure) }),
    );

    await waitFor(() => {
      expect(result.current).toEqual({ status: 'error', error: failure });
    });
    expect(consoleError).toHaveBeenCalledWith(failure);
  });

  it('fails loudly when used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => renderHook(() => useTopPodcasts())).toThrow(/PodcastRepositoryProvider/);
  });
});
