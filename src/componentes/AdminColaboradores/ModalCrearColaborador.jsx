import { useState, useEffect } from "react";
import { Modal, Button, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";

const ModalCrearColaborador = ({ show, handleClose, onColaboradorCreado }) => {
  const [formData, setFormData] = useState({
      name: "",
      email: "",
      password: "",
      phone: "",
      shiftStart: "",
      shiftEnd: "",
      franchiseId: null,
      role: "",
      photoOnlyFront: null,
      newphoto64: "",
  });

  const [franchises, setFranchises] = useState([]);

  const apiUrl = import.meta.env.VITE_API_URL;

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      phone: "",
      shiftStart: "",
      shiftEnd: "",
      franchiseId: null,
      role: "",
      photoOnlyFront: null,
      newphoto64: "",
    });
  };

  useEffect(() => {
    if (show) {
      resetForm();
      fetchFranchises();
    }
  }, [show]);

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const fetchFranchises = async () => {
    try {
      const res = await fetch(`${apiUrl}/api/Franchise`);
      const data = await res.json();

      console.log("Respuesta de franquicias:", data);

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
    fetchUsuarios(id);
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const base64 = await toBase64(file);
      setFormData({ ...formData, photoOnlyFront: file, newphoto64: base64 });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {

    
    e.preventDefault();
    const colaboradorNuevo = {
      ...formData,
      photoOnlyFront: null,
      id: 0,
    };

    console.log("Datos del colaborador a crear:", colaboradorNuevo);
    //console.log("Base64 de la foto:", formData.newphoto64);

    try {
      const res = await fetch(`${apiUrl}/api/User/Create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(colaboradorNuevo),
      });

      const data = await res.json();

      if (data.codigo === 200) {
        onColaboradorCreado();
        toast.success("Colaborador creado correctamente");
        handleClose();
      } else {
        toast.error(data.mensaje || "Ocurrio un error");
      }
    } catch (error) {
      toast.error("Ocurrio un error al crear el colaborador");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Nuevo Colaborador</Modal.Title>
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
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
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
            <Form.Label>Rol</Form.Label>
            <Form.Select
              name="role"
              onChange={handleChange}
              value={formData.role || ""}
              required
            >
              <option value="">Seleccioná un rol</option>
              <option value="Admin">Administrador</option>
              <option value="Collaborator">Colaborador</option>
            </Form.Select>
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

          <Form.Group className="mb-3">
            <Form.Label>Inicio de turno</Form.Label>
            <Form.Control
              type="time"
              name="shiftStart"
              value={formData.shiftStart}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Fin de turno</Form.Label>
            <Form.Control
              type="time"
              name="shiftEnd"
              value={formData.shiftEnd}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Foto de perfil</Form.Label>
            <Form.Control
              type="file"
              name="photoOnlyFront"
              accept="image/*"
              onChange={handlePhotoChange}
              required
            />
          </Form.Group>

          <div className="d-flex justify-content-end">
            <Button variant="secondary" onClick={handleClose} className="me-2">
              Cancelar
            </Button>
            <Button variant="success" type="submit">
              Crear colaborador
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default ModalCrearColaborador;
