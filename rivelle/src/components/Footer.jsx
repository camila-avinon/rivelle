// Pie de página con marca y accesos rápidos.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <img src="/images/rivelle-wordmark.webp" alt="Rivelle" />
          <p>Design meets technology.</p>
        </div>

        <div className="footer-navigation">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="footer-location">
          <span className="eyebrow">Estudio digital independiente</span>
          <span>Argentina · Trabajamos online</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Rivelle Digital Studio</span>
        <a href="#inicio">Volver arriba ↑</a>
      </div>
    </footer>
  );
}
