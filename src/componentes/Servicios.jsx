import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import Servicio from "./Servicio";
import { useReserva } from "../context/ReservaContext";

const currency = new Intl.NumberFormat("es-UY", { style: "currency", currency: "UYU" });

const Servicios = () => {
  const { id } = useParams();
  const { servicios, setServicios } = useReserva();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const apiUrl = import.meta.env.VITE_API_URL;

useEffect(() => {
    if (!id) return;
        setLoading(true);
        setError("");
    const serviciosGuardados = localStorage.getItem(`servicios_${id}`);
    
    if (serviciosGuardados) {
      setServicios(JSON.parse(serviciosGuardados));
      setLoading(false);
    } else {
    fetch(`${apiUrl}/api/Service/GetByFranchiseId/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
            setServicios(data.servicios ?? []);
            localStorage.setItem(`servicios_${id}`, JSON.stringify(data.servicios));
            console.log("Servicios obtenidos desde API:", data.servicios);
        } else {
          setError(data.mensaje || "No se pudieron cargar los servicios.");
        }
      })
      .catch(() => setError("Ocurrió un error al cargar los servicios."))
      .finally(() => setLoading(false));
  }}, [id, setServicios]);

  const totalServicios = servicios?.length || 0;

  const contenido = useMemo(() => {
    if (loading) {
      return (
        <div className="servicios-skeleton">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="servicio-card skeleton">
              <div className="skeleton-line w-40" />
              <div className="skeleton-line w-80 mt-2" />
            </div>
          ))}
        </div>
      );
    }
    if (error) {
      return <p className="servicios-empty">{error}</p>;
    }
    if (!totalServicios) {
      return <p className="servicios-empty">Aún no hay servicios en esta sucursal.</p>;
    }
    return (
      <div className="servicios-lista" role="list" aria-label="Lista de servicios disponibles">
        {servicios.map((s) => (
          <Servicio key={s.id} {...s} currency={currency} />
        ))}
      </div>
    );
  }, [loading, error, totalServicios, servicios]);

  return (
    <section id="servicios" className="servicios-section" aria-labelledby="servicios-title">
      <div className="servicios-wrapper">
        <header className="servicios-header-public">
          <h2 id="servicios-title">Nuestros Servicios</h2>
          <p className="servicios-subtitle">
            Elegí tu servicio y reservá online. <span className="muted">Los tiempos son estimados.</span>
          </p>
        </header>

        {contenido}

        {totalServicios > 0 && (
          <div className="servicios-legend">
            <span className="badge-info">✓ Turnos online</span>
            <span className="dot">•</span>
            <span className="badge-info">💳 Pagos con tarjeta</span>
            <span className="dot">•</span>
            <span className="badge-info">🧴 Productos profesionales</span>
          </div>
        )}

      </div>
    </section>
  );
};

export default Servicios;
