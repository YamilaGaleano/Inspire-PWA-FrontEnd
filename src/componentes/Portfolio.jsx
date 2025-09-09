import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";

const Portfolio = () => {
  const { id } = useParams();
  const [images, setImages] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL;

  const scrollRef = useRef(null);
  const intervalRef = useRef(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    if (!id) return;
    fetch(`${apiUrl}/api/Franchise/franchise/${id}/portfolio`)
      .then((r) => r.json())
      .then((data) => {
        if (data.codigo === 200) {
          setImages(data.portafolio.map((item) => item.url));
        } else {
          console.error("Error al obtener el portafolio:", data.mensaje);
          setImages([]);
        }
      })
      .catch((e) => console.error("Error al cargar las imágenes:", e));
  }, [id]);

  // duplicamos para loop infinito (A + A)
  const looped = useMemo(
    () => (images?.length ? [...images, ...images] : []),
    [images]
  );

  // reset de posición cuando cambian las imágenes
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = 0;
  }, [looped.length]);

  // rueda vertical -> scroll horizontal (desktop)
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

    // accesibilidad: respeta reduce motion
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) return;

    // velocidad (ajustá acá)
    const STEP = 1;          // px por tick (1–2)
    const INTERVAL_MS = 40;  // ms entre ticks (40–60)

    const tick = () => {
      if (!isPausedRef.current) {
        el.scrollLeft += STEP;
        const half = el.scrollWidth / 2; // A + A
        if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half;
      }
    };

    const start = () => {
      if (!intervalRef.current) intervalRef.current = setInterval(tick, INTERVAL_MS);
    };
    const stop = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    // pausa en hover / foco
    const pause = () => (isPausedRef.current = true);
    const resume = () => (isPausedRef.current = false);
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);

    // pausa si la pestaña o la sección no están visibles
    const onVisibility = () => (isPausedRef.current = document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    // pausa si la sección sale del viewport (intersección)
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isPausedRef.current = !entry.isIntersecting;
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }

    const starter = setTimeout(start, 120);

    return () => {
      clearTimeout(starter);
      stop();
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, [looped]);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="portfolio-inner">
        <h2 className="portfolio-title">Conoce nuestro trabajo</h2>
        <p className="portfolio-subtitle">Servicios de excelencia para caballeros</p>

        {images.length === 0 ? (
          <p>No hay imágenes disponibles.</p>
        ) : (
          <div
            className="scroll-wrapper"
            ref={scrollRef}
            aria-label="Portfolio de cortes (auto desplazamiento, pausable al pasar el mouse)"
            tabIndex={0}
          >
            <div className="scroll-container">
              {looped.map((url, index) => (
                <div className="card-wrapper" key={`${index}-${url}`}>
                  <div className="card-colaborador">
                    <div className="image-container">
                      <img src={url} alt={`Corte ${index + 1}`} loading="lazy" />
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
