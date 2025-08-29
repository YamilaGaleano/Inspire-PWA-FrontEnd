import { useReserva } from '../context/ReservaContext';
import { useEffect } from 'react';


const ReservaServicios = () => {
  const {servicios, servicioSeleccionado, setServicios, setServicioSeleccionado, setColaboradorSeleccionado} = useReserva();

  
  useEffect(() => {
    const franchiseID = localStorage.getItem("franchiseId");
    const serviciosGuardados = localStorage.getItem(`servicios_${franchiseID}`);
    const serviciosSeleccionado = localStorage.getItem(`servicioSeleccionado`);
    if (serviciosGuardados) {
      setServicios(JSON.parse(serviciosGuardados)); 
      setServicioSeleccionado(JSON.parse(serviciosSeleccionado));
    }
  }, []);


  return (
    <section className="contenido-panel">
      <h2 className="servicios-titulo">Seleccionar servicio</h2>
      <div className="servicios-lista">
        {servicios.map((servicio) => (
          <div
            key={servicio.id}
            className={`servicio-card-test ${servicioSeleccionado?.id === servicio.id ? 'seleccionado' : ''}`}
            onClick={() => {
            setServicioSeleccionado(servicio);
            localStorage.setItem("servicioSeleccionado", JSON.stringify(servicio));
            }}   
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
