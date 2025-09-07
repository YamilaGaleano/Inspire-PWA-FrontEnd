import { useEffect, useState } from "react";
import { Modal, Button, Carousel } from "react-bootstrap";

const ModalDetalleSucursal = ({ show, handleClose, sucursal }) => {
  const [portfolio, setPortfolio] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (show && sucursal?.id) {
      fetch(`${apiUrl}/api/Franchise/franchise/${sucursal.id}/portfolio`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.codigo === 200 && Array.isArray(data.portafolio)) {
            setPortfolio(data.portafolio);
          } else {
            setPortfolio([]);
          }
        })
        .catch((err) => {
          console.error("Error al cargar portfolio:", err);
          setPortfolio([]);
        });
    }
  }, [show, sucursal]);

  if (!sucursal) return null;

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Detalle de Sucursal</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p><strong>Nombre:</strong> {sucursal.name}</p>
        <p><strong>Dirección:</strong> {sucursal.address}</p>
        <p><strong>Teléfono:</strong> {sucursal.phone}</p>
        <p><strong>Rating:</strong> {sucursal.rating}</p>

        {sucursal.photo?.url && (
          <img
            src={sucursal.photo.url}
            alt="Foto de la sucursal"
            className="img-fluid rounded mb-3"
          />
        )}

        {portfolio.length > 0 && (
          <>
{portfolio.length > 0 && (
  <>
    <h5 className="mt-3">Portafolio:</h5>
    <div
      className="d-flex gap-3 overflow-auto py-2"
      style={{ whiteSpace: "nowrap", maxWidth: "100%" }}
    >
      {portfolio.map((foto, idx) => (
        <img
          key={idx}
          src={foto.url}
          alt={`Foto ${idx + 1}`}
          className="rounded shadow-sm"
          style={{
            height: "220px",
            objectFit: "cover",
            flex: "0 0 auto",
            borderRadius: "12px",
          }}
        />
      ))}
    </div>
  </>
)}

          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ModalDetalleSucursal;
