const navigationLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Estudio", href: "#estudio" },
  { label: "Contacto", href: "#contacto" },
];

// Navegación principal. El menú móvil se controla desde App.jsx.
export default function Navbar({ isMenuOpen, setIsMenuOpen, onNavigate }) {
  return (
    <header className="site-header">
      <div className="container navbar">
        <a className="brand-link" href="#inicio" aria-label="Rivelle, ir al inicio" onClick={onNavigate}>
          <img
            className="brand-wordmark"
            src="/images/rivelle-wordmark.webp"
            alt="Rivelle"
          />
        </a>

        <button
          className={`menu-toggle ${isMenuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
          aria-controls="navigation-menu"
          onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
        >
          <span />
          <span />
        </button>

        <nav
          id="navigation-menu"
          className={`navigation-menu ${isMenuOpen ? "is-open" : ""}`}
          aria-label="Navegación principal"
        >
          {navigationLinks.map((navigationLink) => (
            <a
              key={navigationLink.href}
              href={navigationLink.href}
              onClick={onNavigate}
            >
              {navigationLink.label}
            </a>
          ))}
          <a className="navigation-cta" href="#contacto" onClick={onNavigate}>
            Hablemos <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
