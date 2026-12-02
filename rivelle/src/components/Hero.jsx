// Presentación inicial del estudio: prioriza el mensaje y la tipografía.
export default function Hero() {
  return (
    <section className="hero-section" id="inicio">
      <div className="container hero-content">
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
            <a className="text-link" href="#contacto">
              Hablemos
            </a>
          </div>
        </div>

        <div className="hero-index" aria-hidden="true">
          <span>RIVELLE DIGITAL STUDIO</span>
          <span>01 — 06</span>
        </div>
      </div>
    </section>
  );
}
