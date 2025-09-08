import { Link, useLocation } from 'react-router-dom';
import { useReserva } from '../context/ReservaContext';
import { useEffect } from 'react';

const steps = [
  { label: "Servicios", path: "/reserva/servicios" },
  { label: "Equipo",    path: "/reserva/equipo" },
  { label: "Horario",   path: "/reserva/horario" },
  { label: "Confirmar", path: "/reserva/confirmar" },
];

const BookingSteps = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const {
    servicioSeleccionado,
    colaboradorSeleccionado,
    horariosSeleccionados,     
  } = useReserva();
  // var guards =null;
  // useEffect(() => {
  // Fallbacks por si recargaste la página
  const svc = servicioSeleccionado ?? JSON.parse(localStorage.getItem('servicioSeleccionado') || 'null');
const col = colaboradorSeleccionado ?? JSON.parse(localStorage.getItem('colaboradorSeleccionado') || 'null');
const slot = horariosSeleccionados ?? JSON.parse(localStorage.getItem('horariosSeleccionados') || 'null');

  // const hasSlot = Array.isArray(slot) ? slot.length > 0 : !!slot;
console.log("ser", servicioSeleccionado);
console.log("col", colaboradorSeleccionado);
console.log("slot", slot);
const hasSlot = Array.isArray(slot) ? slot.length > 0 : false;

const guards = {
  "/reserva/servicios": true,
  "/reserva/equipo":    !!svc,
  "/reserva/horario":   !!svc && !!col,
  "/reserva/confirmar": !!svc && !!col && hasSlot,
};

  // }, [colaboradorSeleccionado || servicioSeleccionado]);
  
console.log("guards", guards);

  return (
    <div className="custom-breadcrumb">
      {steps.map((step, index) => {
        const isActive = currentPath === step.path;
        const enabled = guards[step.path];

        return (
          <span key={step.label}>
            {enabled ? (
              <Link
                to={step.path}
                className={`breadcrumb-link ${isActive ? 'active-step' : 'inactive-step'}`}
              >
                {step.label}
              </Link>
            ) : (
              <span
                className="breadcrumb-link disabled-step"
                aria-disabled="true"
                tabIndex={-1}
                title="Completá el paso anterior"
              >
                {step.label}
              </span>
            )}
            {index < steps.length - 1 && <span className="separator"> &gt; </span>}
          </span>
        );
      })}
    </div>
  );
};

export default BookingSteps;
