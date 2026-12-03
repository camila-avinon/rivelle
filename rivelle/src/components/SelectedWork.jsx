import Icon from "./Icon.jsx";

const projects = [
  {
    id: "website",
    category: "Diseño y desarrollo web",
    title: "Sitio institucional",
    description: "Una presencia digital clara, cuidada y fácil de explorar.",
    className: "project-visual project-visual-editorial",
    visualLabel: "ESTUDIO BOTÁNICO",
    visualTitle: "Un espacio para crecer.",
    icon: "web",
  },
  {
    id: "booking",
    category: "Backend y soluciones a medida",
    title: "Gestión de turnos",
    description: "Una herramienta simple para organizar consultas y reservas.",
    className: "project-visual project-visual-dashboard",
    visualLabel: "PANEL DE GESTIÓN",
    visualTitle: "Todo en orden.",
    icon: "code",
  },
  {
    id: "analytics",
    category: "Bases de datos y soluciones de datos",
    title: "Datos y reportes",
    description: "Información estructurada para entender mejor cada negocio.",
    className: "project-visual project-visual-data",
    visualLabel: "DATA OVERVIEW",
    visualTitle: "Decisiones con información.",
    icon: "database",
  },
];

// Los bloques son conceptos visuales temporales, no trabajos de clientes ya realizados.
export default function SelectedWork() {
  return (
    <section className="section section-white" id="proyectos">
      <div className="container">
        <div className="section-heading work-heading">
          <div>
            <div className="section-label"><span className="eyebrow">Proyectos seleccionados</span></div>
            <h2>Ideas llevadas a la realidad.</h2>
          </div>
          <p>Una selección de conceptos que muestran cómo pensamos y construimos soluciones digitales.</p>
        </div>

        <div className="projects-grid reveal-stagger">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className={project.className}>
                <div className="project-mockup-top"><span>{project.visualLabel}</span><Icon name={project.icon} /></div>
                <div className="project-mockup-content">
                  <span className="mockup-kicker">RIVELLE / CONCEPTO</span>
                  <strong>{project.visualTitle}</strong>
                  <span className="mockup-line" />
                  <span className="mockup-line mockup-line-short" />
                </div>
                <span className="project-art-mark" aria-hidden="true">✳</span>
              </div>
              <div className="project-information">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="project-card-arrow" aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>

        <p className="work-note">Los elementos visuales son conceptos temporales. Se reemplazarán por los casos de estudio reales a medida que los desarrollemos.</p>
      </div>
    </section>
  );
}
