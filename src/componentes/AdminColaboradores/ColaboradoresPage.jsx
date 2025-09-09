import { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Image,
  Form,
  Card,
  Row,
  Col,
} from "react-bootstrap";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import ModalCrearColaborador from "./ModalCrearColaborador";
import ModalEditarColaborador from "./ModalEditarColaborador";
import ModalEliminarColaborador from "./ModalEliminarColaborador";
import { toast } from "react-toastify";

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
  const [loadingEliminar, setLoadingEliminar] = useState(false);
  const [loading, setLoading] = useState(true);

  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    obtenerColaboradores();
  }, []);

  const obtenerColaboradores = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${apiUrl}/api/User/GetAll`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      if (data.codigo === 200) {
        setColaboradores(data.usuarios);
      } else {
        console.error(data.mensaje);
        toast.error("Error al cargar colaboradores");
      }
    } catch (err) {
      console.error("Error: ", err);
      toast.error("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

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
    await obtenerColaboradores();
    setShowModalCrear(false);
  };

  const confirmarEliminacion = async () => {
    setLoadingEliminar(true);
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
        setColaboradores((prev) =>
          prev.filter((c) => c.id !== colaboradorAEliminar.id)
        );
        toast.success("Usuario eliminado correctamente");
      } else {
        toast.error(data.mensaje || "Error al eliminar usuario");
      }
    } catch (err) {
      console.error("Error: ", err);
      toast.error("Error al eliminar usuario");
    } finally {
      setLoadingEliminar(false);
      setShowModalEliminar(false);
      setColaboradorAEliminar(null);
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "50vh" }}
      >
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando colaboradores...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-3">
      {/* Header */}
      <Row className="align-items-center mb-4">
        <Col xs={12} md={6}>
          <h1 className="h3 mb-2 mb-md-0">Gestión de Usuarios</h1>
          <p className="text-muted mb-0 d-none d-md-block">
            Administra los usuarios del sistema
          </p>
        </Col>
        <Col xs={12} md={2} className="text-md-end">
          <Button
            variant="success"
            onClick={() => setShowModalCrear(true)}
            size="sm"
            className="w-100 w-md-auto"
            style={{ minWidth: "auto" }}
          >
            <FaPlus className="me-1" />
            <span className="d-none d-md-inline">Nuevo</span>
            <span className="d-md-none">Nuevo usuario</span>
          </Button>
        </Col>
      </Row>

      {/* Cards para vista móvil */}
      <div className="d-md-none">
        {colaboradores.length === 0 ? (
          <Card className="text-center py-4">
            <Card.Body>
              <p className="text-muted mb-0">No hay usuarios registrados</p>
            </Card.Body>
          </Card>
        ) : (
          colaboradores.map((colaborador) => (
            <Card key={colaborador.id} className="mb-3 shadow-sm">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <Image
                    src={colaborador.photo?.url || "https://i.pravatar.cc/100"}
                    roundedCircle
                    width={60}
                    height={60}
                    style={{
                      width: 60,
                      height: 60,
                      objectFit: "cover",
                      border: "2px solid #dee2e6",
                    }}
                    onClick={() => {
                      setColaboradorParaFoto(colaborador);
                      setPreviewNuevaFoto(colaborador.photo?.url);
                      setShowModalFoto(true);
                    }}
                    className="cursor-pointer"
                  />
                  <div className="ms-3">
                    <h6 className="mb-0">{colaborador.name}</h6>
                    <small className="text-muted">{colaborador.email}</small>
                  </div>
                </div>

                <Row className="small mb-2">
                  <Col xs={6}>
                    <strong>Teléfono:</strong>
                    <br />
                    {colaborador.phone || "N/A"}
                  </Col>
                  <Col xs={6}>
                    <strong>Rol:</strong>
                    <br />
                    {colaborador.role}
                  </Col>
                </Row>

                <div className="mb-2">
                  <strong>Sucursal:</strong>
                  <br />
                  {colaborador.franchise?.name || "No asignada"}
                </div>

                <div className="d-flex gap-2 mt-3">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleEditar(colaborador)}
                    className="flex-fill"
                  >
                    <FaEdit className="me-1" /> Editar
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleEliminar(colaborador)}
                    className="flex-fill"
                  >
                    <FaTrash className="me-1" /> Eliminar
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))
        )}
      </div>

      {/* Table para desktop */}
      <div className="d-none d-md-block">
        <Card>
          <Card.Body className="p-0">
            <div className="table-responsive">
              <Table hover className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th style={{ width: "80px" }}>Foto</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Teléfono</th>
                    <th>Rol</th>
                    <th>Sucursal</th>
                    <th style={{ width: "150px" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {colaboradores.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-4">
                        <p className="text-muted mb-0">
                          No hay usuarios registrados
                        </p>
                      </td>
                    </tr>
                  ) : (
                    colaboradores.map((colaborador) => (
                      <tr key={colaborador.id}>
                        <td>
                          <div
                            className="foto-editable-container"
                            onClick={() => {
                              setColaboradorParaFoto(colaborador);
                              setPreviewNuevaFoto(colaborador.photo?.url);
                              setShowModalFoto(true);
                            }}
                          >
                            <Image
                              src={
                                colaborador.photo?.url ||
                                "https://i.pravatar.cc/100"
                              }
                              roundedCircle
                              width={50}
                              height={50}
                              style={{
                                width: 45,
                                height: 45,
                                objectFit: "cover",
                                border: "2px solid #dee2e6",
                                transition: "opacity 0.2s ease",
                              }}
                              onClick={() => {
                                setColaboradorParaFoto(colaborador);
                                setPreviewNuevaFoto(colaborador.photo?.url);
                                setShowModalFoto(true);
                              }}
                            />
                          </div>
                        </td>
                        <td className="align-middle">{colaborador.name}</td>
                        <td className="align-middle">{colaborador.email}</td>
                        <td className="align-middle">
                          {colaborador.phone || "N/A"}
                        </td>
                        <td className="align-middle">
                          <span className="badge bg-primary">
                            {colaborador.role}
                          </span>
                        </td>
                        <td className="align-middle">
                          {colaborador.franchise?.name || "No asignada"}
                        </td>
                        <td className="align-middle">
                          <div className="d-flex gap-2">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => handleEditar(colaborador)}
                            >
                              <FaEdit />
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleEliminar(colaborador)}
                            >
                              <FaTrash />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* Modals */}
      <ModalEliminarColaborador
        show={showModalEliminar}
        onHide={() => setShowModalEliminar(false)}
        colaborador={colaboradorAEliminar}
        onConfirmar={confirmarEliminacion}
        loading={loadingEliminar}
      />

      <ModalEditarColaborador
        show={showModalEditar}
        handleClose={() => setShowModalEditar(false)}
        colaborador={colaboradorSeleccionado}
        onColaboradorActualizado={handleColaboradorActualizado}
      />

      <ModalCrearColaborador
        show={showModalCrear}
        handleClose={() => setShowModalCrear(false)}
        onColaboradorCreado={handleColaboradorCreado}
      />

      <Modal
        show={showModalFoto}
        onHide={() => setShowModalFoto(false)}
        centered
        size="lg"
      >
        <Modal.Header closeButton className="py-3">
          <Modal.Title>Cambiar Foto de Perfil</Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-3">
          <Form.Group>
            <Form.Label>Seleccionar nueva foto</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                if (file.size > 2 * 1024 * 1024) {
                  toast.error("La imagen debe ser menor a 2MB");
                  return;
                }
                const base64 = await toBase64(file);
                setFotoBase64(base64);
                setPreviewNuevaFoto(base64);
              }}
              size="sm"
            />
          </Form.Group>
          {previewNuevaFoto && (
            <div className="text-center mt-3">
              <Image
                src={previewNuevaFoto}
                alt="Vista previa"
                style={{
                  width: 120,
                  height: 120,
                  objectFit: "cover",
                }}
                roundedCircle
                className="shadow"
              />
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="py-2">
          <Button
            variant="outline-secondary"
            onClick={() => setShowModalFoto(false)}
            size="sm"
          >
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
                  toast.success("Foto actualizada correctamente");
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
            size="sm"
          >
            Confirmar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ColaboradoresPage;
