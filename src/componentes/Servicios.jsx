import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Servicio from './Servicio';
import { useReserva } from '../context/ReservaContext';

const Servicios = () => {
  const { id } = useParams();
  const { servicios, setServicios } = useReserva();
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (id && servicios.length === 0) {
      fetch(`${apiUrl}/api/Service/GetByFranchiseId/${id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.codigo === 200) {
            setServicios(data.servicios);
            console.log("Servicios obtenidos:", data.servicios);
          } else {
            console.error("Error al obtener servicios:", data.mensaje);
          }
        })
        .catch((error) => console.error("Error:", error));
    }
  }, [id, servicios, setServicios]);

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
