import { Navbar, Nav, Container } from 'react-bootstrap';
import Menu from './Menu';

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#">Inspire Barbería</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Menu />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
