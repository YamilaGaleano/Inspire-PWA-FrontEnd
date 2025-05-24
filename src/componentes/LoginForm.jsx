import { Link } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';

const LoginForm = () => {
  return (
    <Form className="row g-3 align-items-center mb-5">
      <Row className="g-3">
        <Col xs={12}>
          <Form.Group controlId="usuLogin">
            <Form.Label>Usuario</Form.Label>
            <Form.Control type="text" placeholder="" />
          </Form.Group>
        </Col>

        <Col xs={12} className="mb-5">
          <Form.Group controlId="passLogin">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control type="password" placeholder="" />
          </Form.Group>
        </Col>

        <Col xs={12}>
    <Button
        as={Link}
        to="/Admin"
        variant="dark"
        className="w-100"
        style={{ color: 'white' }}
    >
            Iniciar sesión
    </Button>


        </Col>
      </Row>
    </Form>
  );
};

export default LoginForm;

// const LoginForm = () => {

//   return (
//     <form className="row g-3 align-items-center mb-5">
//       <div className="col-12">
//         <label htmlFor="usuLogin" className="form-label">Usuario</label>
//         <input type="text" className="form-control" id="usuLogin" placeholder=""  />
//       </div>
//       <div className="col-12 mb-5">
//         <label htmlFor="passLogin" className="form-label">Password</label>
//         <input type="password" className="form-control" id="passLogin" placeholder="" />
//       </div>
//       <div className="col-12">
//         {/* <button type="submit" className="btn btn-dark">Iniciar sesión</button> */}
//          <Button as={Link} to="/Admin" variant="dark"> Iniciar sesión</Button>
//       </div>
//     </form>
//   )
// }
// export default LoginForm
