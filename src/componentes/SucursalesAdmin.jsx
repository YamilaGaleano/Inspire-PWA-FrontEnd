import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import SucursalCard from "./SucursalCard";
import ModalEditarDisponibilidad from "./ModalEditarDisponibilidad";
import ModalCrearSucursal from "./ModalCrearSucursal";
import { toast } from "react-toastify";
import ModalDetalleSucursal from "./ModalDetalleSucursal";

const SucursalesAdmin = () => {
  const apiUrl = import.meta.env.VITE_API_URL;

  const [sucursales, setSucursales] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [modalDispOpen, setModalDispOpen] = useState(false);
  const [modalCrearOpen, setModalCrearOpen] = useState(false);
  const [sucursalSeleccionada, setSucursalSeleccionada] = useState(null);
  const [horariosSucursal, setHorariosSucursal] = useState([]);
  const [modalDetalleOpen, setModalDetalleOpen] = useState(false);


const handleGuardarDisponibilidad = async (nuevaDisp) => {
  if (!sucursalSeleccionada) return;

  // Transformar al formato que espera el backend
  const payload = nuevaDisp.map(d => ({
    day: d.day, // ya es número de 0 (domingo) a 6 (sábado)
    isOpen: d.isOpen,
    openTime: d.openTime && d.openTime !== "" ? d.openTime : null,
    closeTime: d.closeTime && d.closeTime !== "" ? d.closeTime : null
  }));

  console.log("Payload final:", payload); // ✅ Verificación

  try {
    const response = await fetch(
      `${apiUrl}/api/Franchise/AddScheduleToFranchise/${sucursalSeleccionada.id}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    if (response.ok && data.codigo === 200) {
      toast.success("Disponibilidad actualizada correctamente");
      setModalDispOpen(false);
      fetchSucursales(); // refrescar datos
    } else {
      console.error("Respuesta del servidor:", data);
      toast.error(data.mensaje || "Ocurrió un error al guardar");
    }
  } catch (error) {
    console.error("Error:", error);
    toast.error("No se pudo guardar la disponibilidad");
  }
};


  const fetchSucursales = () => {
    setIsLoading(true);
    fetch(`${apiUrl}/api/Franchise`)
      .then((response) => response.json())
      .then((data) => {
        if (data.codigo === 200 && data.sucursales) {
          setSucursales(data.sucursales);
        } else {
          toast.error("No se pudieron obtener las sucursales");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        toast.error("Error al obtener las sucursales");
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchSucursales();
  }, [apiUrl]);

  // Acciones
  const handleEditarInfo = (id) => {
    console.log("Editar info", id);
  };

const handleEditarHorario = (id) => {
  const suc = sucursales.find((s) => s.id === id);
  if (!suc) {
    toast.error("Sucursal no encontrada");
    return;
  }

  setSucursalSeleccionada(suc);

  // Importante: validamos que tenga schedules
  const horarios = Array.isArray(suc.schedules) ? suc.schedules : [];

  setHorariosSucursal(horarios);
  setModalDispOpen(true);
};


const handleDetalle = (id) => {
  const suc = sucursales.find((s) => s.id === id);
  if (!suc) {
    toast.error("Sucursal no encontrada");
    return;
  }

  setSucursalSeleccionada(suc);
  setModalDetalleOpen(true);
};

const handleEliminar = async (id) => {
  if (!window.confirm("¿Estás segura de que querés eliminar esta sucursal?")) return;

  try {
    const response = await fetch(`${apiUrl}/api/Franchise/Delete/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`, // si tu API requiere autenticación
      },
    });

    const data = await response.json();

    if (response.ok && data.codigo === 200) {
      toast.success("Sucursal eliminada correctamente");
      fetchSucursales(); // actualizar listado
    } else {
      console.error("Respuesta del servidor:", data);
      toast.error(data.mensaje || "No se pudo eliminar la sucursal");
    }
  } catch (error) {
    console.error("Error:", error);
    toast.error("Error al eliminar la sucursal");
  }
};


  // const handleToggleVisibilidad = (id, visible) => {
  //   console.log("Visibilidad", id, !visible);
  // };

  return (
    <div className="container py-4">
      {/* Encabezado */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h1">Sucursales</h1>
        <button onClick={() => setModalCrearOpen(true)} className="btn btn-dark">
          <FaPlus className="me-2" /> Nueva sucursal
        </button>
      </div>

      {/* Listado de sucursales */}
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
                // onToggleVisibilidad={handleToggleVisibilidad}
              />
            </div>
          ))}
        </div>
      )}

      {/* Modal Crear */}
      <ModalCrearSucursal
        show={modalCrearOpen}
        handleClose={() => setModalCrearOpen(false)}
        onSucursalCreada={fetchSucursales}
      />

      {/* Modal Disponibilidad */}
      <ModalEditarDisponibilidad
        show={modalDispOpen}
        handleClose={() => setModalDispOpen(false)}
        horarios={horariosSucursal}
        onSave={handleGuardarDisponibilidad}
      />

      <ModalDetalleSucursal
        show={modalDetalleOpen}
        handleClose={() => setModalDetalleOpen(false)}
        sucursal={sucursalSeleccionada}
      />

    </div>
  );
};

export default SucursalesAdmin;
