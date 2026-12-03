
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import SolutionsDemo from "./components/SolutionsDemo.jsx";
import SelectedWork from "./components/SelectedWork.jsx";
import Approach from "./components/Approach.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

// Componente principal: mantiene el orden de lectura de todas las secciones.
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Cierra el menú móvil después de seleccionar una sección.
  function closeMobileMenu() {
    setIsMenuOpen(false);
  }

  // Activa las animaciones cuando los elementos entran en pantalla.
  useEffect(() => {
  const elements = document.querySelectorAll(
    "main > *:not(:first-child), main .reveal-stagger"
  );

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  elements.forEach((element) => {
    if (element.matches("main > *:not(:first-child)")) {
      element.classList.add("reveal");
    }

    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);

    elements.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido
      </a>

      <Navbar
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onNavigate={closeMobileMenu}
      />

      <main id="contenido-principal">
        <Hero />
        <About />
        <Services />
        <SolutionsDemo />
        <SelectedWork />
        <Approach />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
