import { useState } from 'react';
import { reviews, GOOGLE_REVIEWS } from '../data.js';
import Icon from './Icon.jsx';

function GoogleG({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.57-5.17 3.57-8.81z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.28a12 12 0 0 0 0 10.78l4.01-3.1z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.28 6.61l4.01 3.1C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  );
}

function Avatar({ r, hidden }) {
  const img = <img src={`/assets/reviews/${r.photo}.webp`} alt="" width="48" height="48" loading="lazy" />;
  return r.profile ? (
    <a className="rev-avatar" tabIndex={hidden ? -1 : undefined} href={r.profile} target="_blank" rel="noopener noreferrer" aria-label={`Ver perfil de ${r.name} en Google`}>
      {img}
    </a>
  ) : (
    <span className="rev-avatar">{img}</span>
  );
}

function Card({ r, hidden }) {
  return (
    <li className="rev-item" aria-hidden={hidden || undefined}>
      <figure className="rev">
        <blockquote>{r.text}</blockquote>
        <figcaption>
          <Avatar r={r} hidden={hidden} />
          <span>
            <span className="rev-name">{r.name}</span>
            <span className="rev-meta">{r.meta}</span>
          </span>
          <span className="rev-g"><GoogleG size={18} /></span>
        </figcaption>
      </figure>
    </li>
  );
}

export default function Reviews() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="sec alt" aria-labelledby="t-res">
      <div className="wrap">
        <div className="rev-top rv">
          <div>
            <p className="eyebrow">Reseñas</p>
            <h2 id="t-res">Lo que dicen nuestros clientes</h2>
            <p className="rev-src"><GoogleG /> Opiniones reales publicadas en Google</p>
          </div>
          <div className="row">
            <button
              type="button"
              className="rev-toggle"
              aria-pressed={paused}
              aria-label={paused ? 'Reanudar reseñas' : 'Pausar reseñas'}
              onClick={() => setPaused((p) => !p)}
            >
              <Icon name={paused ? 'play' : 'pause'} size={18} />
            </button>
            <a className="btn bs" href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer">
              Ver todas en Google <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Cinta infinita: la lista va dos veces; la copia se oculta a lectores de pantalla. */}
      <div className={`marquee${paused ? ' paused' : ''}`} role="region" aria-label="Reseñas de clientes">
        <ul className="marquee-track" role="list">
          {reviews.map((r) => <Card r={r} key={r.name} />)}
          {reviews.map((r) => <Card r={r} key={`copy-${r.name}`} hidden />)}
        </ul>
      </div>
    </section>
  );
}
