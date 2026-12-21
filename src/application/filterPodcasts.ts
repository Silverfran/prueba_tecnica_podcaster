import type { Podcast } from '@/domain/models/Podcast';

/** Minusculas y sin acentos: asi "Tiësto" coincide con "tiesto". */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

/** Devuelve los podcasts cuyo titulo o autor contiene el texto buscado. */
export function filterPodcasts(podcasts: readonly Podcast[], query: string): Podcast[] {
  const needle = normalize(query);
  if (needle === '') return [...podcasts];
  return podcasts.filter(
    (podcast) =>
      normalize(podcast.title).includes(needle) || normalize(podcast.author).includes(needle),
  );
}
