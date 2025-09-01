import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { useState, useEffect } from "react";

const diasSemana = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

const ModalEditarDisponibilidad = ({ show, handleClose, onSave, horarios = [] }) => {
  const [disponibilidad, setDisponibilidad] = useState([]);

  useEffect(() => {
    if (show) {
      if (horarios && horarios.length > 0) {
        // Asegura que todos los campos estén definidos
        setDisponibilidad(
          horarios.map(h => ({
            day: h.day ?? 0,
            isOpen: h.isOpen ?? false,
            openTime: h.openTime ?? "",
            closeTime: h.closeTime ?? ""
          }))
        );
      } else {
        // Inicializa los 7 días por defecto
        setDisponibilidad(
          Array.from({ length: 7 }, (_, i) => ({
            day: i,
            isOpen: false,
            openTime: "",
            closeTime: "",
          }))
        );
      }
    }
  }, [show, horarios]);

  const handleGuardar = () => {
    onSave(disponibilidad);
    handleClose();
  };

  const toggleDia = (index) => {
    const nueva = [...disponibilidad];
    nueva[index].isOpen = !nueva[index].isOpen;
    setDisponibilidad(nueva);
  };

  const setHora = (index, tipo, valor) => {
    const nueva = [...disponibilidad];
    nueva[index][tipo] = valor;
    setDisponibilidad(nueva);
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Editar Disponibilidad</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {disponibilidad.map((dia, index) => (
          <Row key={index} className="align-items-center mb-3">
            <Col xs={4}>
              <Form.Check
                type="switch"
                id={`dia-${index}`}
                label={diasSemana[dia.day]}
                checked={dia.isOpen}
                onChange={() => toggleDia(index)}
              />
            </Col>
            <Col xs={4}>
              <Form.Control
                type="time"
                disabled={!dia.isOpen}
                value={dia.openTime ?? ""}
                onChange={(e) => setHora(index, "openTime", e.target.value)}
              />
            </Col>
            <Col xs={4}>
              <Form.Control
                type="time"
                disabled={!dia.isOpen}
                value={dia.closeTime ?? ""}
                onChange={(e) => setHora(index, "closeTime", e.target.value)}
              />
            </Col>
          </Row>
        ))}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancelar
        </Button>
        <Button variant="primary" onClick={handleGuardar}>
          Guardar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ModalEditarDisponibilidad;
