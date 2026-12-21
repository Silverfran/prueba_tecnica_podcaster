// Formato del diseno (d/m/aaaa). En UTC para que la fecha no cambie segun la zona horaria.
const dateFormat = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "2016-03-01T08:00:00Z" se muestra como "1/3/2016". */
export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date);
}
