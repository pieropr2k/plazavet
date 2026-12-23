import { plans, planPerks } from '../data.js';
import Icon from './Icon.jsx';
import WaButton from './WaButton.jsx';

export default function Plans() {
  return (
    <section className="sec" id="planes" aria-labelledby="t-pl">
      <div className="wrap">
        <div className="rv">
          <p className="eyebrow">Planes de salud</p>
          <h2 id="t-pl">Un plan para cada etapa de tu mascota</h2>
          <p className="lead">Prevenir cuesta menos que curar. Elige el plan que mejor se adapta a tu mascota.</p>
        </div>

        <div className="perks rv">
          <p className="perks-h">Todos los planes incluyen</p>
          <ul>
            {planPerks.map((p) => (
              <li key={p.title}>
                <span className="perk-ico"><Icon name={p.icon} size={22} /></span>
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="plans">
          {plans.map((p) => (
            <article className={`plan rv${p.hi ? ' plan-hi' : ''}`} key={p.name} aria-labelledby={`plan-${p.name}`}>
              {p.badge && <span className="plan-badge">{p.badge}</span>}
              <div className="plan-top">
                <span className="plan-ico"><Icon name={p.icon} /></span>
                <div>
                  <span className="plan-kicker">Plan</span>
                  <h3 id={`plan-${p.name}`}>{p.name}</h3>
                </div>
              </div>
              <p className="plan-tag">{p.tagline}</p>
              <ul className="plan-list">
                {p.items.map((i) => (
                  <li key={i}>
                    <span className="pkg-check"><Icon name="check" size={14} /></span>
                    {i}
                  </li>
                ))}
              </ul>
              <WaButton
                className={`btn ${p.hi ? 'bw' : 'bp'}`}
                message={`Hola PlazaVet, quiero el Plan ${p.name}. ¿Cuál es el precio?`}
              >
                Quiero el plan {p.name}
              </WaButton>
            </article>
          ))}
        </div>

        <div className="plans-help rv">
          <p>
            <strong>¿No sabes cuál elegir?</strong>
            Cuéntanos la edad y la salud de tu mascota y te recomendamos un plan.
          </p>
          <WaButton className="btn bs" message="Hola PlazaVet, ¿qué plan de salud me recomiendan para mi mascota?">
            Te ayudamos por WhatsApp
          </WaButton>
        </div>
      </div>
    </section>
  );
}
