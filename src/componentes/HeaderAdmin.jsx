import { Navbar, Container, Button, Image } from "react-bootstrap";
import { FaBars } from "react-icons/fa";
import DropdownMenu from "./DropdownMenu";

const HeaderAdmin = ({ handleShow }) => (
  <Navbar bg="dark" variant="dark" expand={false} className="px-3">
    <Button
      variant="outline-light"
      className="d-md-none me-2"
      onClick={handleShow}
    >
      <FaBars />
    </Button>
    <Navbar.Brand className="d-flex align-items-center me-auto">
      <Image
        src="/assets/logo-nbse-transparent-fixed.png"
        alt="Inspire Barbería"
        height={30}
        className="me-2"
      />
      Panel Admin
    </Navbar.Brand>
    <div className="d-flex align-items-center">
      <DropdownMenu />
    </div>
  </Navbar>
);

export default HeaderAdmin;
