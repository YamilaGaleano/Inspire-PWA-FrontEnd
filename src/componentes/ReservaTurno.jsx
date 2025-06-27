import BookingSteps from "./BookingSteps";
import MainContentReserva from "./MainContentReserva";
import HeaderReserva from "./HeaderReserva";
import { Outlet } from 'react-router-dom';

const ReservaTurno = () => {
  return (
    <div className="reserva-layout">
      <HeaderReserva />
      <div className="reserva-content">
        <BookingSteps currentStep="Servicios" />
        <MainContentReserva>
          <Outlet />
        </MainContentReserva>
      </div>
    </div>
  );
};

export default ReservaTurno;
