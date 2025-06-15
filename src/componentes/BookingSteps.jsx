import Breadcrumb from 'react-bootstrap/Breadcrumb';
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
    <div className="booking-steps">
      <Breadcrumb>
        {steps.map((step, index) => {
          const isActive = currentPath === step.path;
          const isCompleted = steps.findIndex(s => s.path === currentPath) > index;

          return (
            <Breadcrumb.Item
              key={step.label}
              linkAs={Link}
              linkProps={{ to: step.path }}
              className={`step-item ${isActive ? 'active-step' : ''} ${isCompleted ? 'completed-step' : ''}`}
            >
              {step.label}
            </Breadcrumb.Item>
          );
        })}
      </Breadcrumb>
    </div>
  );
};

export default BookingSteps;
