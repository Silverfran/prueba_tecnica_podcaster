import type { TopPodcastEntryDto, TopPodcastsResponseDto } from '@/infrastructure/api/itunesTypes';

function entry(id: string, name: string, artist: string, summary?: string): TopPodcastEntryDto {
  return {
    'im:name': { label: name },
    'im:artist': { label: artist },
    'im:image': [
      { label: `https://example.com/${id}/55.png`, attributes: { height: '55' } },
      { label: `https://example.com/${id}/170.png`, attributes: { height: '170' } },
      { label: `https://example.com/${id}/60.png`, attributes: { height: '60' } },
    ],
    ...(summary === undefined ? {} : { summary: { label: summary } }),
    id: { label: `https://podcasts.apple.com/podcast/id${id}`, attributes: { 'im:id': id } },
  };
}

/** Recorte realista del feed de top podcasts; el tercero no trae descripcion a proposito. */
export const topPodcastsFixture: TopPodcastsResponseDto = {
  feed: {
    entry: [
      entry('1', 'All Songs Considered', 'NPR', 'New music from NPR.'),
      entry('2', 'Song Exploder', 'Song Exploder', 'Musicians take apart their songs.'),
      entry('3', 'Tiny Desk Concerts - Video', 'NPR'),
    ],
  },
};
