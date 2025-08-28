import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Row, Col, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import { getProductsByFranchise } from "../api/productsApi";

const currency = (n) => new Intl.NumberFormat("es-UY", { style: "currency", currency: "UYU" }).format(n ?? 0);

export default function ProductosPorFranquicia() {
  const { id } = useParams();
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const list = await getProductsByFranchise(id);
        setProductos(list);
      } catch (e) {
        toast.error(e.message);
      }
    };
    if (id) load();
  }, [id]);

  return (
    <section className="py-4">
      <div className="container">
        <h1 className="mb-4 text-center">Productos</h1>
        <Row className="g-3">
          {productos.map(p => (
            <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{p.name}</Card.Title>
                  <Card.Text className="text-muted flex-grow-1">{p.description || "—"}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>{currency(p.price)}</strong>
                    <small className="text-muted">Stock: {p.stock}</small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}
