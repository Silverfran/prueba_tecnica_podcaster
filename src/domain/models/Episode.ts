export interface Episode {
  id: string;
  podcastId: string;
  title: string;
  /** Fecha en formato ISO 8601. */
  publishedAt: string;
  /** `null` cuando la fuente no informa la duracion. */
  durationMs: number | null;
  /** Puede contener HTML: se sanea antes de mostrarlo. */
  description: string;
  audioUrl: string;
}
