import { useState, useEffect } from "react";
import { Modal, Button, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import {ModalCambiarPassword} from "./ModalCambiarPassword";

const ModalEditarColaborador = ({
  show,
  handleClose,
  colaborador,
  onColaboradorActualizado,
}) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [formData, setFormData] = useState({
    id: 0,
    name: "",
    email: "",
    phone: "",
    password: "",
    franchiseId: 0,
    role: "",
  });

  const [showPasswordModal, setShowPasswordModal] = useState(false);

  useEffect(() => {
    if (colaborador && show) {
      const franchiseId = colaborador.franchiseId;

      setFormData({ ...colaborador, franchiseId });
      fetchFranchises();
    }
  }, [colaborador, show]);

  const [franchises, setFranchises] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const fetchFranchises = async () => {
    try {
      const res = await fetch(`${apiUrl}/api/Franchise`);
      const data = await res.json();

      if (res.ok && data.codigo === 200 && Array.isArray(data.sucursales)) {
        setFranchises(data.sucursales);
      } else {
        toast.error("No se pudieron cargar las sucursales");
      }
    } catch {
      toast.error("Error al cargar las sucursales");
    }
  };

  const handleFranchiseChange = (e) => {
    const id = e.target.value === "" ? null : Number(e.target.value);

    const selected = franchises.find((f) => f.id === id);
    setFormData((prev) => ({
      ...prev,
      franchiseId: id,
    }));
  };

  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const toUpdate = {
        id: formData.id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        franchiseId: formData.franchiseId,
        role: formData.role,
      };
      const res = await fetch(`${apiUrl}/api/User/Update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(toUpdate),
      });

      const data = await res.json();

      if (data.codigo === 200) {
        onColaboradorActualizado({ ...formData });
        toast.success("Usuario actualizado correctamente");
        handleClose();
      } else {
        toast.error(data.mensaje || "Ocurrió un error");
      }
    } catch (error) {
      console.error("Error al actualizar usuario:", error);
      toast.error("Ocurrió un error al actualizar el usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Modal editar */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Editar Usuario</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Contraseña</Form.Label>
              <div className="d-flex align-items-center">
                <Form.Control
                  type="password"
                  name="password"
                  value="••••••••"
                  disabled
                  className="me-2"
                />
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => setShowPasswordModal(true)}
                >
                  Modificar
                </Button>
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Telefono</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Sucursal</Form.Label>
              <Form.Select
                onChange={handleFranchiseChange}
                value={formData.franchiseId ?? ""}
                required
              >
                <option value="">Seleccioná una sucursal</option>
                {franchises.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button
                variant="secondary"
                onClick={handleClose}
                className="me-2"
              >
                Cancelar
              </Button>
              <Button variant="primary" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                    />{" "}
                    Guardando...
                  </>
                ) : (
                  "Guardar cambios"
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Modal para cambiar contraseña */}
      <ModalCambiarPassword
        show={showPasswordModal}
        onHide={() => setShowPasswordModal(false)}
        userId={formData.id}
      />
    </>
  );
};

export default ModalEditarColaborador;
