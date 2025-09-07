import { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";

const ModalEditarSucursal = ({ show, handleClose, sucursal, onGuardado }) => {
  const apiUrl = import.meta.env.VITE_API_URL;

  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fotoBase64, setFotoBase64] = useState("");      // solo base64 si el usuario cambia la foto
  const [fotoPreview, setFotoPreview] = useState("");    // preview (url existente o nueva)
  const [fotoCambiada, setFotoCambiada] = useState(false);
  const [archivoPortfolio, setArchivoPortfolio] = useState(null);

  useEffect(() => {
    if (show && sucursal) {
      setNombre(sucursal.name || "");
      setDireccion(sucursal.address || "");
      setTelefono(sucursal.phone || "");
      setFotoPreview(sucursal.photo?.url || ""); // mostrar la actual
      setFotoBase64("");                         // no enviar nada hasta que el usuario cambie
      setFotoCambiada(false);
      setArchivoPortfolio(null);
    }
  }, [show, sucursal]);

  const handleActualizar = async () => {
    if (!sucursal?.id) return toast.error("Sucursal no válida");

    const body = {
      id: sucursal.id,
      name: (nombre || "").trim(),
      address: (direccion || "").trim(),
      phone: (telefono || "").trim(),
    };


    if (fotoCambiada && fotoBase64) {
      body.photoBase64 = fotoBase64; 
    }

    console.log("body", JSON.stringify(body))

    try {
      const response = await fetch(`${apiUrl}/api/Franchise/Update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(body),
      });

      let data = null;
      try { data = await response.json(); } catch {}

      if (response.ok && (!data || data?.codigo === 200)) {
        toast.success("Sucursal actualizada correctamente");
        onGuardado?.();
        handleClose();
      } else {
        toast.error(data?.mensaje || "Error al actualizar");
      }
    } catch (err) {
      console.log(err);
      toast.error("Error de red");
    }
  };

  const handleArchivoFoto = (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result;           
      const base64SinHeader = String(result).split(",")[1] || "";
      setFotoBase64(base64SinHeader);
      setFotoPreview(String(result));
      setFotoCambiada(true);
    };
    reader.readAsDataURL(archivo);
  };

  const handleAgregarPortfolio = async () => {
    if (!archivoPortfolio) return toast.error("Selecciona una imagen primero");

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = String(reader.result).split(",")[1] || "";

      try {
        const response = await fetch(
          `${apiUrl}/api/Franchise/franchise/${sucursal.id}/portfolio`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${sessionStorage.getItem("token")}`,
            },
            body: JSON.stringify(base64),
          }
        );

        let data = null;
        try { data = await response.json(); } catch {}

        if (response.ok && data?.codigo === 200) {
          toast.success("Imagen agregada al portafolio");
          setArchivoPortfolio(null);
        } else {
          toast.error(data?.mensaje || "Error al subir la imagen");
        }
      } catch (err) {
        console.error(err);
        toast.error("Error al subir imagen");
      }
    };

    reader.readAsDataURL(archivoPortfolio);
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Editar Sucursal</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control value={nombre} onChange={(e) => setNombre(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Dirección</Form.Label>
            <Form.Control value={direccion} onChange={(e) => setDireccion(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Teléfono</Form.Label>
            <Form.Control value={telefono} onChange={(e) => setTelefono(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Foto de portada</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={handleArchivoFoto} />
            {fotoPreview && (
              <img
                src={fotoPreview}
                alt="Preview"
                className="mt-2 rounded"
                style={{ maxWidth: "100%", height: "200px", objectFit: "cover" }}
              />
            )}
          </Form.Group>

          <hr />
          <h5>Agregar al portafolio</h5>
          <Form.Group>
            <Form.Label>Seleccionar imagen</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={(e) => setArchivoPortfolio(e.target.files?.[0] || null)}
            />
            <Button
              variant="outline-primary"
              className="mt-2"
              onClick={handleAgregarPortfolio}
            >
              Subir al portfolio
            </Button>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancelar
        </Button>
        <Button variant="primary" onClick={handleActualizar}>
          Guardar cambios
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ModalEditarSucursal;
