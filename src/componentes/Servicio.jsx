import { Link } from "react-router-dom";
import { useReserva } from "../context/ReservaContext";

const Servicio = ({ id, name, description, price, duration, currency }) => {
  const { setServicioSeleccionado } = useReserva();

  const handleClick = () => {
    setServicioSeleccionado({ id, name, description, price, duration });
    localStorage.setItem("servicioSeleccionado", JSON.stringify({ id, name, description, price, duration }));
  };

  return (
    <article
      className="servicio-card"
      role="listitem"
      aria-label={`${name}, ${duration} minutos, ${currency.format(price)}`}
    >
      <div className="servicio-info">
        <h3 className="servicio-nombre">{name}</h3>

        {description && <p className="servicio-descripcion">{description}</p>}

        <div className="servicio-meta">
          <span className="chip">{duration} min</span>
          <span className="chip price">{currency.format(price)}</span>
        </div>
      </div>

      <Link
        to="/reserva"
        className="servicio-cta"
        onClick={handleClick}
        aria-label={`Reservar ${name}`}
      >
        Reservar
        <span className="chev" aria-hidden>›</span>
      </Link>
    </article>
  );
};

export default Servicio;
