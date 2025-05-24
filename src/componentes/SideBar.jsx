import { Nav } from 'react-bootstrap';

const Sidebar = () => (
  <Nav defaultActiveKey="/turnos" className="flex-column bg-light p-3" style={{ height: '100vh' }}>
    <Nav.Link href="/turnos">Turnos</Nav.Link>
    <Nav.Link href="/agenda">Agenda</Nav.Link>
    <Nav.Link href="/colaboradores">Colaboradores</Nav.Link>
  </Nav>
);

export default Sidebar;
