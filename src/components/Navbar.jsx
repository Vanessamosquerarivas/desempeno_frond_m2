import './Navbar.css';


function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-content">
          <div className="nav-title">
            <h1>VetCare+</h1>
            <p className="nav-subtitle">Clínica Veterinaria</p>
          </div>
          <div className="nav-links">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#equipo">Nuestro Equipo</a>
            <a href="#emergencias">Emergencias</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
