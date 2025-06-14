import { useParams } from "react-router-dom";
import BookingSteps from "./BookingSteps";// ajustá el path según tu estructura
import MainContentReserva from "./MainContentReserva";
import { Outlet } from 'react-router-dom';

const ReservaTurno = () => {
//   const { name } = useParams();
    console.log("entre")
  return (
    <>
      <div className="p-4">
        {/* <HeaderReserva/> */}
        <BookingSteps currentStep="Servicios" />
        <MainContentReserva>
            <Outlet/>
            {/* <Resumen/> */}
        </MainContentReserva>
      </div>
    </>
  );
};

export default ReservaTurno;
