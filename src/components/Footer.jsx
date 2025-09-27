import './Footer.css';

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="grid">
          {}
          <div>
            <h3>VetCare+</h3>
            <p>Tel: (555) 123-4567</p>
            <p>Email: info@vetcareplus.com</p>
            <p>Dirección: Av. Principal 123, Ciudad</p>
          </div>

          {}
          <div>
            <h4>Horarios de Atención</h4>
            <p>Lun - Vie: 8:00 - 20:00</p>
            <p>Sáb: 9:00 - 18:00</p>
            <p>Dom: 10:00 - 16:00</p>
          </div>

          {}
          <div>
            <h4>Enlaces</h4>
            <a href="#servicios">Servicios</a>
            <a href="#emergencias">Emergencias</a>
            <a href="#citas">Agendar Cita</a>
            <a href="#sobre-nosotros">Sobre Nosotros</a>
          </div>

          {}
          <div>
            <h4>Síguenos</h4>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <p>Comparte momentos especiales con tus mascotas</p>
          </div>
        </div>

        {}
        <div className="bottom">
          <p>© 2025 VetCare+. Todos los derechos reservados.</p>
          <div>
            <a href="#privacidad">Política de Privacidad</a>
            <a href="#terminos">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
