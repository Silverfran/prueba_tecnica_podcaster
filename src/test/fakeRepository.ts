import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

const notStubbed = (method: string) => () =>
  Promise.reject(new Error(`Fake repository: ${method} was called but not stubbed`));

/** Repositorio falso donde cada test solo define los metodos que le interesan. */
export function fakeRepository(overrides: Partial<PodcastRepository> = {}): PodcastRepository {
  return {
    getTopPodcasts: notStubbed('getTopPodcasts'),
    getPodcastDetail: notStubbed('getPodcastDetail'),
    ...overrides,
  };
}
