import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-4">
  <Col md={3} className="footer-section">
    <img src="/logo-blanco.svg" alt="Inspire Barbería" className="footer-logo" />
    <p className="footer-description">Cuidando tu estilo desde 2024.</p>
  </Col>

  <Col md={3} className="footer-section border-start border-light ps-4">
    <h4>Menú</h4>
    <ul>
      <li><a href="#servicios" className="text-white text-decoration-none">Servicios</a></li>
      <li><a href="#colaboradores" className="text-white text-decoration-none">Colaboradores</a></li>
      <li><a href="#portfolio" className="text-white text-decoration-none">Portfolio</a></li>
      <li><a href="#contacto" className="text-white text-decoration-none">Contacto</a></li>
    </ul>
  </Col>

  <Col md={3} className="footer-section border-start border-light ps-4">
    <h4>Contacto</h4>
    <ul>
      <li>📞 +598 1234 5678</li>
      <li>✉️ contacto@inspirebarberia.com</li>
      <li>📍 Montevideo, Uruguay</li>
    </ul>
  </Col>

  <Col md={3} className="footer-section border-start border-light ps-4">
    <h4>Sucursales</h4>
    <ul>
      <li>Sucursal Centro — 18 de Julio 1234</li>
      <li>Sucursal Parque — Av. Rivera 4567</li>
    </ul>
  </Col>
</Row>
      </Container>
    </footer>
  );
};

export default Footer;