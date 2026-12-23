import { FOUNDED, yearsOpen } from '../data.js';
import Icon from './Icon.jsx';
import WaButton from './WaButton.jsx';

const highlights = [
  { icon: 'surgery', text: 'Quirófano propio con anestesia inhalatoria' },
  { icon: 'microscope', text: 'Laboratorio, rayos X y ecografía en la clínica' },
  { icon: 'stethoscope', text: 'Especialidades: neurología, oncología, cardiología y más' },
];

export default function About() {
  return (
    <section className="sec" id="nosotros" aria-labelledby="t-no">
      <div className="wrap about">
        <div className="about-text">
          <div className="rv">
            <p className="eyebrow">Nosotros</p>
            <h2 id="t-no">{yearsOpen()} años cuidando a tu familia peluda</h2>
            <p className="lead">
              Abrimos en {FOUNDED.year} en Santiago de Surco. Hoy atendemos a perros y gatos las 24 horas, con todo lo
              que necesitan en un solo lugar y con la calma de una casa.
            </p>
          </div>

          <blockquote className="about-motto rv">Seguros como en casa.</blockquote>

          <ul className="about-list">
            {highlights.map((h) => (
              <li className="rv" key={h.text}>
                <span className="about-ico"><Icon name={h.icon} size={20} /></span>
                {h.text}
              </li>
            ))}
          </ul>

          <div className="row rv">
            <WaButton message="Hola PlazaVet, quiero información">Escríbenos por WhatsApp</WaButton>
            <a className="btn bs" href="#ubicacion">Cómo llegar</a>
          </div>
        </div>

        <figure className="about-photo rv">
          <img
            src="/assets/nosotros-vet.webp"
            alt="Veterinario de PlazaVet cargando a un perrito blanco en la clínica"
            width="790"
            height="960"
            loading="lazy"
          />
          <figcaption className="about-badge">
            <small>Desde</small>
            <strong>{FOUNDED.year}</strong>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
