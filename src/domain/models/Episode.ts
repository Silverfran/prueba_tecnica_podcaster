export interface Episode {
  id: string;
  podcastId: string;
  title: string;
  /** Fecha en formato ISO 8601. */
  publishedAt: string;
  durationMs: number;
  /** Puede contener HTML: se sanea antes de mostrarlo. */
  description: string;
  audioUrl: string;
}
