import { useEffect, useState } from "react";
import { Table, Button, Modal, Image, Form } from "react-bootstrap";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import ModalCrearColaborador from "./ModalCrearColaborador";
import ModalEditarColaborador from "./ModalEditarColaborador";
import { toast } from "react-toastify";

//generalizar estilos
import "../../styles/ServiciosPage.css";

const ColaboradoresPage = () => {
  const [colaboradores, setColaboradores] = useState([]);
  const [showModalCrear, setShowModalCrear] = useState(false);
  const [showModalEditar, setShowModalEditar] = useState(false);
  const [showModalEliminar, setShowModalEliminar] = useState(false);
  const [colaboradorAEliminar, setColaboradorAEliminar] = useState(null);
  const [colaboradorSeleccionado, setColaboradorSeleccionado] = useState(null);
  const [showModalFoto, setShowModalFoto] = useState(false);
  const [colaboradorParaFoto, setColaboradorParaFoto] = useState(null);
  const [previewNuevaFoto, setPreviewNuevaFoto] = useState(null);
  const [fotoBase64, setFotoBase64] = useState(null);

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

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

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
      console.log("Usuarios actualizados:", data.usuarios);
      if (data.codigo === 200) {
        setColaboradores(data.usuarios);
      } else {
        toast.error("Error al refrescar usuarios");
      }
    } catch {
      toast.error("Error al obtener los usuarios");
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
        toast.success("Usuario eliminado correctamente");
      } else {
        toast.error(data.mensaje || "Error al eliminar usuario");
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
        <h2>Usuarios</h2>
        <Button variant="success" onClick={() => setShowModalCrear(true)}>
          <FaPlus className="me-2" /> Nuevo usuario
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
                <div
                  className="foto-wrapper"
                  onClick={() => {
                    setColaboradorParaFoto(colaborador);
                    setPreviewNuevaFoto(colaborador.photo?.url);
                    setShowModalFoto(true);
                  }}
                >
                  <Image
                    src={colaborador.photo.url || "https://i.pravatar.cc/100"}
                    roundedCircle
                    width={60}
                    height={60}
                    className="foto-editable"
                    onClick={() => {
                      setColaboradorParaFoto(colaborador);
                      setPreviewNuevaFoto(colaborador.photo?.url);
                      setShowModalFoto(true);
                    }}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      objectFit: "cover",
                      cursor: "pointer",
                      border: "2px solid #ddd",
                    }}
                  />
                  <span className="icono-editar">
                    <i className="fas fa-edit"></i>
                  </span>
                </div>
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
          ¿Deseas eliminar el usuario{" "}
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

      {/* Modal para cambiar foto de perfil */}
      <Modal
        show={showModalFoto}
        onHide={() => setShowModalFoto(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Cambiar Foto de Perfil</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Seleccionar nueva foto</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const base64 = await toBase64(file);
                setFotoBase64(base64);
                setPreviewNuevaFoto(base64);
              }}
            />
          </Form.Group>
          {previewNuevaFoto && (
            <div className="mt-3 text-center">
              <Image
                src={previewNuevaFoto}
                alt="Vista previa"
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
                roundedCircle
                width={120}
                height={120}
              />
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModalFoto(false)}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            onClick={async () => {
              if (!fotoBase64 || !colaboradorParaFoto) return;

              try {
                const res = await fetch(
                  `${apiUrl}/api/User/Update/${colaboradorParaFoto.id}/Image`,
                  {
                    method: "PUT",
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: `Bearer ${sessionStorage.getItem(
                        "token"
                      )}`,
                    },
                    body: JSON.stringify(fotoBase64),
                  }
                );

                const data = await res.json();
                if (data.codigo === 200) {
                  toast.success("Foto actualizada");
                  setColaboradores((prev) =>
                    prev.map((col) =>
                      col.id === colaboradorParaFoto.id
                        ? { ...col, photo: { url: data.url } }
                        : col
                    )
                  );
                  setShowModalFoto(false);
                } else {
                  toast.error(data.mensaje || "Error al actualizar foto");
                }
              } catch {
                toast.error("Error al actualizar foto");
              }
            }}
          >
            Confirmar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ColaboradoresPage;
