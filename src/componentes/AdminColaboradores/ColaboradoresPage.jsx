import { useEffect, useState } from "react";
import { Table, Button, Modal } from "react-bootstrap";
import { FaPlus, FaEdit, FaTrash, FaBuilding } from "react-icons/fa";
import ModalCrearColaborador from "./ModalCrearColaborador";
import ModalEditarColaborador from "./ModalEditarColaborador";
import { toast } from "react-toastify";
import { set } from "date-fns";

//generalizar estilos
import '../../styles/ServiciosPage.css';

const ColaboradoresPage = () => {
  const [colaboradores, setColaboradores] = useState([]);
  const [showModalCrear, setShowModalCrear] = useState(false);
  const [showModalEditar, setShowModalEditar] = useState(false);
  const [showModalEliminar, setShowModalEliminar] = useState(false);
  const [colaboradorAEliminar, setColaboradorAEliminar] = useState(null);
  const [colaboradorSeleccionado, setColaboradorSeleccionado] = useState(null);
  const apiUrl = import.meta.env.VITE_API_URL;

  // fetch inicial para cargar la tabla de colaboradores
  useEffect(() => {
    fetch(`${apiUrl}/api/User/GetAll`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          setColaboradores(data.usuarios);
        } else {
          console.error(data.mensaje);
        }
      })
      .catch((err) => console.error("Error: ", err));
  }, []);

  const handleEditar = (colaborador) => {
    setColaboradorSeleccionado(colaborador);
    setShowModalEditar(true);
  };
  const handleEliminar = (colaborador) => {
    setColaboradorAEliminar(colaborador);
    setShowModalEliminar(true);
  };

  const handleColaboradorActualizado = (colaboradorActualizado) => {
    setColaboradores((prev) =>
      prev.map((c) =>
        c.id === colaboradorActualizado.id ? colaboradorActualizado : c
      )
    );
    setShowModalEditar(false);
  };

  const handleColaboradorCreado = async () => {
    try {
      const res = await fetch(`${apiUrl}/api/User/GetAll`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      console.log("Colaboradores actualizados:", data.usuarios);
      if (data.codigo === 200) {
        setColaboradores(data.usuarios);
      } else {
        toast.error("Error al refrescar colaboradores");
      }
    } catch {
      toast.error("Error al obtener los colaboradores");
    }

    setShowModalCrear(false);
  };

  // confirmación de eliminar y fetch a api para eliminar
  const confirmarEliminacion = async () => {
    try {
      const res = await fetch(
        `${apiUrl}/api/User/Delete/${colaboradorAEliminar.id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );

      const data = await res.json();

      if (data.codigo === 200) {
        setColaboradores(
          colaboradores.filter(
            (colaborador) => colaborador.id !== colaboradorAEliminar.id
          )
        );
        toast.success("Colaborador eliminado correctamente");
      } else {
        toast.error(data.mensaje || "Error al eliminar colaborador ");
      }
    } catch (err) {
      console.error("Error: ", err);
    } finally {
      setShowModalEliminar(false);
      setColaboradorAEliminar(null);
    }
  };

  return (
    <div className="servicios-container">
      <div className="servicios-header-mb-3">
        <h2>Colaboradores</h2>
        <Button variant="success" onClick={() => setShowModalCrear(true)}>
          <FaPlus className="me-2" /> Nuevo colaborador
        </Button>
      </div>
      <Table bordered hover responsive className="servicios-table">
        <thead className="table-header">
          <tr>
            <th className="numeric" />
            <th className="numeric">Nombre</th>
            <th className="numeric">Email</th>
            <th className="numeric">Telefono</th>
            <th className="numeric">Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {colaboradores.map((colaborador) => (
            <tr key={colaborador.id}>
              <td>
                <img src={colaborador.photo.url} />
              </td>
              <td className="numeric">{colaborador.name}</td>
              <td className="numeric">{colaborador.email}</td>
              <td className="numeric">{colaborador.phone}</td>
              <td className="numeric">{colaborador.role}</td>
              <td className="numeric">
                {colaborador.franchise?.name || "No asignada"}
              </td>
              <td>
                <div className="d-flex flex-wrap gap-2">
                  <Button
                    className="action-btn btn-editar"
                    size="sm"
                    onClick={() => handleEditar(colaborador)}
                  >
                    <FaEdit className="me-1" /> Editar
                  </Button>
                  <Button
                    className="action-btn btn-eliminar"
                    size="sm"
                    onClick={() => handleEliminar(colaborador)}
                  >
                    <FaTrash className="me-1" /> Eliminar
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal confirmación de eliminación */}
      <Modal
        show={showModalEliminar}
        onHide={() => setShowModalEliminar(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Deseas eliminar el colaborador{" "}
          <strong>{colaboradorAEliminar?.name}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowModalEliminar(false)}
          >
            Cancelar
          </Button>
          <Button variant="danger" onClick={confirmarEliminacion}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal para editar colaborador */}
      <ModalEditarColaborador
        show={showModalEditar}
        handleClose={() => setShowModalEditar(false)}
        colaborador={colaboradorSeleccionado}
        onColaboradorActualizado={handleColaboradorActualizado}
      />

      {/* Modal para crear colaborador */}
      <ModalCrearColaborador
        show={showModalCrear}
        handleClose={() => setShowModalCrear(false)}
        onColaboradorCreado={handleColaboradorCreado}
      />
    </div>
  );
};

export default ColaboradoresPage;
