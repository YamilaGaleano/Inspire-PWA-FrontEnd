import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Servicio from './Servicio';
import { useReserva } from '../context/ReservaContext';

const Servicios = () => {
  const { id } = useParams();
  const { servicios, setServicios } = useReserva();
  const apiUrl = import.meta.env.VITE_API_URL;

useEffect(() => {
    if (!id) return;

    const serviciosGuardados = localStorage.getItem(`servicios_${id}`);
    
    if (serviciosGuardados) {
      setServicios(JSON.parse(serviciosGuardados));
    } else {
      fetch(`${apiUrl}/api/Service/GetByFranchiseId/${id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.codigo === 200) {
            setServicios(data.servicios);
            localStorage.setItem(`servicios_${id}`, JSON.stringify(data.servicios));
            console.log("Servicios obtenidos desde API:", data.servicios);
          } else {
            console.error("Error al obtener servicios:", data.mensaje);
          }
        })
        .catch((error) => console.error("Error:", error));
    }
  }, [id, setServicios]);

  return (
    <section id='servicios' className="servicios-section">
      <div className="servicios-wrapper">
        <h1 className="text-center mb-4">Nuestros Servicios</h1>
        <div className="servicios-lista">
          {servicios.map((servicio) => (
            <Servicio key={servicio.id} {...servicio} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicios;
