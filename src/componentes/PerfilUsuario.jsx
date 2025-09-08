import { useEffect, useState } from "react";
import { Form, Button, Row, Col, Image, Modal, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import { ModalCambiarPassword } from "./AdminColaboradores/ModalCambiarPassword";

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
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const userId = sessionStorage.getItem("user");

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  useEffect(() => {
    setLoading(true);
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
        }
      })
      .catch(() => toast.error("Error al cargar perfil"))
      .finally(() => setLoading(false));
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

    if (file.size > 2 * 1024 * 1024) {
      toast.error("La imagen debe ser menor a 2MB");
      return;
    }

    const base64 = await toBase64(file);
    setNewPhotoFile(base64);
    setPreviewNewPhoto(base64);
  };

  const handlePhotoConfirm = () => {
    if (!newPhotoFile) return;
    
    setLoading(true);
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
          setShowPhotoModal(false);
        } else {
          toast.error(data.mensaje || "Error al actualizar foto");
        }
      })
      .catch(() => toast.error("Error al actualizar foto"))
      .finally(() => {
        setLoading(false);
        setNewPhotoFile(null);
        setPreviewNewPhoto(null);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    fetch(`${apiUrl}/api/User/Update`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
      body: JSON.stringify(usuario),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          toast.success("Perfil actualizado correctamente");
        } else {
          toast.error(data.mensaje || "Error al actualizar perfil");
        }
      })
      .catch(() => toast.error("Error de red"))
      .finally(() => setLoading(false));
  };

  if (loading && !usuario.name) return <div className="container mt-4 text-center"><p>Cargando perfil...</p></div>;

  return (
    <div className="container mt-3">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <Card className="shadow-sm">
            <Card.Header className="bg-primary text-white py-3">
              <h5 className="mb-0 text-center">Mi Perfil</h5>
            </Card.Header>
            <Card.Body className="p-3 p-md-4">
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  {/* Sección de Foto - Ahora ocupa toda la fila en mobile */}
                  <Col xs={12} className="text-center">
                    <Form.Group>
                      <div className="d-flex flex-column align-items-center">
                        <Image
                          src={previewPhoto || "https://i.pravatar.cc/100"}
                          roundedCircle
                          width={120}
                          height={120}
                          onClick={handlePhotoClick}
                          style={{ 
                            cursor: "pointer", 
                            border: "3px solid #dee2e6",
                            objectFit: "cover"
                          }}
                          className="shadow mb-2"
                        />
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={handlePhotoClick}
                          className="w-auto"
                          style={{ fontSize: "0.8rem" }}
                        >
                          Cambiar foto
                        </Button>
                      </div>
                    </Form.Group>
                  </Col>

                  {/* Campos del formulario */}
                  <Col xs={12}>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold">Nombre</Form.Label>
                      <Form.Control
                        name="name"
                        value={usuario.name || ""}
                        onChange={handleChange}
                        placeholder="Ingresa tu nombre"
                        className="border-primary"
                        size="sm"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold">Email</Form.Label>
                      <Form.Control
                        name="email"
                        type="email"
                        value={usuario.email || ""}
                        onChange={handleChange}
                        placeholder="Ingresa tu email"
                        className="border-primary"
                        size="sm"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold">Teléfono</Form.Label>
                      <Form.Control
                        name="phone"
                        value={usuario.phone || ""}
                        onChange={handleChange}
                        placeholder="Ingresa tu teléfono"
                        className="border-primary"
                        size="sm"
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="fw-semibold">Contraseña</Form.Label>
                      <div className="d-flex align-items-center gap-2">
                        <Form.Control
                          type="password"
                          value="••••••••"
                          disabled
                          className="border-primary"
                          size="sm"
                          style={{ maxWidth: "150px" }}
                        />
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => setShowPasswordModal(true)}
                          className="flex-shrink-0"
                        >
                          Modificar
                        </Button>
                      </div>
                    </Form.Group>
                  </Col>
                </Row>

                {/* Botón Guardar - más pequeño y centrado */}
                <div className="text-center mt-3">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="md"
                    disabled={loading}
                    style={{ minWidth: "120px" }}
                  >
                    {loading ? "Guardando..." : "Guardar cambios"}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </div>

      {/* Modal para cambiar foto */}
      <Modal
        show={showPhotoModal}
        onHide={() => setShowPhotoModal(false)}
        centered
        size="lg"
      >
        <Modal.Header closeButton className="py-2">
          <Modal.Title className="fs-6">Cambiar Foto de Perfil</Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-3">
          <Form.Group className="mb-3">
            <Form.Label className="small">Selecciona una nueva foto (Máx. 2MB)</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={handlePhotoInputChange}
              className="border-primary"
              size="sm"
            />
          </Form.Group>
          {previewNewPhoto && (
            <div className="text-center mt-3">
              <p className="fw-semibold small">Vista previa:</p>
              <Image
                src={previewNewPhoto}
                roundedCircle
                width={100}
                height={100}
                className="shadow"
                style={{ objectFit: "cover" }}
              />
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="py-2">
          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => {
              setShowPhotoModal(false);
              setNewPhotoFile(null);
              setPreviewNewPhoto(null);
            }}
          >
            Cancelar
          </Button>
          <Button 
            variant="primary" 
            size="sm"
            onClick={handlePhotoConfirm}
            disabled={!newPhotoFile || loading}
          >
            {loading ? "Subiendo..." : "Confirmar"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal para cambiar contraseña */}
      <ModalCambiarPassword
        show={showPasswordModal}
        onHide={() => setShowPasswordModal(false)}
        userId={userId}
      />
    </div>
  );
};

export default PerfilUsuario;