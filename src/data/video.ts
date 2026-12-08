/*
 * Video final del proyecto.
 * Cuando se publique en YouTube, pega aquí su enlace, por ejemplo:
 *   export const VIDEO_URL = 'https://www.youtube.com/watch?v=XXXXXXXXXXX';
 * Mientras esté vacío, el reproductor y el botón "Ver en YouTube" no se muestran.
 */
export const VIDEO_URL = 'https://youtu.be/Uxd5cF_pPRo';

/* Saca el id del video de cualquier enlace de YouTube */
export function youtubeId(url: string = VIDEO_URL): string | null {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}
