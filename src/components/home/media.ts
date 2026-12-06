/*
 * Fotografías del sitio.
 * Se guardan en public/images y se descargan con el script
 * descargar-imagenes.ps1 (fotos libres de Unsplash).
 * Si una imagen falta, la sección muestra un fondo azul
 * oscuro y sigue funcionando.
 */

const base = import.meta.env.BASE_URL;

export const photo = (name: string) => `${base}images/${name}`;

export const photos = {
  hero: photo('hero-proceso.jpg'),
  tanks: photo('planta-tanques.jpg'),
  robots: photo('robots-linea.jpg'),
  robotCell: photo('robot-celda.jpg'),
  controlRoom: photo('sala-control.jpg'),
  gauges: photo('tablero-instrumentos.jpg'),
  cheese: photo('quesos.jpg'),
  line: photo('linea-proceso.jpg'),
  team: photo('equipo-ingenieria.jpg')
};
