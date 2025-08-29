import { Link } from "react-router-dom";
import { useReserva } from '../context/ReservaContext';

const Servicio = ({ id, name, description, price, duration }) => {
  const { setServicioSeleccionado } = useReserva();

  const handleClick = () => {
    setServicioSeleccionado({ id, name, description, price, duration });
    localStorage.setItem("servicioSeleccionado", JSON.stringify({ id, name, description, price, duration }));
  };

  return (
    <div className="servicio-card" onClick={handleClick}>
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
    </div>
  );
};

export default Servicio;
