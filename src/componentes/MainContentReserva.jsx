import ResumenReserva from './ResumenReserva';
// import { useReserva } from '../context/ReservaContext';
// import { useEffect } from 'react';



const MainContentReserva = ({ children }) => {
// const {colaboradorSeleccionado, servicioSeleccionado, setHorarios, setHorariosSeleccionados, setColaboradorSeleccionado} = useReserva();

//   useEffect(() => {

//  }, [servicioSeleccionado]);

  // useEffect(() => {
  //   console.log("cargando useffect ", servicioSeleccionado)
  //   console.log("servSel", servicioSeleccionado)
  //   console.log("servSel", servicioSeleccionado)
  //   const servicioanterior = JSON.parse(localStorage.getItem('servicioSeleccionado'));
  //   console.log("servAnterior", servicioanterior)
  //   if (!servicioSeleccionado || !servicioanterior || servicioSeleccionado.id != servicioanterior.id) {
  //   setColaboradorSeleccionado(null);
  //   // localStorage.setItem('colaboradorSeleccionado',null);
    
  //  }
  //   console.log("colSel", colaboradorSeleccionado)
  //   if (!colaboradorSeleccionado) {
  //   setHorarios([]),
  //   setHorariosSeleccionados([])
  // }
  // }, [colaboradorSeleccionado || servicioSeleccionado]);

  return (
    <div className="reserva-columns">
      <div className="contenido-reserva">
        {children}
      </div>
      <aside className="resumen-reserva">
        <ResumenReserva />
      </aside>
    </div>
  );
};

export default MainContentReserva;
