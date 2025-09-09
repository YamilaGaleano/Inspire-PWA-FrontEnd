import { useState } from "react";
import { Modal, Button, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";

const ModalCambiarPassword = ({
  show,
  onHide,
  userId,
  onPasswordChanged,
}) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [passwordData, setPasswordData] = useState({
    newPassword: "",
    confirmNewPassword: "",
  });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState({});

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });

    // Limpiar errores cuando el usuario escribe
    if (passwordErrors[name]) {
      setPasswordErrors({ ...passwordErrors, [name]: "" });
    }
  };

  // Función para validar la contraseña
  const validatePassword = () => {
    const errors = {};

    if (!passwordData.newPassword) {
      errors.newPassword = "La nueva contraseña es requerida";
    } else {
      // Validar con la misma regex del backend: al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial
      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

      if (!passwordRegex.test(passwordData.newPassword)) {
        errors.newPassword =
          "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial";
      }
    }

    if (!passwordData.confirmNewPassword) {
      errors.confirmNewPassword = "Debes confirmar la contraseña";
    } else if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      errors.confirmNewPassword = "Las contraseñas no coinciden";
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Función para enviar la nueva contraseña
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (!validatePassword()) {
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch(`${apiUrl}/api/User/Update/${userId}/Password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(passwordData.newPassword),
      });

      const data = await res.json();

      if (data.codigo === 200) {
        toast.success("Contraseña actualizada correctamente");
        onHide();
        setPasswordData({ newPassword: "", confirmNewPassword: "" });
        setPasswordErrors({});
        if (onPasswordChanged) {
          onPasswordChanged();
        }
      } else {
        toast.error(
          data.mensaje || "Ocurrió un error al actualizar la contraseña"
        );
      }
    } catch (error) {
      console.error("Error al actualizar contraseña:", error);
      toast.error("Ocurrió un error al actualizar la contraseña");
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleClose = () => {
    setPasswordData({ newPassword: "", confirmNewPassword: "" });
    setPasswordErrors({});
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Cambiar Contraseña</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handlePasswordSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Nueva Contraseña</Form.Label>
            <Form.Control
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              isInvalid={!!passwordErrors.newPassword}
              placeholder="Ingresa la nueva contraseña"
            />
            <Form.Control.Feedback type="invalid">
              {passwordErrors.newPassword}
            </Form.Control.Feedback>
            <Form.Text className="text-muted">
              {passwordErrors.confirmNewPassword}
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Confirmar Contraseña</Form.Label>
            <Form.Control
              type="password"
              name="confirmNewPassword"
              value={passwordData.confirmNewPassword}
              onChange={handlePasswordChange}
              isInvalid={!!passwordErrors.confirmNewPassword}
              placeholder="Confirma la nueva contraseña"
            />
            <Form.Control.Feedback type="invalid">
              {passwordErrors.confirmNewPassword}
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-flex justify-content-end">
            <Button variant="secondary" onClick={handleClose} className="me-2">
              Cancelar
            </Button>
            <Button variant="primary" type="submit" disabled={passwordLoading}>
              {passwordLoading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                  />{" "}
                  Actualizando...
                </>
              ) : (
                "Actualizar contraseña"
              )}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export { ModalCambiarPassword };
