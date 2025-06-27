import { useReserva } from '../context/ReservaContext';

const ReservaServicios = () => {
  const { servicios, servicioSeleccionado, setServicioSeleccionado } = useReserva();

  return (
    <section className="contenido-panel">
      <h2 className="servicios-titulo">Seleccionar servicio</h2>
      <div className="servicios-lista">
        {servicios.map((servicio) => (
          <div
            key={servicio.id}
            className={`servicio-card-test ${servicioSeleccionado?.id === servicio.id ? 'seleccionado' : ''}`}
            onClick={() => setServicioSeleccionado(servicio)}
          >
            <h4>{servicio.name}</h4>
            <p>{servicio.duration} min · ${servicio.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReservaServicios;
