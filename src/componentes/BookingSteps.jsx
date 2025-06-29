import { Link, useLocation } from 'react-router-dom';

const steps = [
  { label: "Servicios", path: "/reserva/servicios" },
  { label: "Equipo", path: "/reserva/equipo" },
  { label: "Horario", path: "/reserva/horario" },
  { label: "Confirmar", path: "/reserva/confirmar" },
];

const BookingSteps = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="custom-breadcrumb">
      {steps.map((step, index) => {
        const isActive = currentPath === step.path;
        return (
          <span key={step.label}>
            <Link
              to={step.path}
              className={`breadcrumb-link ${isActive ? 'active-step' : 'inactive-step'}`}
            >
              {step.label}
            </Link>
            {index < steps.length - 1 && <span className="separator"> &gt; </span>}
          </span>
        );
      })}
    </div>
  );
};

export default BookingSteps;
