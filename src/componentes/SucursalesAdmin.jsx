import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import SucursalCard from './SucursalCard';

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
        }
      })
      .catch((error) => console.error("Error:", error))
      .finally(() => setIsLoading(false));
  }, [apiUrl]);

  // Acciones (a implementar)
  const handleAgregar = () => console.log("Agregar nueva sucursal");
  const handleEditarInfo = (id) => console.log("Editar info", id);
  const handleEditarHorario = (id) => console.log("Editar disponibilidad", id);
  const handleDetalle = (id) => console.log("Detalle", id);
  const handleEliminar = (id) => console.log("Eliminar", id);
  const handleToggleVisibilidad = (id, visible) => console.log("Visibilidad", id, !visible);

  return (
    <div className="container py-4">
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
              <SucursalCard
                sucursal={sucursal}
                onEditarInfo={handleEditarInfo}
                onEditarHorario={handleEditarHorario}
                onDetalle={handleDetalle}
                onEliminar={handleEliminar}
                onToggleVisibilidad={handleToggleVisibilidad}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SucursalesAdmin;
