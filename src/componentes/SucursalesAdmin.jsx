import { useEffect, useState } from "react";
import { FaEdit, FaInfoCircle, FaPlus } from "react-icons/fa";

const SucursalesAdmin = () => {
  const apiUrl = import.meta.env.VITE_API_URL;

  const [sucursales, setSucursales] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    fetch(`${apiUrl}/api/Franchise`)
      .then((response) => response.json())
      .then((data) => {
        if (data.codigo === 200 && data.sucursales) {
          setSucursales(data.sucursales);
          console.log(data)
        } else {
          console.error("Error al obtener sucursales:", data.mensaje);
        }
      })
      .catch((error) => {
        console.error("Error en la petición:", error);
      })
      .finally(() => setIsLoading(false));
  }, [apiUrl]);

  const handleAgregar = () => {
    // Acción para agregar sucursal
  };

  const handleEditar = (id) => {
    // Acción para editar
  };

  const handleDetalle = (id) => {
    // Acción para ver detalle
  };

  return (
<div className="container py-4">
  {/* Encabezado */}
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h1 className="h1">Sucursales</h1>
    <button onClick={handleAgregar} className="btn btn-dark">
      <FaPlus className="me-2" /> Nueva sucursal
    </button>
  </div>

  {isLoading ? (
    <p className="text-center text-muted">Cargando sucursales...</p>
  ) : sucursales.length === 0 ? (
    <p className="text-center text-muted">No hay sucursales registradas.</p>
  ) : (
    <div className="row g-4">
      {sucursales.map((sucursal) => (
        <div key={sucursal.id} className="col-12 col-md-6 col-lg-4">
          <div className="card h-100">
            <div className="row g-0 h-100">
              <div className="col-4">
                <img
                  src={
                    sucursal.foto ||
                    "https://via.placeholder.com/300x200?text=Sin+foto"
                  }
                  alt={sucursal.nombre}
                  className="img-fluid h-100 object-fit-cover"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="col-8">
                <div className="card-body d-flex flex-column justify-content-between h-100">
                  <div>
                    <h5 className="card-title">{sucursal.name}</h5>
                    <p className="card-text text-muted">{sucursal.address}</p>
                  </div>
                  <div className="d-flex justify-content-end gap-2 mt-3">
                    <button
                      onClick={() => handleEditar(sucursal.id)}
                      className="btn btn-sm btn-outline-primary"
                    >
                      <FaEdit className="me-1" /> Editar
                    </button>
                    <button
                      onClick={() => handleDetalle(sucursal.id)}
                      className="btn btn-sm btn-outline-secondary"
                    >
                      <FaInfoCircle className="me-1" /> Detalle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )}
</div>

  );
};

export default SucursalesAdmin;
