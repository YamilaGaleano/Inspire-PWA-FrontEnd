import ResumenReserva from './ResumenReserva';

const MainContentReserva = ({ children }) => {
  return (
    <div className="main-reserva-layout">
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
