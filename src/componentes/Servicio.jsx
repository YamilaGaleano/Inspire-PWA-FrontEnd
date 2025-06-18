import { Link } from "react-router-dom";

const Servicio = ({ name, description, price, duration }) => {
    return (
        <div className="servicio-card">
            <div className="servicio-info">
                <h3 className="servicio-nombre">{name}</h3>
                <div className="servicio-detalles">
                    <span>{duration} min</span>
                    <span>·</span>
                    <span className="servicio-descripcion">{description}</span>
                    <span>·</span>
                    <span className="servicio-precio">${price}</span>
                </div>
            </div>
            <Link to={`/reserva`} className="servicio-chevron">›</Link>
            {/* <div className="servicio-chevron">›</div> */}
        </div>
    );
};

export default Servicio;