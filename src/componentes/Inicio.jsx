import logoEjemplo from "../assets/logoejemplo.webp";
import sucursalCentro from "../assets/ejemplosucursal2.jpeg";
import sucursalPocitos from "../assets/ejemplosucursal.jpg";

import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';


const Inicio = () => {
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
          <Col md={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={sucursalCentro} />
              <Card.Body>
                <Card.Title>Sucursal Centro</Card.Title>
                <Card.Text>
                  Dirección: 18 de Julio 1234, Montevideo<br />
                  Teléfono: 099 123 456
                </Card.Text>
                <Button as={Link} to="/HomePage" variant="dark">Ver Turnos</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={sucursalPocitos} />
              <Card.Body>
                <Card.Title>Sucursal Pocitos</Card.Title>
                <Card.Text>
                  Dirección: Benito Blanco 5678, Montevideo<br />
                  Teléfono: 098 987 654
                </Card.Text>
                <Button as={Link} to="/HomePage" variant="dark">Ver Turnos</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row className="justify-content-center">
            <Button as={Link} to="/Login" variant="dark"> Soy admin</Button>
        </Row>
      </Container>
    </>
  );
};

export default Inicio;
