import { locations } from '../data.js';
import Icon from './Icon.jsx';

// Tarjeta de teléfonos que monta sobre el borde inferior del hero.
export default function PhoneBand() {
  return (
    <section className="band" aria-label="Teléfonos de nuestras sedes">
      <div className="wrap">
        <ul className="band-card">
          {locations.map((l, i) => (
            <li key={l.id} className={i === 0 ? 'band-24' : undefined}>
              <span className="band-ico"><Icon name={i === 0 ? 'clock' : 'phone'} size={20} /></span>
              <div>
                <small>
                  Sede {l.name}
                  {l.tag && <span className="band-tag">{l.tag}</span>}
                </small>
                <span className="band-nums">
                  {l.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>
                  ))}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
