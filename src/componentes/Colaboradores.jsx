import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";

const Colaboradores = () => {
  const { id } = useParams();
  const [colaboradores, setColaboradores] = useState([]);
  const [promedioGlobal, setPromedioGlobal] = useState(0);
  const apiUrl = import.meta.env.VITE_API_URL;

  const scrollRef = useRef(null);

  useEffect(() => {
    if (!id) return;
    fetch(`${apiUrl}/api/Collaborator/GetByFranchiseId/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          const cols = data.colaboradores ?? [];
          setColaboradores(cols);

          // Promedio general (prefiere averageRating; si no hay, usa rating)
          const vals = cols.map((c) =>
            Number(c?.averageRating ?? c?.rating ?? 0)
          );
          const sum = vals.reduce((a, b) => a + b, 0);
          const avg = cols.length ? sum / cols.length : 0;
          setPromedioGlobal(Number(avg.toFixed(1)));
        } else {
          console.error("Error en respuesta:", data.mensaje);
          setColaboradores([]);
          setPromedioGlobal(0);
        }
      })
      .catch((err) => console.error("Error en fetch:", err));
  }, [id]);

  // Rueda vertical -> scroll horizontal (más cómodo en desktop)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // Flechas: desplazar suavemente
  const scrollBy = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section id="colaboradores" className="section">
    <div className="section">
      <Container className="my-4">
        <h1 className="text-center mb-2">Barberos</h1>
        <p className="text-center">
          Conocé a nuestro talentoso equipo de barberos, cada uno comprometido con brindar una experiencia de calidad y estilo a nuestros clientes.
        </p>

        <p className="text-center text-muted mb-3">
          Total colaboradores: {colaboradores.length} 
        </p>

        <div className="colabs-carousel">
          <button
            className="nav-arrow left"
            onClick={() => scrollBy(-300)}
            aria-label="Anterior"
          >
            ‹
          </button>

          <div className="scroll-wrapper" ref={scrollRef}>
            <div className="scroll-container">
              {colaboradores.map((colab) => {
                // Mostrar la misma valoración que antes: rating; si no hay, fallback
                const score =
                  colab?.rating ?? colab?.averageRating ?? 0;

                return (
                  <div key={colab.id} className="card-wrapper">
                    <Card className="h-100 text-center card-colaborador">
                      <div className="image-container">
                        <Card.Img
                          variant="top"
                      src={`${colab.photo?.url}`}
                          alt={colab.name}
                          className="img-hover"
                          loading="lazy"
                        />
                      </div>
                      <Card.Body>
                        <Card.Title className="fw-bold">{colab.name}</Card.Title>
                        <Card.Text>
                          Valoración: ⭝ {score}
                        </Card.Text>
                        {/* Sin botón de reservar */}
                      </Card.Body>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            className="nav-arrow right"
            onClick={() => scrollBy(300)}
            aria-label="Siguiente"
          >
            ›
          </button>
        </div>
      </Container>
    </div>
    </section>
  );
};

export default Colaboradores;
