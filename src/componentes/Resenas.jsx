import { useEffect, useRef, useState, useMemo } from "react";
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

  // Duplicar contenido para loop infinito
  const looped = useMemo(() => {
    if (!resenas?.length) return [];
    return [...resenas, ...resenas]; // A + A
  }, [resenas]);

  // Rueda vertical -> scroll horizontal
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

  // AUTOSCROLL lento + infinito (sin cortes) con setInterval
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !looped.length) return;

    // si no hay overflow, no autoscrolleo
    const hasOverflow = el.scrollWidth > el.clientWidth + 4;
    if (!hasOverflow) return;

    // accesibilidad
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) return;

    // velocidad (ajustá acá): más chico = más lento
    const STEP = 1;           // px por tick
    const INTERVAL_MS = 40;   // ms entre ticks

    let intervalId = null;

    const tick = () => {
      el.scrollLeft += STEP;

      // bucle infinito sin salto: reseteo a la MITAD (A + A)
      const half = el.scrollWidth / 2;
      if (half > 0 && el.scrollLeft >= half) {
        el.scrollLeft -= half;
      }
    };

    const start = () => {
      if (!intervalId) intervalId = setInterval(tick, INTERVAL_MS);
    };
    const stop = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    // pausa en hover / foco
    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", start);
    el.addEventListener("focusin", stop);
    el.addEventListener("focusout", start);

    // arranco un pelín después para asegurar layout
    const starter = setTimeout(start, 120);

    return () => {
      clearTimeout(starter);
      stop();
      el.removeEventListener("mouseenter", stop);
      el.removeEventListener("mouseleave", start);
      el.removeEventListener("focusin", stop);
      el.removeEventListener("focusout", start);
    };
  }, [looped]);

  return (
    <div className="resenas-section">
      <div className="resenas-wrapper">
        <Container>
          <div className="resenas-scroll" ref={scrollRef} aria-label="Reseñas de clientes">
            {looped.map((r, index) => (
              <div className="resena-card" key={index} tabIndex={0}>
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
