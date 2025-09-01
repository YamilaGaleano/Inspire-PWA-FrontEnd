import { Offcanvas, Image } from "react-bootstrap";
import Sidebar from "./SideBar";

const SideBarMobile = ({ show, handleClose }) => {
  return (
    <Offcanvas
      show={show}
      onHide={handleClose}
      backdrop
      placement="start"
      className="bg-dark text-white"
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>
          <Image
            src="/assets/logo-nbse-transparent-fixed.png"
            alt="Inspire Barbería"
            height={30}
            className="me-2"
          />
          Menú
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <Sidebar onSelect={handleClose} />
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default SideBarMobile;
