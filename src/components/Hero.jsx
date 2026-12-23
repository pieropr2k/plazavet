import { locations, mapDirections, FOUNDED } from '../data.js';
import WaButton from './WaButton.jsx';
import Icon from './Icon.jsx';

const trust = [
  `${locations.length} sedes en Surco`,
  `Desde ${FOUNDED.year}`,
  'Quirófano propio',
];

export default function Hero() {
  return (
    <section className="hero" aria-label="Inicio">
      <div className="hero-bg" aria-hidden="true">
        <img src="/assets/hero.webp" alt="" width="768" height="670" fetchPriority="high" />
        <div className="hero-shade"></div>
      </div>
      <div className="hero-in">
        <span className="chip chip-live">Abierto ahora - 24 horas</span>
        <h1>
          Emergencias 24 horas. <span className="hero-accent">Seguros como en casa.</span>
        </h1>
        <p>Cuidamos a perros y gatos en Santiago de Surco, Lima, de día y de noche.</p>
        <div className="row hero-ctas">
          <WaButton message="Hola PlazaVet, quiero información">Escríbenos por WhatsApp</WaButton>
          <a className="btn bs bw" href={mapDirections(locations[0].pin)} target="_blank" rel="noopener noreferrer">
            <Icon name="pin" size={20} /> Cómo llegar
          </a>
        </div>
        <ul className="hero-trust">
          {trust.map((t) => (
            <li key={t}><Icon name="check" size={16} /> {t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
