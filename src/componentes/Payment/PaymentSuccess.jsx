import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const PaymentSuccess = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Configurar back_url para que contenga el appointmentId
  const appointmentDate = searchParams.get("appointmentDate");

  useEffect(() => {
    const markAsPaid = async () => {
      if (!appointmentDate) {
        console.error(
          "No se proporcionó appointmentDate en los parámetros de búsqueda"
        );
        return;
      }

      try {
        //definir endpoint
        const response = await fetch(`${apiUrl}/api/Appointment/MarkAsPaid`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(appointmentDate),
        });

        const data = await response.json();
        console.log("Respuesta de MarkAsPaid:", data);
        if (!response.ok) {
          throw new Error(
            `Error: ${data.mensaje || "Error al marcar como pagado"}`
          );
        }
      } catch (error) {
        console.error("Error al marcar como pagado:", error);
      }
    };

    markAsPaid();
  }, [appointmentDate, apiUrl]);

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4 p-sm-5 text-center">
                <div className="mb-3">
                  <i
                    className="bi bi-check-circle-fill"
                    style={{ fontSize: 64 }}
                  ></i>
                </div>

                <h1 className="fw-bold mb-2">Pago Exitoso</h1>
                <p className="text-muted mb-4">
                  Gracias por su pago. Su transacción ha sido procesada con
                  éxito.
                </p>

                <div className="d-grid gap-2">
                  <Button
                    variant="success"
                    size="lg"
                    onClick={() => navigate("/")}
                  >
                    Volver al inicio
                  </Button>
                </div>
                {appointmentDate && (
                  <div className="mt-4 small text-muted">
                    Fecha: {appointmentDate}
                  </div>
                )}
              </Card.Body>
            </Card>
            <div className="py-3" />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default PaymentSuccess;
