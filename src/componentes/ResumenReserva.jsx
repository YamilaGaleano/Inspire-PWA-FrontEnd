import { useReserva } from "../context/ReservaContext";
import { useNavigate } from "react-router-dom";



const ResumenReserva = () => {
  const {
    servicioSeleccionado,
    colaboradorSeleccionado,
    sucursalSeleccionada,
    horariosSeleccionados,
  } = useReserva();

  let sucursal = sucursalSeleccionada;
  if (!sucursalSeleccionada) {
    try {
      const raw = localStorage.getItem("franchise");
      if (raw) sucursal = JSON.parse(raw);
    } catch {}
  }


  const navigate = useNavigate();

  return (
    <div className="resumen-panel"> {/* ← esta se estira */}
      <h6 className="fw-bold mb-1">{sucursal?.name}</h6>
      <div className="text-muted small">{sucursal?.address}</div>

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
      {horariosSeleccionados && horariosSeleccionados.length > 0 && (
        <>
          <hr className="my-3" />
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-clock"></i>
            <div>
              <div className="fw-semibold">Horario</div>
              <div className="text-muted small">
                {new Date(horariosSeleccionados[0].startTime).toLocaleString('es-ES', {
                  weekday: 'short',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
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
        onClick={() => {
          if (!servicioSeleccionado) {
            navigate("/reserva/servicios");
          } else if (!colaboradorSeleccionado) {
            navigate("/reserva/equipo");
          } else if (!horariosSeleccionados || horariosSeleccionados.length === 0) {
            navigate("/reserva/horario");
          } else {
            navigate("/reserva/confirmar");
          }
        }}
      >
        Continuar
      </button>
      

    </div>
    
  );
};

export default ResumenReserva;
