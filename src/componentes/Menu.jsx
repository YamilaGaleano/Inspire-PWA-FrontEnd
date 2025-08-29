import { Nav } from "react-bootstrap";

const Menu = () => {
  return (
    <Nav className="ms-auto">
      <Nav.Link href="#servicios">Servicios</Nav.Link>
      <Nav.Link href="#colaboradores">Colaboradores</Nav.Link>
      <Nav.Link href="#portfolio">Portfolio</Nav.Link>
      <Nav.Link href="#ubicacion">Ubicacion</Nav.Link>
    </Nav>
  );
};

export default Menu;
