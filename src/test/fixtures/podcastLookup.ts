import type {
  EpisodeLookupResultDto,
  PodcastLookupResponseDto,
  PodcastLookupResultDto,
} from '@/infrastructure/api/itunesTypes';

export const SONG_EXPLODER_ID = '2';

const podcastResult: PodcastLookupResultDto = {
  wrapperType: 'track',
  kind: 'podcast',
  collectionId: 2,
  collectionName: 'Song Exploder',
  artistName: 'Song Exploder',
  artworkUrl600: 'https://example.com/2/600.jpg',
  trackCount: 66,
};

function episode(
  trackId: number,
  trackName: string,
  releaseDate: string,
  extra: Partial<EpisodeLookupResultDto> = {},
): EpisodeLookupResultDto {
  return {
    wrapperType: 'podcastEpisode',
    kind: 'podcast-episode',
    trackId,
    collectionId: 2,
    trackName,
    releaseDate,
    trackTimeMillis: 843_000,
    description: `<p>About <b>${trackName}</b></p>`,
    episodeUrl: `https://example.com/2/${String(trackId)}.mp3`,
    ...extra,
  };
}

/** Respuesta de lookup: primero el podcast y despues episodios, a proposito fuera de orden por fecha. */
export const podcastLookupFixture: PodcastLookupResponseDto = {
  resultCount: 4,
  results: [
    podcastResult,
    episode(101, 'Wilco - Magnetized', '2015-12-03T08:00:00Z'),
    episode(102, 'KT Tunstall - Suddenly I See', '2016-03-01T08:00:00Z', {
      trackTimeMillis: 3_723_000,
    }),
    // Descripcion con HTML peligroso a proposito, para comprobar el saneado.
    episode(103, 'Clipping - Work Work', '2016-02-18T08:00:00Z', {
      trackTimeMillis: undefined,
      description:
        'Plain text,\nwith a line break. <script>alert(1)</script>' +
        '<img src="x" onerror="alert(1)"><a href="https://example.com">Sponsor</a>',
    }),
  ],
};

/** Lo que responde iTunes para un id que no existe. */
export const emptyLookupFixture: PodcastLookupResponseDto = { resultCount: 0, results: [] };
