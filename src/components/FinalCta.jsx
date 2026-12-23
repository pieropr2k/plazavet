import WaButton from './WaButton.jsx';

export default function FinalCta() {
  return (
    <section className="sec" aria-labelledby="t-cta">
      <div className="wrap">
        <div className="cta rv">
          <h2 id="t-cta">Tu mascota no puede esperar. Escríbenos ahora.</h2>
          <p>Atendemos emergencias las 24 horas, todos los días.</p>
          <WaButton style={{ background: '#FFFFFF', color: '#E0007A' }} message="Hola PlazaVet, necesito atención">
            Escríbenos por WhatsApp
          </WaButton>
        </div>
      </div>
    </section>
  );
}
