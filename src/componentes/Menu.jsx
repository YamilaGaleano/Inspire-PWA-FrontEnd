import { Nav } from 'react-bootstrap';

const Menu = () => {
  return (
    <Nav className="ms-auto">
      <Nav.Link href="#" active>Inicio</Nav.Link>
      <Nav.Link href="#">Servicios</Nav.Link>
      <Nav.Link href="#">Reservas</Nav.Link>
      <Nav.Link href="#">Contacto</Nav.Link>
    </Nav>
  );
};

export default Menu;
