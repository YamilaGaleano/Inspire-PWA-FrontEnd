import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import { useNavigate, Link } from 'react-router-dom';
import { FaStar, FaStarHalfAlt, FaRegStar, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';

import logoEjemplo from "../assets/logoejemplo.webp";
import { useReserva } from '../context/ReservaContext';
import "../styles/home.css";


const Inicio = () => {
  const [sucursales, setSucursales] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const apiUrl = import.meta.env.VITE_API_URL;

  const {
    setServicioSeleccionado,
    setServicios,
    setSucursalSeleccionada,
    sucursalSeleccionada
  } = useReserva();

  const navigate = useNavigate();

  useEffect(() => {
    setServicios([]);
    setServicioSeleccionado(null);
    setSucursalSeleccionada(null);
  }, []);

  useEffect(() => {
    setIsLoading(true);
    fetch(`${apiUrl}/api/Franchise`)
      .then((r) => r.json())
      .then((data) => {
        if (data.codigo === 200 && data.sucursales) setSucursales(data.sucursales);
        else console.error("Error al obtener sucursales:", data.mensaje);
      })
      .catch((err) => console.error("Error en la petición:", err))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    const anterior = localStorage.getItem("franchiseId");
    if (sucursalSeleccionada && anterior && anterior !== String(sucursalSeleccionada.id)) {
      localStorage.removeItem(`servicios_${anterior}`);
    }
  }, [sucursalSeleccionada]);

  const renderStars = (ratingRaw) => {
    const rating = parseFloat(String(ratingRaw).replace(',', '.'));
    if (!Number.isFinite(rating)) return <span className="text-muted">Sin calificaciones</span>;

    const stars = [];
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);

    for (let i = 0; i < full; i++) stars.push(<FaStar key={`f${i}`} color="#ffc107" />);
    if (half) stars.push(<FaStarHalfAlt key="h" color="#ffc107" />);
    for (let i = 0; i < empty; i++) stars.push(<FaRegStar key={`e${i}`} color="#ffc107" />);

    return (
      <div className="rating-row">
        <span className="stars">{stars}</span>
        <span className="badge-rating">{rating.toFixed(1)}</span>
      </div>
    );
  };

  const onVerInfo = (sucursal) => {
    localStorage.setItem("franchiseId", String(sucursal.id));
    localStorage.setItem("franchise", JSON.stringify(sucursal));
    setSucursalSeleccionada(sucursal);
    setServicios([]);
    setServicioSeleccionado(null);
    navigate(`/HomePage/${sucursal.id}`);
  };

  return (
    <>
      <Container className="text-center">
        <Image src={logoEjemplo} alt="Inspire Hair Studio" className="brand-logo mb-4" />
      </Container>


      <Container>
        {isLoading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2">Cargando sucursales...</p>
          </div>
        ) : (
          <>
            <Row className="justify-content-center g-4">
              {sucursales.map((sucursal) => (
                <Col key={sucursal.id} sm={12} md={6} lg={4}>
                  <Card className="branch-card h-100">
                    <div className="card-media">
                      <Card.Img
                        src={sucursal.photo?.url}
                        alt={sucursal.name}
                        className="branch-img"
                      />
                    </div>

                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="mb-1">{sucursal.name}</Card.Title>

                      <div className="text-muted small mb-2">
                        <FaMapMarkerAlt className="me-1" />
                        {sucursal.address}
                      </div>

                      <div className="text-muted small mb-2">
                        <FaPhoneAlt className="me-1" />
                        <a className="link-muted" href={`tel:${sucursal.phone?.replace(/\s+/g, '')}`}>
                          {sucursal.phone}
                        </a>
                      </div>

                      {renderStars(sucursal.rating)}

                      <div className="mt-auto d-flex gap-2">
                        <Button
                          variant="dark"
                          className="flex-fill"
                          onClick={() => onVerInfo(sucursal)}
                        >
                          Ver información
                        </Button>
                        <Button
                          variant="outline-secondary"
                          className="flex-fill"
                          as="a"
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sucursal.address || '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Ver en mapa
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <div className="panel-access">
              <Button as={Link} to="/Login" variant="dark" className="panel-btn">
                Acceder al panel
              </Button>
              <p className="hint">Solo personal autorizado (admin o colaboradores).</p>
            </div>
          </>
        )}
      </Container>
    </>
  );
};

export default Inicio;
