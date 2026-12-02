const projects = [
  {
    number: "01",
    category: "Diseño y desarrollo web",
    title: "Sitio institucional",
    description: "Una presencia digital clara, cuidada y fácil de explorar.",
    className: "project-visual project-visual-editorial",
    visualLabel: "ESTUDIO BOTÁNICO",
    visualTitle: "Un espacio para crecer.",
  },
  {
    number: "02",
    category: "Backend y soluciones a medida",
    title: "Gestión de turnos",
    description: "Una herramienta simple para organizar consultas y reservas.",
    className: "project-visual project-visual-dashboard",
    visualLabel: "PANEL DE GESTIÓN",
    visualTitle: "Todo en orden.",
  },
  {
    number: "03",
    category: "Bases de datos y soluciones de datos",
    title: "Datos y reportes",
    description: "Información estructurada para entender mejor cada negocio.",
    className: "project-visual project-visual-data",
    visualLabel: "DATA OVERVIEW",
    visualTitle: "Decisiones con información.",
  },
];

// Los bloques visuales son placeholders: se reemplazarán por capturas de los proyectos reales.
export default function SelectedWork() {
  return (
    <section className="section section-white" id="proyectos">
      <div className="container">
        <div className="section-heading work-heading">
          <div>
            <div className="section-label">
              <span className="section-number">03</span>
              <span className="eyebrow">Proyectos seleccionados</span>
            </div>
            <h2>Ideas llevadas a la realidad.</h2>
          </div>
          <p>
            Una selección de proyectos que muestran cómo pensamos y
            construimos soluciones digitales.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={project.className}>
                <div className="project-mockup-top">
                  <span>{project.visualLabel}</span>
                  <span>↗</span>
                </div>
                <div className="project-mockup-content">
                  <span className="mockup-kicker">RIVELLE / CONCEPT</span>
                  <strong>{project.visualTitle}</strong>
                  <span className="mockup-line" />
                  <span className="mockup-line mockup-line-short" />
                </div>
                <span className="project-mockup-index">{project.number}</span>
              </div>

              <div className="project-information">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="project-number">{project.number}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="work-note">
          Los proyectos de esta sección son conceptos visuales temporales.
          Vamos a reemplazarlos por los casos de estudio reales a medida que
          los desarrollemos.
        </p>
      </div>
    </section>
  );
}
