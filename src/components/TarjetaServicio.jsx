import './TarjetaServicio.css';

function TarjetaServicio() {
  return (
    <div className="tarjeta-servicio">
      <div>
        <img 
          src="https://images.unsplash.com/photo-1719464454959-9cf304ef4774?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJ5JTIwY2xpbmljJTIwYW5pbWFscyUyMHBldHN8ZW58MXx8fHwxNzU4NTY0MzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
          alt="Clínica Veterinaria" 
        />
     <div className="tarjeta-servicio">
      
      </div>

      <h3 className="tarjeta-titulo">Cuidado Integral para tus Mascotas</h3>

      <p className="tarjeta-descripcion">
        En VetCare+ brindamos atención veterinaria de calidad con más de 15 años de experiencia. 
        Tu mascota merece el mejor cuidado médico en un ambiente cálido y profesional.
      </p>

      <div className="tarjeta-botones">
        <button className="boton boton-primario">Agendar Cita</button>
        <button className="boton boton-secundario">Emergencias 24/7</button>
      </div>
    </div>
      </div>
    
  );
}

export default TarjetaServicio;