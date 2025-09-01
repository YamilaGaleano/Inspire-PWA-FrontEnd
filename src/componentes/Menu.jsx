// src/componentes/Menu.jsx
import { Nav } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

const Menu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const goTo = (id) => (e) => {
    e.preventDefault();
    const hash = `#${id}`;

    const scrollToId = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        // actualiza el hash sin recargar
        history.replaceState(null, "", `${location.pathname}${hash}`);
      }
    };

    // Si ya estamos en HomePage, scrollea directo
    if (location.pathname.startsWith("/HomePage")) {
      scrollToId();
      return;
    }

    // Si no, navegá a HomePage con hash y scrollea cuando monte
    const currentFranchiseId =
      localStorage.getItem("franchiseId") || 1; // fallback
    navigate(`/HomePage/${currentFranchiseId}${hash}`);
  };

  return (
    <Nav className="ms-auto">
      <Nav.Link href="#servicios" onClick={goTo("servicios")}>Servicios</Nav.Link>
      <Nav.Link href="#colaboradores" onClick={goTo("colaboradores")}>Colaboradores</Nav.Link>
      <Nav.Link href="#portfolio" onClick={goTo("portfolio")}>Portfolio</Nav.Link>
      <Nav.Link href="#ubicacion" onClick={goTo("ubicacion")}>Ubicación</Nav.Link>
    </Nav>
  );
};

export default Menu;
