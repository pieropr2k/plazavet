import { useState } from 'react';
import { locations, mapEmbed, mapDirections, mapSearch } from '../data.js';
import Icon from './Icon.jsx';
import WaButton from './WaButton.jsx';

export default function Location() {
  const [active, setActive] = useState(locations[0].id);
  const current = locations.find((l) => l.id === active);

  return (
    <section className="sec alt" id="ubicacion" aria-labelledby="t-ub">
      <div className="wrap loc">
        <div className="loc-side">
          <div className="rv">
            <p className="eyebrow">Ubicación</p>
            <h2 id="t-ub">Nuestras sedes en Santiago de Surco</h2>
            <p className="lead">Tenemos {locations.length} sedes. Elige una para ver su mapa.</p>
          </div>

          <ul className="loc-list" aria-label="Sedes">
            {locations.map((l) => {
              const on = l.id === active;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    className={`loc-card${on ? ' on' : ''}`}
                    aria-pressed={on}
                    aria-controls="loc-detail"
                    onClick={() => setActive(l.id)}
                  >
                    <span className="loc-pin"><Icon name="pin" size={20} /></span>
                    <span className="loc-txt">
                      <span className="loc-name">Sede {l.name}</span>
                      <span className="loc-addr">{l.address}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="loc-detail" id="loc-detail" aria-live="polite">
            <p className="loc-eyebrow">
              Sede {current.name}
              {current.tag && <span className="loc-tag">{current.tag}</span>}
            </p>
            <p className="loc-big">{current.address}</p>
            <ul className="loc-phones">
              {current.phones.map((p) => (
                <li key={p.tel}>
                  <Icon name="phone" size={16} /> Teléfono:{' '}
                  <a href={`tel:${p.tel}`}>{p.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="loc-btns">
            <a className="btn bn" href={mapDirections(current.pin)} target="_blank" rel="noopener noreferrer">
              Cómo llegar
            </a>
            <a className="btn bs" href={mapSearch(current.pin)} target="_blank" rel="noopener noreferrer">
              Ver en el mapa completo
            </a>
            <WaButton className="btn bp" message={`Hola PlazaVet, quiero información sobre la sede ${current.name}`}>
              Escríbenos por WhatsApp
            </WaButton>
          </div>
        </div>

        <div className="loc-map">
          <iframe
            key={current.id}
            title={`Mapa de la sede ${current.name}: ${current.address}`}
            src={mapEmbed(current.pin)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
