// Presenta la filosofía del estudio sin atribuirle una historia o un equipo ficticio.
export default function About() {
  return (
    <section className="section section-white" id="estudio">
      <div className="container about-layout">
        <div className="section-label">
          <span className="eyebrow">El estudio</span>
          <span className="about-label-mark" aria-hidden="true">✳</span>
        </div>

        <div className="about-copy">
          <h2>
            Buen diseño.
            <br />
            <span>Soluciones con sentido.</span>
          </h2>
          <div className="about-text-columns">
            <p>
              Creemos que las soluciones digitales tienen que ser tan
              cuidadas en su diseño como sólidas en su funcionamiento.
            </p>
            <p>
              En RIVELLE unimos diseño y desarrollo para crear sitios web,
              herramientas y experiencias digitales pensadas alrededor de
              cada necesidad.
            </p>
          </div>
          <div className="about-signature">
            <img src="/images/rivelle-monogram.webp" alt="" />
            <span>Design meets technology.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
