// Colección pequeña de iconos SVG propios: evita dependencias visuales adicionales.
export default function Icon({ name, className = "" }) {
  const sharedProps = {
    className,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: "false",
  };

  const drawings = {
    web: <><rect x="6" y="8" width="36" height="31" rx="3" /><path d="M6 16h36M13 12h.1M18 12h.1M23 12h.1M13 23h13M13 28h21M13 33h8" /></>,
    code: <><path d="m17 14-11 10 11 10M31 14l11 10-11 10M28 9l-8 30" /></>,
    database: <><ellipse cx="24" cy="11" rx="15" ry="6" /><path d="M9 11v25c0 3.3 6.7 6 15 6s15-2.7 15-6V11M9 23c0 3.3 6.7 6 15 6s15-2.7 15-6M9 34c0 3.3 6.7 6 15 6s15-2.7 15-6" /></>,
    arrow: <><path d="M12 36 36 12M16 12h20v20" /></>,
    spark: <><path d="M24 4 28.5 19.5 44 24l-15.5 4.5L24 44l-4.5-15.5L4 24l15.5-4.5L24 4Z" /></>,
    globe: <><circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c6 6 8 12 8 18s-2 12-8 18c-6-6-8-12-8-18s2-12 8-18Z"/></>,
    layers: <><path d="m24 6 18 10-18 10L6 16 24 6Z"/><path d="m6 24 18 10 18-10M6 32l18 10 18-10"/></>,
  };

  return <svg {...sharedProps}>{drawings[name] || drawings.spark}</svg>;
}
