
import './Header.css';

import { scrollToSection } from '../utils/funciones'; 

function Header() {
  return (
    <header>
      <h1>VetCare+</h1>
      <p>Clínica Veterinaria</p>
      <nav>
        <button onClick={() => scrollToSection('inicio')}>Inicio</button>
        <button onClick={() => scrollToSection('servicios')}>Servicios</button>
        <button onClick={() => scrollToSection('equipo')}>Nuestro Equipo</button>
        <button onClick={() => scrollToSection('emergencias')}>Emergencias</button>
        <button onClick={() => scrollToSection('contacto')}>Contacto</button>
      </nav>
    </header>
  );
}

export default Header;
