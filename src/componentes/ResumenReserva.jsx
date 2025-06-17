// src/components/ResumenReserva.jsx
import { useEffect, useState } from "react";

const ResumenReserva = () => {
  const [servicio, setServicio] = useState(null);
  const [colaborador, setColaborador] = useState(null);
  const [fechaHora, setFechaHora] = useState(null);

  useEffect(() => {
    const servicioLS = JSON.parse(localStorage.getItem("servicioSeleccionado"));
    const colaboradorLS = JSON.parse(localStorage.getItem("colaboradorSeleccionado"));
    const fechaHoraLS = JSON.parse(localStorage.getItem("horarioSeleccionado"));

    setServicio(servicioLS);
    setColaborador(colaboradorLS);
    setFechaHora(fechaHoraLS);
  }, []);

  return (
    <div className="resumen-box">
      <h6 className="fw-bold mb-1">INSPIRE hair studio (Sayago)</h6>
      <div className="text-muted small">Bv Jose Batlle y Ordóñez 6044</div>
      <hr />
      <h6 className="fw-bold">Resumen</h6>

      {servicio && (
        <div className="d-flex justify-content-between mt-2">
          <div>
            {servicio.name}
            <div className="text-muted small">{servicio.durationMin}min</div>
          </div>
          <div className="fw-bold">${servicio.price}</div>
        </div>
      )}

      {colaborador && colaborador.id !== "random" && (
        <>
          <hr className="my-3" />
          <div className="d-flex align-items-center gap-2">
            <img
              src={`/assets/${colaborador.photo.url}`}
              alt={colaborador.name}
              className="resumen-colaborador-img"
            />
            <div>
              <div className="fw-semibold">{colaborador.name}</div>
              <div className="text-muted small">{colaborador.role}</div>
            </div>
          </div>
        </>
      )}

      {fechaHora && (
        <>
          <div className="mt-3 d-flex align-items-center gap-2">
            <i className="bi bi-calendar-event" />
            <div>
              <div>{fechaHora.fecha}</div>
              <div className="text-muted small">{fechaHora.hora}</div>
            </div>
          </div>
        </>
      )}

      <hr />
      <div className="d-flex justify-content-between align-items-center mt-3">
        <span className="fw-bold">Total a pagar:</span>
        <span className="fw-bold text-primary">
          ${servicio?.price ?? 0}
        </span>
      </div>
    </div>
  );
};

export default ResumenReserva;
