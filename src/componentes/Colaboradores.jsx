import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import "../styles/colaboradores.css";

const Colaboradores = () => {
  const { id } = useParams();
  const [colaboradores, setColaboradores] = useState([]);
  const [promedioGlobal, setPromedioGlobal] = useState(0);

  useEffect(() => {
    fetch(`https://localhost:7257/api/Collaborator/GetByFranchiseId/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          setColaboradores(data.colaboradores);

          const suma = data.colaboradores.reduce((acc, colab) => acc + colab.averageRating, 0);
          setPromedioGlobal((suma / data.colaboradores.length).toFixed(1));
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
        </p>

        <p className="text-center text-muted">
          Total colaboradores: {colaboradores.length} | Promedio general: {promedioGlobal} ⭐
        </p>

        <div className="scroll-wrapper mt-4">
          <div className="scroll-container">
            {colaboradores.map((colab) => (
              <div key={colab.id} className="card-wrapper scroll-snap-item">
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
                    <Card.Text>Valoración: ⭐ {colab.rating}</Card.Text>
                    <Card.Text className="fst-italic text-muted">
                      “Excelente servicio y atención.” {/* Comentario simulado */}
                    </Card.Text>
                    <Button variant="dark" size="sm">Reservar turno</Button>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Colaboradores;
