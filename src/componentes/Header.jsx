import { Navbar, Nav, Container } from 'react-bootstrap';
import Menu from './Menu';
import Logo from '../assets/logo.webp';

const Header = () => {
  return (
    <Navbar expand="lg" style={{ backgroundColor: '#ffffff' }}>
      <Container>
        <Navbar.Brand href="#">
          <img
            src={Logo}
            alt="Inspire Barbería"
            height="40"
            className="d-inline-block align-top"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Menu />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
