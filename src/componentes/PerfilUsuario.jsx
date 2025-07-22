import React, { useEffect, useState } from "react";
import { Form, Button, Row, Col, Image } from "react-bootstrap";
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
  const userId = sessionStorage.getItem("user");

  useEffect(() => {
    fetch(`${apiUrl}/api/User/GetById/${userId}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Perfil cargado:", data);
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

  const handlePhotoChange = (e) => {
    // Img a Base64 y api endpoint para editar foto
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
                />
              </div>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
              />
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
              <Form.Label>Contraseña</Form.Label>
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
    </div>
  );
};

export default PerfilUsuario;
