import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Container from "react-bootstrap/Container";
import "./../styles/resenas.css";

const Resenas = () => {
  const { id } = useParams();
  const [resenas, setResenas] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL;
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch(`${apiUrl}/api/Review/GetReviewsByFranchiseId/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.codigo === 200) setResenas(data["reseñas"]);
      })
      .catch((err) => console.error("Error en fetch:", err));
  }, [id]);

  // Traducir rueda vertical a scroll horizontal
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e) => {
      // si el scroll vertical es más prominente, lo pasamos a horizontal
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="resenas-section">
      <div className="resenas-wrapper">
        <Container>
          <div className="resenas-scroll" ref={scrollRef}>
            {resenas.map((r, index) => (
              <div className="resena-card" key={index}>
                <div className="resena-header">
                  <div className="resena-avatar">
                    {r.clientName?.charAt(0)?.toUpperCase()}
                  </div>
                  <div className="resena-info">
                    <div className="resena-nombre">{r.clientName}</div>
                    <div className="resena-fecha">
                      {r.createdAt?.split?.("T")?.[0]}
                    </div>
                  </div>
                </div>
                <div className="resena-estrellas">{"⭐".repeat(r.rating)}</div>
                <div className="resena-comentario">{r.comment}</div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Resenas;
