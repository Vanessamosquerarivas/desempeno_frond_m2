import './ServicioCard.css';

function ServicioCard({ imagen, titulo, descripcion, icono }) {
    return (
        <div>
        <h3>{titulo} {icono}</h3>
            <p>{descripcion}</p>
        </div>
    );
}

export default ServicioCard;
