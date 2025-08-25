import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const PaymentFailure = () => {
  const navigate = useNavigate();

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4 p-sm-5 text-center">
                <div className="mb-3">
                  <i
                    className="bi bi-x-circle-fill text-danger"
                    style={{ fontSize: 64 }}
                  ></i>
                </div>

                <h1 className="fw-bold mb-2 text-danger">Pago Fallido</h1>
                <p className="text-muted mb-4">
                  Lo sentimos, hubo un problema con su pago. Por favor, inténtelo de nuevo.
                </p>

                <div className="d-grid gap-2">
                  <Button
                    variant="danger"
                    size="lg"
                    onClick={() => navigate("/")}
                  >
                    Volver al inicio
                  </Button>
                </div>
              </Card.Body>
            </Card>

            <div className="py-3" />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default PaymentFailure;

