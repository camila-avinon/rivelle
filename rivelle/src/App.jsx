import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import SelectedWork from "./components/SelectedWork.jsx";
import Approach from "./components/Approach.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

// Componente principal: organiza las secciones en el orden de lectura de la página.
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Cierra el menú móvil cuando la persona elige una sección.
  function closeMobileMenu() {
    setIsMenuOpen(false);
  }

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
        <SelectedWork />
        <Approach />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
