import { Container, Row, Col } from 'react-bootstrap';
import HeaderAdmin from './HeaderAdmin';
import Sidebar from './SideBar';

const HomePageAdmin = ({ children }) => (
  <>
    <HeaderAdmin />
    <Container fluid>
      <Row>
        <Col xs={2}>
          <Sidebar />
        </Col>
        <Col xs={10} className="p-4">
          {children}
        </Col>
      </Row>
    </Container>
  </>
);

export default HomePageAdmin;