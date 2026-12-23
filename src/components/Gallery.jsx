import { gallery } from '../data.js';

export default function Gallery() {
  return (
    <section className="sec alt" id="trabajo" aria-labelledby="t-tr">
      <div className="wrap">
        <div className="rv">
          <p className="eyebrow">Nuestro trabajo</p>
          <h2 id="t-tr">Así cuidamos a tus mascotas</h2>
          <p className="lead">Fotos reales de nuestra clínica: quirófano, diagnóstico y recuperación.</p>
        </div>
        <ul className="gal" role="list">
          {gallery.map((g) => (
            <li className={`rv${g.big ? ' big' : ''}${g.wide ? ' wide' : ''}`} key={g.src}>
              <img src={`/assets/${g.src}.webp`} alt={g.alt} width={g.w} height={g.h} loading="lazy" />
              <span className="gal-cap" aria-hidden="true">{g.cap}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
