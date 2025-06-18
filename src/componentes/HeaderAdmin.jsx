import { Navbar, Container, Button, Image } from 'react-bootstrap';
import { FaBars } from 'react-icons/fa';

const HeaderAdmin = ({ handleShow }) => (
           <Navbar bg="dark" variant="dark" expand={false} className="px-3">
        <Button variant="outline-light" className="d-md-none me-2" onClick={handleShow}>
          <FaBars />
        </Button>
        <Navbar.Brand className="me-auto">Panel Admin</Navbar.Brand>
        <div className="d-flex align-items-center">
          <Image
            src="https://i.pravatar.cc/40"
            roundedCircle
            width={40}
            height={40}
            alt="avatar"
          />
        </div>
      </Navbar>

);

export default HeaderAdmin;
