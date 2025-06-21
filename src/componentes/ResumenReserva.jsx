import { useReserva } from "../context/ReservaContext";
import { useNavigate } from "react-router-dom";

const ResumenReserva = () => {
  const {
    servicioSeleccionado,
    colaboradorSeleccionado,
    sucursalSeleccionada, 
  } = useReserva();

  console.log("sucursal", sucursalSeleccionada.name)

  const navigate = useNavigate();

  return (
    <div className="resumen-panel">
      <div className="resumen-box">
        <h6 className="fw-bold mb-1">
          {sucursalSeleccionada?.name}
        </h6>
        <div className="text-muted small">
          {sucursalSeleccionada?.address}
        </div>

        <hr />
        <h6 className="fw-bold">Resumen</h6>

        {servicioSeleccionado && (
          <div className="d-flex justify-content-between mt-2">
            <div>
              {servicioSeleccionado.name}
              <div className="text-muted small">
                {servicioSeleccionado.duration ?? servicioSeleccionado.durationMin}min
              </div>
            </div>
            <div className="fw-bold">${servicioSeleccionado.price}</div>
          </div>
        )}

        {/* Colaborador */}
        {colaboradorSeleccionado && colaboradorSeleccionado.id !== "random" && (
          <>
            <hr className="my-3" />
            <div className="d-flex align-items-center gap-2">
              <img
                src={`/assets/${colaboradorSeleccionado.photo.url}`}
                alt={colaboradorSeleccionado.name}
                className="resumen-colaborador-img"
              />
              <div>
                <div className="fw-semibold">{colaboradorSeleccionado.name}</div>
                <div className="text-muted small">{colaboradorSeleccionado.role}</div>
              </div>
            </div>
          </>
        )}

        <hr />
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="fw-bold">Total a pagar:</span>
          <span className="fw-bold text-primary">
            ${servicioSeleccionado?.price ?? 0}
          </span>
        </div>

        <button
          className="btn btn-primary w-100 mt-3"
          onClick={() => navigate("/reserva/horario")}
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default ResumenReserva;
