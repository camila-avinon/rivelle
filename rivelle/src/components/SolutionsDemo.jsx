import { useState } from "react";
import Icon from "./Icon.jsx";

const sqlLines = [
  "SELECT mes, SUM(total) AS ventas",
  "FROM pedidos",
  "WHERE estado = 'pagado'",
  "GROUP BY mes",
  "ORDER BY mes;",
];

const monthlySales = [
  { month: "ENE", amount: 420, width: "61%" },
  { month: "FEB", amount: 515, width: "75%" },
  { month: "MAR", amount: 480, width: "70%" },
  { month: "ABR", amount: 690, width: "100%" },
];

// Muestra ejemplos conceptuales de las tres áreas, sin presentar datos ficticios como resultados reales.
export default function SolutionsDemo() {
  const [activeDemo, setActiveDemo] = useState("web");

  return (
    <section className="section section-white solutions-section" id="soluciones">
      <div className="container">
        <div className="solutions-heading">
          <div>
            <span className="eyebrow">De la idea a la solución</span>
            <h2>Distintas ideas.<br /><span>Soluciones conectadas.</span></h2>
          </div>
          <p>Una mirada a cómo el diseño, el desarrollo y los datos pueden transformarse en herramientas concretas para un negocio.</p>
        </div>

        <div className="demo-tabs" role="tablist" aria-label="Demostraciones de servicios">
          <button type="button" role="tab" aria-selected={activeDemo === "web"} className={activeDemo === "web" ? "is-active" : ""} onClick={() => setActiveDemo("web")}>
            <Icon name="web" /> Web
          </button>
          <button type="button" role="tab" aria-selected={activeDemo === "backend"} className={activeDemo === "backend" ? "is-active" : ""} onClick={() => setActiveDemo("backend")}>
            <Icon name="code" /> Backend
          </button>
          <button type="button" role="tab" aria-selected={activeDemo === "data"} className={activeDemo === "data" ? "is-active" : ""} onClick={() => setActiveDemo("data")}>
            <Icon name="database" /> Datos
          </button>
        </div>

        <div className="demo-stage" role="tabpanel">
          {activeDemo === "web" && (
            <div className="demo-web">
              <div className="demo-browser-bar"><span /><span /><span /><small>estudiobotanico.com</small></div>
              <div className="demo-web-content">
                <div className="demo-web-copy">
                  <span className="demo-kicker">ESTUDIO BOTÁNICO · CONCEPTO</span>
                  <h3>Un espacio<br />para crecer.</h3>
                  <p>Diseño y naturaleza en equilibrio.</p>
                  <span className="demo-web-link">Conocé el estudio ↗</span>
                </div>
                <div className="demo-plant-art" aria-hidden="true"><span className="plant-stem" /><span className="plant-leaf leaf-one" /><span className="plant-leaf leaf-two" /><span className="plant-leaf leaf-three" /><span className="plant-pot" /></div>
              </div>
              <p className="demo-caption">Una experiencia web adaptable, con identidad visual y navegación pensada para cada visitante.</p>
            </div>
          )}

          {activeDemo === "backend" && (
            <div className="demo-backend">
              <div className="demo-code-panel">
                <div className="demo-panel-heading"><span>BOOKING API</span><span className="demo-status">● EJEMPLO</span></div>
                <p className="api-route"><span>POST</span> /api/appointments</p>
                <pre>{`{
  "client": "Ana",
  "service": "Consulta",
  "date": "2026-12-10",
  "status": "confirmed"
}`}</pre>
              </div>
              <div className="demo-response">
                <Icon name="layers" />
                <span className="demo-kicker">RESPUESTA DEL SISTEMA</span>
                <h3>Turno registrado</h3>
                <p>La interfaz envía la solicitud, el backend procesa la información y devuelve una respuesta.</p>
                <span className="response-success">✓ 200 · OK</span>
              </div>
            </div>
          )}

          {activeDemo === "data" && (
            <div className="demo-data">
              <div className="demo-code-panel">
                <div className="demo-panel-heading"><span>CONSULTA SQL</span><span className="demo-status">POSTGRESQL</span></div>
                <pre>{sqlLines.map((line, index) => <span className="sql-line" key={index}>{line.split(/(SELECT|SUM|AS|FROM|WHERE|GROUP BY|ORDER BY)/g).map((part, partIndex) => ["SELECT", "SUM", "AS", "FROM", "WHERE", "GROUP BY", "ORDER BY"].includes(part) ? <b key={partIndex}>{part}</b> : part)}{"\n"}</span>)}</pre>
              </div>
              <div className="demo-report">
                <span className="demo-kicker">REPORTE DE EJEMPLO</span>
                <h3>Ventas pagadas por mes</h3>
                <div className="sales-bars">
                  {monthlySales.map((sale) => (
                    <div className="sales-row" key={sale.month}>
                      <span>{sale.month}</span>
                      <div className="sales-track"><span style={{ width: sale.width }} /></div>
                      <strong>${sale.amount}k</strong>
                    </div>
                  ))}
                </div>
                <p className="demo-caption">Datos ficticios de muestra: una consulta transforma registros en información fácil de interpretar.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
