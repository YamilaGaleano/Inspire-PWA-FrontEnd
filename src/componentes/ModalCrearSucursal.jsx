import { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";

const ModalCrearSucursal = ({ show, handleClose, onSucursalCreada }) => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    photoFile: null,
    photoBase64: "",
  });

  const apiUrl = import.meta.env.VITE_API_URL;

  const resetForm = () => {
    setFormData({
      name: "",
      address: "",
      phone: "",
      photoFile: null,
      photoBase64: "",
    });
  };

  useEffect(() => {
    if (show) {
      resetForm();
    }
  }, [show]);

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const base64 = await toBase64(file);
      setFormData((prev) => ({
        ...prev,
        photoFile: file,
        photoBase64: base64,
      }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevaSucursal = {
      id: 0,
      name: formData.name,
      address: formData.address,
      phone: formData.phone,
      photo: { url: "" }, // La API espera un objeto Photo, aunque lo principal es `photoBase64`
      photoBase64: formData.photoBase64,
    };

    try {
      const res = await fetch(`${apiUrl}/api/Franchise/Create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(nuevaSucursal),
      });

      const data = await res.json();

      if (res.ok && data.codigo === 200) {
        toast.success("Sucursal creada correctamente");
        onSucursalCreada(); // refresca lista
        handleClose(); // cierra modal
      } else {
        toast.error(data.mensaje || "Ocurrió un error al crear la sucursal");
      }
    } catch (error) {
      toast.error("Error al conectar con el servidor");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Nueva Sucursal</Modal.Title>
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
            <Form.Label>Dirección</Form.Label>
            <Form.Control
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Teléfono</Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Foto</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              required
            />
          </Form.Group>

          <div className="d-flex justify-content-end">
            <Button variant="secondary" onClick={handleClose} className="me-2">
              Cancelar
            </Button>
            <Button type="submit" variant="success">
              Crear sucursal
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default ModalCrearSucursal;
