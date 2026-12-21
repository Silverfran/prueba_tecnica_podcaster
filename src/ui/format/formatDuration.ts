const pad = (value: number) => String(value).padStart(2, '0');

/** 843000 se muestra como "14:03", 3723000 como "1:02:03" y una duracion desconocida como "-". */
export function formatDuration(durationMs: number | null): string {
  if (durationMs === null || durationMs < 0) return '-';
  const totalSeconds = Math.round(durationMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return hours > 0
    ? `${String(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(minutes)}:${pad(seconds)}`;
}
