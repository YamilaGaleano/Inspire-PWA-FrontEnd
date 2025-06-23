import ResumenReserva from './ResumenReserva';

const MainContentReserva = ({ children }) => {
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
