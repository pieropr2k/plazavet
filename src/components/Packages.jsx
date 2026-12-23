import { packages } from '../data.js';
import WaButton from './WaButton.jsx';
import Icon from './Icon.jsx';

export default function Packages() {
  return (
    <section className="sec alt" id="paquetes" aria-labelledby="t-paq">
      <div className="wrap">
        <div className="rv">
          <p className="eyebrow">Esterilización</p>
          <h2 id="t-paq">Paquetes todo incluido</h2>
          <p className="lead">Desde la consulta hasta el retiro de puntos, todo en un solo paquete y con quirófano propio.</p>
        </div>

        <div className="pkg-grid">
          {packages.map((p) => (
            <article className={`pkg rv${p.featured ? ' pkg-hi' : ''}`} key={p.name} aria-labelledby={`pkg-${p.name}`}>
              {p.featured && <span className="pkg-badge">Más completo</span>}
              <header className="pkg-head">
                <span className={`medal ${p.medal}`} aria-hidden="true" />
                <div>
                  <h3 id={`pkg-${p.name}`}>Paquete {p.name}</h3>
                  <p className="pkg-sub">{p.sub}</p>
                </div>
              </header>

              <div className="pkg-body">
                {p.groups.map((g) => (
                  <div className="pkg-group" key={g.phase}>
                    <p className="pkg-phase">{g.phase}</p>
                    <ul className="pkg-list">
                      {g.items.map((i) => (
                        <li key={i.t} className={i.plus ? 'plus' : undefined}>
                          <span className="pkg-check"><Icon name="check" size={14} /></span>
                          {i.t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="pkg-foot">
                <WaButton
                  className={`btn ${p.featured ? 'bp' : 'bs'}`}
                  message={`Hola PlazaVet, quiero el precio del Paquete ${p.name} de esterilización`}
                >
                  Consultar precio por WhatsApp
                </WaButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
