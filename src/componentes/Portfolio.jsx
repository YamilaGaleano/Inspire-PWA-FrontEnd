import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";

const Portfolio = () => {
  const { id } = useParams();
  const [images, setImages] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL;

  // el que scrollea es el wrapper (tiene overflow-x)
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!id) return;
    fetch(`${apiUrl}/api/Franchise/franchise/${id}/portfolio`)
      .then((r) => r.json())
      .then((data) => {
        if (data.codigo === 200) {
          setImages(data.portafolio.map((item) => item.url));
        } else {
          console.error("Error al obtener el portafolio:", data.mensaje);
        }
      })
      .catch((e) => console.error("Error al cargar las imágenes:", e));
  }, [id]);

  // duplicamos para loop infinito (A + A)
  const looped = useMemo(
    () => (images?.length ? [...images, ...images] : []),
    [images]
  );

  // rueda vertical -> scroll horizontal (útil en desktop)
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

    const hasOverflow = el.scrollWidth > el.clientWidth + 4;
    if (!hasOverflow) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) return;

    // ⚙️ velocidad: más chico = más lento
    const STEP = 1;         // px por tick
    const INTERVAL_MS = 40; // ms entre ticks
    let intervalId = null;

    const tick = () => {
      el.scrollLeft += STEP;
      const half = el.scrollWidth / 2; // A + A
      if (half > 0 && el.scrollLeft >= half) {
        el.scrollLeft -= half; // reseteo imperceptible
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
    <section className="portfolio-section">
      <div className="portfolio-inner">
        <h2 className="portfolio-title">Nuestro Portfolio</h2>
        <p className="portfolio-subtitle">Servicios de excelencia para caballeros</p>

        {images.length === 0 ? (
          <p>No hay imágenes disponibles.</p>
        ) : (
          <div className="scroll-wrapper" ref={scrollRef} aria-label="Portfolio de cortes">
            <div className="scroll-container">
              {looped.map((url, index) => (
                <div className="card-wrapper" key={`${index}-${url}`}>
                  <div className="card-colaborador">
                    <div className="image-container">
                      <img src={url} alt={`Corte ${index + 1}`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
