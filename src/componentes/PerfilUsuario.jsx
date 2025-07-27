import { set } from "date-fns";
import { useEffect, useState } from "react";
import { Form, Button, Row, Col, Image, Modal } from "react-bootstrap";
import { toast } from "react-toastify";

const PerfilUsuario = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [usuario, setUsuario] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [newPhotoFile, setNewPhotoFile] = useState(null);
  const [previewNewPhoto, setPreviewNewPhoto] = useState(null);

  const userId = sessionStorage.getItem("user");

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  useEffect(() => {
    fetch(`${apiUrl}/api/User/GetById/${userId}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo == 200) {
          setUsuario({ ...data.usuario });
          if (data.usuario.photo)
            setPreviewPhoto(
              data.usuario.photo?.url || "https://i.pravatar.cc/100"
            );
        } else {
          toast.error(data.mensaje || "Error al cargar perfil");
          return;
        }
      })
      .catch(() => toast.error("Error al cargar perfil"));
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuario((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoClick = () => {
    setShowPhotoModal(true);
  };

  const handlePhotoInputChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const base64 = await toBase64(file);
    setNewPhotoFile(base64);
    setPreviewNewPhoto(base64);
  };

  const handlePhotoConfirm = () => {
    if (!newPhotoFile) return;
    fetch(`${apiUrl}/api/User/Update/${userId}/Image`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
      body: JSON.stringify(newPhotoFile),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          setPreviewPhoto(newPhotoFile);
          toast.success("Foto actualizada correctamente");
        } else {
          toast.error(data.mensaje || "Error al actualizar foto");
        }
      })
      .catch(() => toast.error("Error al actualizar foto"));

    setShowPhotoModal(false);
    setNewPhotoFile(null);
    setPreviewNewPhoto(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`${apiUrl}/api/User/Update`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
      body: JSON.stringify(usuario),
    })
      .then((res) => {
        if (res.ok) toast.success("Perfil actualizado");
        else toast.error("Error al actualizar perfil");
      })
      .catch(() => toast.error("Error de red"));
  };

  if (!usuario) return <p>Cargando...</p>;

  return (
    <div className="container mt-4">
      <h2>Mi Perfil</h2>
      <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Col md={4}>
            <Form.Group>
              <Form.Label>Foto de perfil</Form.Label>
              <div className="mb-2">
                <Image
                  src={previewPhoto}
                  roundedCircle
                  width={100}
                  height={100}
                  onClick={handlePhotoClick}
                  style={{ cursor: "pointer", border: "2px solid #ccc" }}
                />
              </div>
            </Form.Group>
          </Col>
          <Col md={8}>
            <Form.Group>
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                name="name"
                value={usuario.name || ""}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                name="email"
                type="email"
                value={usuario.email || ""}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Teléfono</Form.Label>
              <Form.Control
                name="phone"
                value={usuario.phone || ""}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Nueva Contraseña</Form.Label>
              <Form.Control
                name="password"
                type="password"
                value={usuario.password || ""}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>

        <Button type="submit" variant="primary">
          Guardar cambios
        </Button>
      </Form>

      {/* Modal para cambiar foto de perfil */}
      <Modal
        show={showPhotoModal}
        onHide={() => setShowPhotoModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Cambiar Foto de Perfil</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Selecciona una nueva foto</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={handlePhotoInputChange}
            />
          </Form.Group>
          {previewNewPhoto && (
            <div className="mt-3">
              <Image
                src={previewNewPhoto}
                roundedCircle
                width={120}
                height={120}
              />
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPhotoModal(false)}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handlePhotoConfirm}>
            Confirmar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PerfilUsuario;
