import { differentiators } from '../data.js';
import Icon from './Icon.jsx';
import WaButton from './WaButton.jsx';

export default function Differentiators() {
  return (
    <section className="sec alt" aria-labelledby="t-dif">
      <div className="wrap why">
        <figure className="why-photo rv">
          <img
            src="/assets/veterinario.webp"
            alt="Veterinario de PlazaVet junto a un perro en la clínica"
            width="900"
            height="900"
            loading="lazy"
          />
          <span className="why-chip">Abierto 24 horas</span>
        </figure>

        <div>
          <div className="rv">
            <p className="eyebrow">Por qué PlazaVet</p>
            <h2 id="t-dif">Lo que nos distingue</h2>
            <p className="lead">Todo lo que tu mascota necesita, en una sola clínica y a cualquier hora.</p>
          </div>
          <ul className="why-list">
            {differentiators.map((d) => (
              <li className="why-item rv" key={d.title}>
                <div className="svc-ico"><Icon name={d.icon} /></div>
                <div>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <WaButton message="Hola PlazaVet, quiero información">Escríbenos por WhatsApp</WaButton>
        </div>
      </div>
    </section>
  );
}
