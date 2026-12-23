import { services, EMERGENCY_PHONE } from '../data.js';
import WaButton from './WaButton.jsx';
import Icon from './Icon.jsx';

const msg = (title) => `Hola PlazaVet, quiero información sobre ${title}`;

export default function Services() {
  const [featured, ...rest] = services;

  return (
    <section className="sec" id="servicios" aria-labelledby="t-serv">
      <div className="wrap">
        <div className="rv">
          <p className="eyebrow">Servicios</p>
          <h2 id="t-serv">Todo para tu mascota, en un solo lugar</h2>
          <p className="lead">Atención veterinaria completa para perros y gatos en Santiago de Surco.</p>
        </div>

        <ul className="svc-grid" role="list">
          <li className="svc-hero rv">
            <div className="svc-ico"><Icon name={featured.icon} size={28} /></div>
            <div>
              <span className="live">Abierto ahora · 24/7</span>
              <h3>{featured.title}</h3>
              <p>{featured.text}</p>
            </div>
            <div className="row">
              <a className="btn bp" href={`tel:+51${EMERGENCY_PHONE.replace(/\s/g, '')}`}>
                <Icon name="phone" size={20} /> Llamar {EMERGENCY_PHONE}
              </a>
              <WaButton className="btn bw" message={msg(featured.title)}>WhatsApp</WaButton>
            </div>
          </li>

          {rest.map((s) => (
            <li className="svc rv" key={s.title}>
              <div className="svc-ico"><Icon name={s.icon} /></div>
              <div className="svc-body">
                {s.badge && <span className="tag">{s.badge}</span>}
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <WaButton className="svc-link" message={msg(s.title)}>
                  Consultar por WhatsApp
                </WaButton>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
