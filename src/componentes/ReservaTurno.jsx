import BookingSteps from "./BookingSteps";
import MainContentReserva from "./MainContentReserva";
import HeaderReserva from "./HeaderReserva";
import { Outlet } from 'react-router-dom';
import { useReserva } from '../context/ReservaContext';
import { useEffect } from 'react';

const ReservaTurno = () => {
  const {colaboradorSeleccionado, servicioSeleccionado, setHorarios, setHorariosSeleccionados, setColaboradorSeleccionado} = useReserva();

  
  // useEffect(() => {
  //   console.log("cargando useffect ", servicioSeleccionado)
  //   console.log("servSel", servicioSeleccionado)
  //   const servicioanterior = JSON.parse(localStorage.getItem('servicioSeleccionado'));
  //   console.log("servAnterior", servicioanterior)
  //   if (!servicioSeleccionado || !servicioanterior || servicioSeleccionado.id != servicioanterior.id) {
  //     setColaboradorSeleccionado(null);
  //   // localStorage.setItem('colaboradorSeleccionado',null); 
  //   }
  //   console.log("colSel", colaboradorSeleccionado)
  //   if (!colaboradorSeleccionado) {
  //     setHorarios([]),
  //     setHorariosSeleccionados([])
  //   }
  // }, [colaboradorSeleccionado || servicioSeleccionado]);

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
