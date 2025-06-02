import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import "../styles/colaboradores.css"; // Asegurate que el path sea correcto

const Colaboradores = () => {
  const { id } = useParams();
  const [colaboradores, setColaboradores] = useState([]);

  useEffect(() => {
    fetch(`https://localhost:7257/api/Collaborator/GetByFranchiseId/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          console.log("Colaboradores:", data.colaboradores);
          setColaboradores(data.colaboradores);
        } else {
          console.error("Error en respuesta:", data.mensaje);
        }
      })
      .catch((err) => console.error("Error en fetch:", err));
  }, [id]);

  return (
    <div className="section">
      <Container className="my-4">
        <h1 className="text-center mb-4">Nuestros Colaboradores</h1>
        <p className="text-center">
          Conocé a nuestro talentoso equipo de barberos, cada uno comprometido con brindar una experiencia de calidad y estilo a nuestros clientes.
          En esta sección podrás ver sus perfiles, valoraciones y desempeño dentro de cada sucursal.
        </p>

        <Row className="justify-content-center mt-4">
          {colaboradores.map((colab) => (
            <Col key={colab.id} md={4} className="mb-4">
              <Card className="h-100 text-center card-colaborador">
                <div className="image-container">
                  <Card.Img
                    variant="top"
                    src={`/assets/${colab.photo.url}`}
                    alt={colab.name}
                    className="img-hover"
                  />
                </div>
                <Card.Body>
                  <Card.Title className="fw-bold">{colab.name}</Card.Title>
                  <Card.Text className="mb-1">
                    Valoración: ⭐ {colab.rating}
                  </Card.Text>
                  <Card.Text>Promedio: {colab.averageRating}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Colaboradores;

