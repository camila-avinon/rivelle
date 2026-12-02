# RIVELLE Digital Studio

Primera versión del sitio institucional de RIVELLE, desarrollada con React, Vite, JavaScript y CSS propio.

## Requisitos

- Node.js (versión LTS recomendada)
- npm

## Ejecutar en desarrollo

```bash
npm install
npm run dev
```

Vite mostrará una dirección local, normalmente `http://localhost:5173`.

## Generar versión de producción

```bash
npm run build
npm run preview
```

La carpeta `dist/` contiene los archivos listos para desplegar.

## Estructura

- `src/App.jsx`: organiza las secciones de la página.
- `src/components/`: componentes independientes de cada sección.
- `src/styles/global.css`: variables de marca, estilos generales y responsive.
- `public/images/`: logos proporcionados para RIVELLE.

## Pendientes antes de publicar

1. Reemplazar los conceptos visuales de proyectos por capturas de los proyectos reales.
2. Configurar el email profesional y el canal de contacto definitivo.
3. Añadir enlaces sociales reales, si se desean mostrar.
4. Incorporar las traducciones al inglés y el selector ES / EN.
5. Revisar textos comerciales, accesibilidad y metadatos SEO.
6. Probar en distintos navegadores y tamaños de pantalla.

## Notas

- No se utiliza Tailwind ni una librería de componentes.
- Los comentarios del código explican el propósito de los componentes y las secciones principales.
- Los nombres de variables y clases buscan ser descriptivos.
- Los logos originales se conservaron en `public/images/`.
