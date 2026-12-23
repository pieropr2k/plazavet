import { useEffect, useState } from 'react';
import { menu, locations } from '../data.js';
import WaButton from './WaButton.jsx';
import Icon from './Icon.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        document.querySelector('.burger')?.focus();
      }
    };
    // Con el menú abierto la página de fondo no hace scroll.
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Si se agranda la ventana a escritorio, se cierra el menú móvil.
  useEffect(() => {
    const mq = window.matchMedia('(min-width:1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <a className="logo" href="#inicio" aria-label="PlazaVet, inicio">
          <img src="/assets/isotipo.png" alt="" width="52" height="47" />
          <img src="/assets/wordmark.png" alt="" width="136" height="39" />
        </a>
        <nav
          id="nav-menu"
          className={`nav${open ? ' open' : ''}`}
          aria-label="Menú principal"
          onClick={(e) => { if (e.target.closest('a')) setOpen(false); }}
        >
          <ul className="menu">
            {menu.map(([id, label], i) => (
              <li key={id} style={{ '--i': i }}>
                <a href={`#${id}`}>
                  {label}
                  <span className="menu-chev"><Icon name="chevron" size={20} /></span>
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-extra">
            <WaButton className="btn bp" message="Hola PlazaVet, quiero escribirles">Escríbenos por WhatsApp</WaButton>
            <p>{locations.length} sedes en Santiago de Surco - Emergencias 24 h</p>
          </div>
        </nav>
        <WaButton className="btn bp bsm" message="Hola PlazaVet, quiero escribirles">
          <span><span className="cta-long">Escríbenos por </span>WhatsApp</span>
        </WaButton>
        <button
          className="burger"
          type="button"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
        </button>
      </div>
      <div className={`nav-backdrop${open ? ' on' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
    </header>
  );
}
