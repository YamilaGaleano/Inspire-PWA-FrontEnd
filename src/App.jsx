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
import SucursalAdmin from "./componentes/SucursalesAdmin.jsx";

//  importa el guard de rol
import RequireRole from './componentes/auth/RequireRole';

function App() {
  return (
    <Routes>
      {/* Página pública */}
      <Route path="/" element={<Inicio />} />
      <Route path="/HomePage/:id" element={<HomePage />} />
      <Route path="/Login" element={<Login />} />

      {/* Panel Admin/Colaborador */}
      <Route path="/Admin" element={<Dashboard />}>
        <Route index element={<Navigate to="inicio" />} />

        {/* ambos roles */}
        <Route
          path="inicio"
          element={
            <RequireRole allow={['admin', 'collaborator']}>
              <Agenda />
            </RequireRole>
          }
        />
        <Route
          path="productos"
          element={
            <RequireRole allow={['admin']}>
              <ProductosPage />
            </RequireRole>
          }
        />

        {/* solo admin */}
        <Route
          path="citas"
          element={
            <RequireRole allow={['admin', 'collaborator']}>
              <HistorialReservas />
            </RequireRole>
          }
        />
        <Route
          path="servicios"
          element={
            <RequireRole allow={['admin']}>
              <ServiciosPage />
            </RequireRole>
          }
        />
        <Route
          path="empleados"
          element={
            <RequireRole allow={['admin']}>
              <ColaboradoresPage />
            </RequireRole>
          }
        />
        <Route
          path="sucursales"
          element={
            <RequireRole allow={['admin']}>
              <SucursalAdmin />
            </RequireRole>
          }
        />
        <Route
          path="perfil"
          element={
            <RequireRole allow={['admin', 'collaborator']}>
              <PerfilUsuario />
            </RequireRole>
          }
        />
      </Route>

      {/* Rutas de reservas (clientes) */}
      <Route path="/reserva" element={<ReservaTurno />}>
        <Route index element={<Navigate to="servicios" />} />
        <Route path="servicios" element={<ReservaServicios />} />
        <Route path="equipo" element={<ReservaEquipo />} />
        <Route path="horario" element={<ReservaHorario />} />
        <Route path="confirmar" element={<ReservaConfirmar />} />
      </Route>

      {/* Otras rutas */}
      <Route path="/review/:appointmentId" element={<ReviewForm />} />
      <Route path="/appointment/cancel/:appointmentId" element={<AppointmentCancel />} />
      <Route path="/payment-success" element={<PaymentSuccess />} />
      <Route path="/payment-failure" element={<PaymentFailure />} />
      <Route path="/payment-pending" element={<PaymentPending />} />
    </Routes>
  );
}

export default App;
