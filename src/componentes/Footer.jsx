// src/components/Footer.jsx
import { useEffect, useState, useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";

function normalizeFranchise(raw) {
  return {
    id: raw.id ?? raw.Id,
    name: raw.name ?? raw.Name ?? "",
    address: raw.address ?? raw.Address ?? "",
    phone: raw.phone ?? raw.Phone ?? "",
    isDeleted: raw.isDeleted ?? raw.IsDeleted ?? false,
  };
}
function pickPrimary(franchises) {
  if (!franchises?.length) return null;
  const pri = franchises.find(f => /principal/i.test(f.name));
  return pri ?? franchises[0];
}

const Footer = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [franchises, setFranchises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // --- navegación por anclas (igual que en Menu) ---
  const navigate = useNavigate();
  const location = useLocation();
  const goTo = (id) => (e) => {
    e.preventDefault();
    const hash = `#${id}`;

    const scrollToId = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `${location.pathname}${hash}`);
      }
    };

    if (location.pathname.startsWith("/HomePage")) {
      scrollToId();
      return;
    }
    const currentFranchiseId = localStorage.getItem("franchiseId") || 1;
    navigate(`/HomePage/${currentFranchiseId}${hash}`);
  };
  // ---------------------------------------------------

  useEffect(() => {
    const ctrl = new AbortController();
    async function load() {
      try {
        setLoading(true);
        const res = await fetch(`${apiUrl}/api/Franchise`, {
          headers: { Accept: "application/json" },
          signal: ctrl.signal,
        });
        const data = await res.json();
        if (data?.codigo === 200 && Array.isArray(data.sucursales)) {
          const mapped = data.sucursales.map(normalizeFranchise).filter(f => !f.isDeleted);
          setFranchises(mapped);
          setErrorMsg("");
        } else {
          setErrorMsg(data?.mensaje || "No pudimos cargar las sucursales.");
        }
      } catch (e) {
        if (e.name !== "AbortError") setErrorMsg("Error de red al cargar sucursales.");
      } finally {
        setLoading(false);
      }
    }
    if (apiUrl) load(); else { setLoading(false); setErrorMsg("Falta configurar VITE_API_URL."); }
    return () => ctrl.abort();
  }, [apiUrl]);

  const primary = useMemo(() => pickPrimary(franchises), [franchises]);

  const phoneFallback = "+598 1234 5678";
  const emailFallback = "contacto@inspirebarberia.com";
  const cityFallback = "Montevideo, Uruguay";

  const phoneDisplay = (primary?.phone || "").trim() || phoneFallback;
  const telHref = `tel:${(primary?.phone || phoneFallback).replace(/\s/g, "")}`;

  return (
    <footer className="footer">
      <Container>
        <Row className="gy-4">
          <Col md={3} className="footer-section">
            <img
              src="/assets/logo-nbse-transparent-fixed.png"
              alt="Inspire Barbería"
              className="footer-logo"
            />
            <p className="footer-description">Cuidando tu estilo desde 2024.</p>
          </Col>

          {/* Menú */}
          <Col md={3} className="footer-section border-start border-light ps-4">
            <h4>Menú</h4>
            <ul>
              <li><a href="#servicios" className="text-white text-decoration-none" onClick={goTo("servicios")}>Servicios</a></li>
              <li><a href="#colaboradores" className="text-white text-decoration-none" onClick={goTo("colaboradores")}>Colaboradores</a></li>
              <li><a href="#portfolio" className="text-white text-decoration-none" onClick={goTo("portfolio")}>Portfolio</a></li>
              <li><a href="#ubicacion" className="text-white text-decoration-none" onClick={goTo("ubicacion")}>Ubicación</a></li>
            </ul>
          </Col>

          {/* Contacto */}
          <Col md={3} className="footer-section border-start border-light ps-4">
            <h4>Contacto</h4>
            <ul>
              <li>📞 <a className="text-white text-decoration-none" href={telHref}>{phoneDisplay}</a></li>
              <li>✉️ <a className="text-white text-decoration-none" href={`mailto:${emailFallback}`}>{emailFallback}</a></li>
              <li>📍 {cityFallback}</li>
              {/* <li>
                <Link to="/contacto#mapa" className="btn btn-sm btn-outline-light mt-2">
                  Ver mapa y rutas
                </Link>
              </li> */}
            </ul>
          </Col>

          {/* Sucursales dinámicas */}
          <Col md={3} className="footer-section border-start border-light ps-4">
            <h4>Sucursales</h4>
            {loading && <p className="opacity-75">Cargando…</p>}
            {!loading && errorMsg && <p className="text-warning">{errorMsg}</p>}
            {!loading && !errorMsg && (
              <ul>
                {franchises.map(f => (
                  <li key={f.id}>
                    <strong>{f.name}</strong> —{" "}
                    <a
                      className="text-white text-decoration-none"
                      target="_blank"
                      rel="noreferrer"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.address)}`}
                    >
                      {f.address}
                    </a>
                  </li>
                ))}
                {franchises.length === 0 && (
                  <>
                    <li>Sucursal Centro — 18 de Julio 1234</li>
                    <li>Sucursal Parque — Av. Rivera 4567</li>
                  </>
                )}
              </ul>
            )}
          </Col>
        </Row>

        <hr className="border-secondary my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <small className="opacity-75">© {new Date().getFullYear()} Inspire Barbería. Todos los derechos reservados.</small>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
