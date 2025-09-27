import ServicioCard from "../components/ServicioCard";
import "./Inicio.css"


function Inicio(){
    return(
        <main>
            <section>

              
                <img 
                  src="https://images.unsplash.com/photo-1719464454959-9cf304ef4774?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJ5JTIwY2xpbmljJTIwYW5pbWFscyUyMHBldHN8ZW58MXx8fHwxNzU4NTY0MzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                    alt="Clínica Veterinaria"  
                />
                <h1>Cuidado Integral para tus Mascotas</h1>
                <p>En VetCare+ brindamos atención veterinaria de calidad con más de 15 años de experiencia. Tu mascota merece el mejor cuidado médico en un ambiente cálido y profesional.</p>

                
                   <div>  
                    <button className="btn-negro">Agendar Cita</button>
                    <button className="btn-blanco">Emergencias 24/7</button>

               </div>
               
                
            </section>


       <section className="servicios">
  <h2 className="servicios-titulo">Nuestros Servicios</h2>
  <p className="servicios-descripcion">
    Ofrecemos una amplia gama de servicios veterinarios para garantizar el bienestar y la <br/>
     salud óptima de tus mascotas.
  </p>

  <div className="servicios-contenedor">
    <div className="servicios-grid">

      <div className="servicio-card">
        <svg
          className="servicio-icono"
          xmlns="http://www.w3.org/2000/svg"
          width="24" height="24" fill="none"
          stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M11 2v2"></path>
          <path d="M5 2v2"></path>
          <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"></path>
          <path d="M8 15a6 6 0 0 0 12 0v-3"></path>
          <circle cx="20" cy="10" r="2"></circle>
        </svg>
        <h3 className="servicio-titulo">Consulta General</h3>
        <p className="servicio-texto">Exámenes médicos completos y diagnósticos precisos para la salud de tu mascota.</p>
      </div>

      <div className="servicio-card">
        <svg
          className="servicio-icono"
          xmlns="http://www.w3.org/2000/svg"
          width="24" height="24" fill="none"
          stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
        </svg>
        <h3 className="servicio-titulo">Cirugías</h3>
        <p className="servicio-texto">Procedimientos quirúrgicos seguros con tecnología moderna y cuidado post-operatorio.</p>
      </div>

      <div className="servicio-card">
        <svg
          className="servicio-icono"
          xmlns="http://www.w3.org/2000/svg"
          width="24" height="24" fill="none"
          stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
        </svg>
        <h3 className="servicio-titulo">Vacunación</h3>
        <p className="servicio-texto">Programas de vacunación completos para prevenir enfermedades y mantener la salud.</p>
      </div>

      <div className="servicio-card">
        <svg
          className="servicio-icono"
          xmlns="http://www.w3.org/2000/svg"
          width="24" height="24" fill="none"
          stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <circle cx="6" cy="6" r="3"></circle>
          <path d="M8.12 8.12 12 12"></path>
          <path d="M20 4 8.12 15.88"></path>
          <circle cx="6" cy="18" r="3"></circle>
          <path d="M14.8 14.8 20 20"></path>
        </svg>
        <h3 className="servicio-titulo">Estética</h3>
        <p className="servicio-texto">Servicios de grooming, corte de uñas y cuidado estético para tu mascota.</p>
      </div>

    </div>
  </div>
</section>

        </main>
    )
}
export default Inicio;