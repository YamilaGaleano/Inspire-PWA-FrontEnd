import { Modal, Button, Spinner } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";

const ModalEliminarColaborador = ({
  show,
  onHide,
  colaborador,
  onConfirmar,
  loading,
}) => {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirmar eliminación</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        ¿Deseas eliminar el usuario{" "}
        <strong>{colaborador?.name}</strong>?
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide} disabled={loading}>
          Cancelar
        </Button>
        <Button
          variant="danger"
          onClick={onConfirmar}
          disabled={loading}
        >
          {loading ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />{" "}
              Eliminando...
            </>
          ) : (
            <>
              <FaTrash className="me-1" /> Eliminar
            </>
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ModalEliminarColaborador;
