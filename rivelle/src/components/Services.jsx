import Icon from "./Icon.jsx";

const services = [
  {
    id: "web",
    title: "Diseño y desarrollo web",
    description: "Sitios web y experiencias digitales claras, atractivas y adaptadas a cada dispositivo.",
    tags: ["Sitios institucionales", "Landing pages", "Diseño responsive"],
    icon: "web",
  },
  {
    id: "backend",
    title: "Backend y soluciones a medida",
    description: "Herramientas funcionales, APIs e integraciones pensadas para resolver necesidades concretas.",
    tags: ["APIs", "Sistemas personalizados", "Integraciones"],
    icon: "code",
  },
  {
    id: "data",
    title: "Bases de datos y soluciones de datos",
    description: "Información organizada, consultas eficientes y bases de datos diseñadas para trabajar mejor.",
    tags: ["PostgreSQL", "SQL", "Modelado y reportes"],
    icon: "database",
  },
];

// Presenta las tres áreas de servicio con iconografía SVG consistente.
export default function Services() {
  return (
    <section className="section section-blush" id="servicios">
      <div className="container">
        <div className="section-heading services-heading">
          <div className="section-label"><span className="eyebrow">Qué hacemos</span></div>
          <h2>Ideas que toman forma.</h2>
          <p>Diseño, desarrollo y tecnología para acompañar cada etapa de un proyecto digital.</p>
        </div>

        <div className="services-list reveal-stagger">
          {services.map((service) => (
            <article className="service-row" key={service.id}>
              <div className="service-icon" aria-hidden="true"><Icon name={service.icon} /></div>
              <div className="service-main">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-tags" aria-label="Incluye">
                  {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
              <a className="service-arrow" href="#contacto" aria-label={`Consultar por ${service.title}`}>
                <Icon name="arrow" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
