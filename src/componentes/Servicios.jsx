import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Servicio from './Servicio';

const Servicios =()=>{
    const { id } = useParams();
    const [servicios, setServicio] = useState([]);
    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {
        if (id) {
            fetch(`${apiUrl}/api/Service/GetByFranchiseId/${id}`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.codigo === 200) {
                        setServicio(data.servicios);
                        console.log("Servicios obtenidos:", data.servicios);
                    } else {
                        console.error("Error al obtener servicios:", data.mensaje);
                    }
                })
                .catch((error) => console.error("Error:", error));
        }
    }, [id]);

    return (
  <section className="servicios-section">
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


}

export default Servicios