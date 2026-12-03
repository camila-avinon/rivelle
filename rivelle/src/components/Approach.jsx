import Icon from "./Icon.jsx";

const processSteps = [
  { title: "Descubrir", description: "Entendemos tus objetivos, tu contexto y lo que necesitás.", icon: "spark" },
  { title: "Definir", description: "Damos forma a una solución y acordamos su alcance.", icon: "layers" },
  { title: "Crear", description: "Diseñamos y desarrollamos con intención y atención al detalle.", icon: "code" },
  { title: "Entregar", description: "Probamos, ajustamos y preparamos la solución para su lanzamiento.", icon: "globe" },
];

// Explica el proceso mediante iconos conectados, sin numeración decorativa.
export default function Approach() {
  return (
    <section className="section section-burgundy" id="proceso">
      <div className="container">
        <div className="section-label section-label-light">
          <span className="eyebrow">Nuestra forma de trabajar</span>
        </div>
        <div className="approach-heading">
          <h2>Cada buena idea<br />merece un buen proceso.</h2>
          <p>Un camino colaborativo, claro y pensado para que cada decisión tenga un propósito.</p>
        </div>
        <div className="process-grid reveal-stagger">
          {processSteps.map((step) => (
            <article className="process-step" key={step.title}>
              <div className="process-icon"><Icon name={step.icon} /></div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
