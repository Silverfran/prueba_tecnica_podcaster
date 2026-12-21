/** Modelo de dominio: lo que la app necesita, desacoplado de la forma de la API de iTunes. */
export interface Podcast {
  id: string;
  title: string;
  author: string;
  imageUrl: string;
  description: string;
}
