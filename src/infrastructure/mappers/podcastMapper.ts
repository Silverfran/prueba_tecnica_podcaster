import type { Podcast } from '@/domain/models/Podcast';

import type { TopPodcastEntryDto } from '../api/itunesTypes';

/** Elige la imagen mas grande del feed, que ofrece versiones de 55, 60 y 170 px. */
function pickLargestImage(images: TopPodcastEntryDto['im:image']): string {
  const largest = images.reduce<TopPodcastEntryDto['im:image'][number] | undefined>(
    (best, image) =>
      !best || Number(image.attributes.height) > Number(best.attributes.height) ? image : best,
    undefined,
  );
  return largest?.label ?? '';
}

export function mapTopPodcastEntry(entry: TopPodcastEntryDto): Podcast {
  return {
    id: entry.id.attributes['im:id'],
    title: entry['im:name'].label,
    author: entry['im:artist'].label,
    imageUrl: pickLargestImage(entry['im:image']),
    description: entry.summary?.label ?? '',
  };
}
