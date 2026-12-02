const processSteps = [
  {
    number: "01",
    title: "Descubrir",
    description: "Entendemos tus objetivos, tu contexto y lo que necesitás.",
  },
  {
    number: "02",
    title: "Definir",
    description: "Damos forma a una solución y acordamos su alcance.",
  },
  {
    number: "03",
    title: "Crear",
    description: "Diseñamos y desarrollamos con intención y atención al detalle.",
  },
  {
    number: "04",
    title: "Entregar",
    description: "Probamos, ajustamos y preparamos la solución para su lanzamiento.",
  },
];

// Explica el proceso de trabajo en cuatro etapas.
export default function Approach() {
  return (
    <section className="section section-burgundy" id="proceso">
      <div className="container">
        <div className="section-label section-label-light">
          <span className="section-number">04</span>
          <span className="eyebrow">Nuestra forma de trabajar</span>
        </div>

        <div className="approach-heading">
          <h2>
            Cada buena idea
            <br />
            merece un buen proceso.
          </h2>
          <p>
            Un camino colaborativo, claro y pensado para que cada decisión
            tenga un propósito.
          </p>
        </div>

        <div className="process-grid">
          {processSteps.map((step) => (
            <article className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
