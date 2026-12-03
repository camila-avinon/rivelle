// Presentación inicial: el mensaje y una composición gráfica sutil comparten protagonismo.
export default function Hero() {
  return (
    <section className="hero-section" id="inicio">
      <div className="container hero-content">
        <div className="hero-orbit" aria-hidden="true">
          <span className="hero-orbit-ring" />
          <span className="hero-orbit-dot" />
          <span className="hero-orbit-monogram">R.</span>
          <span className="hero-orbit-caption">DESIGN · TECHNOLOGY</span>
        </div>

        <p className="eyebrow hero-eyebrow">
          <span className="eyebrow-line" />
          Estudio digital independiente
        </p>

        <h1>
          Diseño que conecta.
          <br />
          <span>Tecnología que transforma.</span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            Creamos experiencias web y soluciones digitales combinando diseño,
            funcionalidad y tecnología.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">
              Conocé nuestro trabajo <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#contacto">Hablemos</a>
          </div>
        </div>
      </div>
    </section>
  );
}
