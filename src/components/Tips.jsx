import { tips, INSTAGRAM } from '../data.js';
import Icon from './Icon.jsx';
import WaButton from './WaButton.jsx';

// URL de una publicación o reel → URL de su versión incrustable.
const embedUrl = (url) => `${url.replace(/\/?$/, '/')}embed/`;
const isReel = (url) => url.includes('/reel/');

export default function Tips() {
  return (
    <section className="sec" aria-labelledby="t-con">
      <div className="wrap">
        <div className="rv">
          <p className="eyebrow">Consejos de salud</p>
          <h2 id="t-con">Cuida mejor a tu mascota</h2>
          <p className="lead">
            Lo que compartimos en{' '}
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@plazavet</a> sobre la salud de perros y gatos.
          </p>
          <p className="tips-hint" aria-hidden="true">Desliza para ver más <Icon name="arrow" size={16} /></p>
        </div>

        <div className="tips">
          {tips.map((t, i) => (
            <article className="card tip rv" key={t.title} aria-labelledby={`tip-${i}`}>
              <header className="tip-head">
                <div className="tip-tags">
                  <span className="tip-tag">{t.pets}</span>
                  <span className="tip-tag fmt">{isReel(t.url) ? 'Video' : 'Carrusel'}</span>
                </div>
                <h3 id={`tip-${i}`}>{t.title}</h3>
                <p>{t.text}</p>
              </header>

              <div className="tip-frame">
                <iframe
                  src={embedUrl(t.url)}
                  title={`Publicación de Instagram de PlazaVet: ${t.title}`}
                  loading="lazy"
                  scrolling="no"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="tip-foot">
                <a className="tip-link" href={t.url} target="_blank" rel="noopener noreferrer">
                  <Icon name="instagram" size={18} /> Ver en Instagram
                </a>
                <WaButton className="tip-link ask" message={`Hola PlazaVet, tengo una consulta sobre ${t.title.toLowerCase()}`}>
                  Consultar
                </WaButton>
              </div>
            </article>
          ))}
        </div>

        <div className="tips-cta rv">
          <p>¿Notas algo raro en tu mascota? Te orientamos por WhatsApp.</p>
          <WaButton message="Hola PlazaVet, quiero consultar por un síntoma de mi mascota">
            Escríbenos por WhatsApp
          </WaButton>
        </div>
      </div>
    </section>
  );
}
