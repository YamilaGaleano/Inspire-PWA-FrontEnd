import HomePage from './componentes/HomePage';
import Dashboard from './componentes/Dashboard';
import Login from './componentes/Login';
import Inicio from './componentes/Inicio';
import TurnosCalendar from './componentes/TurnosCalendar';
import ReservaServicios from './componentes/ResevaServicios.jsx';
import Agenda from './componentes/Agenda.jsx';
import ReservaTurno from './componentes/ReservaTurno.jsx';
import ReservaEquipo from './componentes/ReservaEquipo';
import ReservaConfirmar from './componentes/ReservaConfirmar.jsx';
import ServiciosPage from "./componentes/ServiciosPage";
import ProductosPage from "./componentes/ProductosPage";
import HistorialReservas from "./componentes/HistorialReservas.jsx";
import './styles/global.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import ReservaHorario from './componentes/ReservaHorario.jsx';
import ColaboradoresPage from './componentes/AdminColaboradores/ColaboradoresPage.jsx';
import PerfilUsuario from './componentes/PerfilUsuario.jsx';
import ReviewForm from './componentes/ReviewForm.jsx';
import AppointmentCancel from './componentes/AppointmentCancel.jsx';
import PaymentSuccess from './componentes/Payment/PaymentSuccess.jsx';
import PaymentFailure from './componentes/Payment/PaymentFailure.jsx';
import PaymentPending from './componentes/Payment/PaymentPending.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/HomePage/:id" element={<HomePage />} />
      <Route path="/Login" element={<Login />} />

      {/* Rutas dentro del layout de Admin */}
      <Route path="/Admin" element={<Dashboard />}>
        <Route index element={<Navigate to="inicio" />} />
        <Route path="inicio" element={<Agenda />} />
        <Route path="citas" element={<HistorialReservas />} />
        <Route path="servicios" element={<ServiciosPage />} />
        <Route path="productos" element={<ProductosPage />} />
        <Route path="empleados" element={<ColaboradoresPage />} />
        <Route path="perfil" element={<PerfilUsuario />} />
      </Route>
      {/* Rutas dentro del layout de Reserva */}
      <Route path="/reserva" element={<ReservaTurno />}>
        <Route index element={<Navigate to="servicios" />} />
        <Route path="servicios" element={<ReservaServicios />} />
        <Route path="equipo" element={<ReservaEquipo  />} />
        <Route path="horario" element={<ReservaHorario />} />
        <Route path="/reserva/confirmar" element={<ReservaConfirmar />} />
      </Route>

      <Route path="/review/:appointmentId" element={<ReviewForm />} />
      <Route path="/appointment/cancel/:appointmentId" element={<AppointmentCancel />} />
      <Route path="/payment-success" element={<PaymentSuccess />} />
      <Route path="/payment-failure" element={<PaymentFailure />} />
      <Route path="/payment-pending" element={<PaymentPending />} />
    </Routes>
  );
}

export default App;
