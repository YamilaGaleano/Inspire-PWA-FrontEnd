import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner'; 
import { useNavigate, Link } from 'react-router-dom';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

import logoEjemplo from "../assets/logoejemplo.webp";
import { useReserva } from '../context/ReservaContext';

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
      .then((response) => response.json())
      .then((data) => {
        if (data.codigo === 200 && data.sucursales) {
          setSucursales(data.sucursales);
        } else {
          console.error("Error al obtener sucursales:", data.mensaje);
        }
      })
      .catch((error) => console.error("Error en la petición:", error))
      .finally(() => setIsLoading(false)); 
  }, []);

  
useEffect(() => {
  const anterior = localStorage.getItem("franchiseId");
  if (sucursalSeleccionada && anterior && anterior !== String(sucursalSeleccionada.id)) {
    localStorage.removeItem(`servicios_${anterior}`);
  }
}, [sucursalSeleccionada]);


  const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} color="#ffc107" />);
  }
  if (hasHalfStar) {
    stars.push(<FaStarHalfAlt key="half" color="#ffc107" />);
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} color="#ffc107" />);
  }

  return stars;
};


  return (
    <>
      <Container className="text-center">
        <Image src={logoEjemplo} thumbnail className="mb-4 cont" />
      </Container>

      <Container className="text-center mb-4">
        <h2>Elegí tu sucursal</h2>
      </Container>

      <Container>
        {isLoading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2">Cargando sucursales...</p>
          </div>
        ) : (
          <>
            <Row className="justify-content-center">
              {sucursales.map((sucursal) => (
                <Col key={sucursal.id} md={4} className="mb-4">
                  <Card>
                    {/* || ejemploSucursal */}
                    <Card.Img variant="top" src={sucursal.photo?.url} />
                    <Card.Body>
                      <Card.Title>{sucursal.name}</Card.Title>
                      <Card.Text>
                        Dirección: {sucursal.address}<br />
                        Teléfono: {sucursal.phone}
                      </Card.Text>
                                            
                      {sucursal.rating ? (
                        <div className="mb-2 d-flex align-items-center">
                          {renderStars(parseFloat(sucursal.rating))}
                          <span className="ms-2">({parseFloat(sucursal.rating).toFixed(1)})</span>
                        </div>
                      ) : (
                        <div className="mb-2 text-muted">Sin calificaciones</div>
                      )}

                      <Button
                        variant="dark"
                        onClick={() => {
                            localStorage.setItem("franchiseId", String(sucursal.id));
                            localStorage.setItem("franchise", JSON.stringify(sucursal));
                            setSucursalSeleccionada(sucursal);
                            setServicios([]);
                            setServicioSeleccionado(null);
                             navigate(`/HomePage/${sucursal.id}`);
                        }}
                      >
                        Ver Información
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <Row className="justify-content-center">
              <Button as={Link} to="/Login" variant="dark">Soy admin</Button>
            </Row>
          </>
        )}
      </Container>
    </>
  );
};

export default Inicio;
