import { Card, Button } from "react-bootstrap";
import { FaEdit, FaTrash, FaBox, FaStore } from "react-icons/fa";

const currency = (n) =>
  new Intl.NumberFormat("es-UY", {
    style: "currency",
    currency: "UYU",
  }).format(n ?? 0);

export default function ProductoCard({ p, onEditar, onEliminar }) {
  // Color del stock según nivel
  const stockLevel =
    p.stock === 0 ? "danger" : p.stock <= 5 ? "warning" : "success";

  return (
    <Card className="producto-card h-100">
      {/* Imagen del producto o fallback genérica */}
      <div className="producto-media">
        <img
          src={
            p.imageUrl ||
            "https://cdn-icons-png.flaticon.com/512/679/679922.png"
          }
          alt={p.name || "Producto genérico"}
          loading="lazy"
          style={{
            width: "100%",
            height: "180px",
            objectFit: "contain",
            background: "#f9f9f9",
            padding: "1rem",
          }}
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <Card.Title className="producto-title mb-1">{p.name}</Card.Title>
          <span className="badge rounded-pill bg-light text-dark d-inline-flex align-items-center gap-1">
            <FaStore size={12} />
            {p.franchiseName ?? "Sin franquicia"}
          </span>
        </div>

        <Card.Text className="text-muted producto-desc">
          {p.description || "Sin descripción"}
        </Card.Text>

        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <strong className="producto-price">{currency(p.price)}</strong>
            <span
              className={`badge bg-${stockLevel} d-inline-flex align-items-center gap-1`}
            >
              <FaBox size={12} />
              Stock: {p.stock}
            </span>
          </div>

          <div className="text-muted small mb-3">
            {p.comission > 0 ? `Comisión: ${p.comission}%` : "Sin comisión"}
          </div>

          <div className="d-flex gap-2">
            <Button
              variant="warning"
              className="flex-fill btn-action"
              onClick={() => onEditar(p)}
            >
              <FaEdit className="me-1" /> Editar
            </Button>
            <Button
              variant="danger"
              className="flex-fill btn-action"
              onClick={() => onEliminar(p)}
            >
              <FaTrash className="me-1" /> Eliminar
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
