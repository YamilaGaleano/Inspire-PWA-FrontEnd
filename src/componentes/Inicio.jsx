import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

// Logo local
import logoEjemplo from "../assets/logoejemplo.webp";
import ejemploSucursal from  "../assets/ejemploSucursal.jpg";
import { useReserva } from '../context/ReservaContext';


const Inicio = () => {
  const [sucursales, setSucursales] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL;
  const { setServicioSeleccionado, setServicios } = useReserva();
  setServicios([]);
  setServicioSeleccionado(null);

  console.log("apiurl", apiUrl);
  consolo.log("hola");

  useEffect(() => {
    fetch(`${apiUrl}/api/Franchise`)
      .then(response => response.json())
      .then(data => {
        if (data.codigo === 200 && data.sucursales) {
          setSucursales(data.sucursales);
        } else {
          console.error("Error al obtener sucursales:", data.mensaje);
        }
      })
      .catch(error => console.error('Error en la petición:', error));
  }, []);

  return (
    <>
      <Container className="text-center">
        <Image src={logoEjemplo} thumbnail className="mb-4 cont" />
      </Container>

      <Container className="text-center mb-4">
        <h2>Elegí tu sucursal</h2>
      </Container>

      <Container>
        <Row className="justify-content-center">
          {sucursales.map((sucursal) => (
            <Col key={sucursal.id} md={4} className="mb-4">
              <Card>
                <Card.Img variant="top" src={sucursal.photo?.url || ejemploSucursal} />
                <Card.Body>
                  <Card.Title>{sucursal.name}</Card.Title>
                  <Card.Text>
                    Dirección: {sucursal.address}<br />
                    Teléfono: {sucursal.phone}
                  </Card.Text>
                  <Button as={Link} to={`/HomePage/${sucursal.id}`} variant="dark">
                    Ver Informacion
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        <Row className="justify-content-center">
          <Button as={Link} to="/Login" variant="dark">Soy admin</Button>
        </Row>
      </Container>
    </>
  );
};

export default Inicio;
