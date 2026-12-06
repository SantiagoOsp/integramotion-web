import Reveal from './Reveal';
import { VIDEO_URL, youtubeId } from '../../data/video';

/* Video final del proyecto. No se muestra mientras VIDEO_URL esté vacío. */
export default function VideoBand() {
  const id = youtubeId(VIDEO_URL);
  if (!id) return null;

  return (
    <section className="v-section v-section--alt" aria-labelledby="video-title">
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <h2 id="video-title" className="v-h2">La integración, funcionando</h2>
            <p className="v-lead">PLC, gemelo digital, celda robotizada, SCADA y MES en tres portátiles.</p>
          </div>
          <a href={VIDEO_URL} target="_blank" rel="noreferrer" className="v-btn v-btn--ghost">Ver en YouTube</a>
        </Reveal>
        <div className="cs-video__frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
            title="Video final del proyecto IntegraMotion"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
