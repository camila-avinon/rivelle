// Cierre de la página con una invitación directa a conversar.
export default function Contact() {
  return (
    <section className="section section-blush contact-section" id="contacto">
      <div className="container contact-layout">
        <div>
          <div className="section-label">
            <span className="section-number">05</span>
            <span className="eyebrow">Contacto</span>
          </div>
          <h2>
            ¿Tenés una idea
            <br />
            en mente?
            <br />
            <span>Hagámosla realidad.</span>
          </h2>
        </div>

        <div className="contact-aside">
          <p>
            Contanos un poco sobre tu proyecto. Nos interesa conocer qué
            necesitás y pensar juntos cómo llevarlo adelante.
          </p>
          {/* Reemplazar este enlace por el email profesional definitivo antes de publicar. */}
          <a className="button button-primary" href="#datos-de-contacto">
            Empezar una conversación <span aria-hidden="true">↗</span>
          </a>
          <span className="contact-placeholder" id="datos-de-contacto">
            El canal de contacto se configurará antes del lanzamiento.
          </span>
        </div>
      </div>
    </section>
  );
}
