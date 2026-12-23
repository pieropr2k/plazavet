import { menu, socials, locations, mapSearch, waLink } from '../data.js';
import Icon from './Icon.jsx';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-in">
          <div className="foot-brand">
            <a className="logo" href="#inicio" aria-label="PlazaVet, volver al inicio">
              <img src="/assets/isotipo-blanco.png" alt="" width="66" height="60" />
              <img src="/assets/wordmark-blanco.png" alt="" width="174" height="50" />
            </a>
            <p className="foot-motto">Seguros como en casa.</p>
            <p>Clínica veterinaria con emergencias 24 horas, todos los días.</p>
            <ul className="social" aria-label="Redes sociales">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`PlazaVet en ${s.name}`}>
                    <Icon name={s.icon} size={20} />
                  </a>
                </li>
              ))}
              <li>
                <a href={waLink('Hola PlazaVet, quiero información')} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">
                  <Icon name="whatsapp" size={20} />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Menú del pie de página">
            <h2 className="foot-h">Navegación</h2>
            <ul className="foot-list">
              {menu.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="foot-h">Sedes</h2>
            <ul className="foot-list foot-sedes">
              {locations.map((l) => (
                <li key={l.id}>
                  <Icon name="pin" size={18} />
                  <span>
                    <span className="foot-sede">
                      Sede {l.name}
                      {l.tag && <small className="foot-tag">{l.tag}</small>}
                    </span>
                    <a className="foot-addr" href={mapSearch(l.pin)} target="_blank" rel="noopener noreferrer">
                      {l.address}
                    </a>
                    <span className="foot-tels">
                      {l.phones.map((p) => (
                        <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>
                      ))}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <small>© {new Date().getFullYear()} PlazaVet. Todos los derechos reservados.</small>
          <small className="foot-legal">
            <a href="#">Términos</a>
            <a href="#">Libro de Reclamaciones</a>
            <span>VGN S.A.C. · RUC 20601608571</span>
          </small>
        </div>
      </div>
    </footer>
  );
}
