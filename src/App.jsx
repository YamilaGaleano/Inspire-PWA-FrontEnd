import HomePage from './componentes/HomePage';
import Dashboard from './componentes/Dashboard';
import Login from './componentes/Login';
import Inicio from './componentes/Inicio';
import TurnosCalendar from './componentes/TurnosCalendar';
import Test from './componentes/test';
import Test2 from './componentes/test2';
import ReservaTurno from './componentes/ReservaTurno.jsx';
import ReservaEquipo from './componentes/ReservaEquipo';
import './styles/global.css';

import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/HomePage/:id" element={<HomePage />} />
      <Route path="/Login" element={<Login />} />

      {/* Rutas dentro del layout de Admin */}
      <Route path="/Admin" element={<Dashboard />}>
        <Route index element={<Navigate to="inicio" />} />
        <Route path="inicio" element={<Test />} />
        <Route path="citas" element={<TurnosCalendar />} />
        <Route path="servicios" element={<Test />} />
        <Route path="empleados" element={<Test2 />} />
      </Route>
      {/* Rutas dentro del layout de Reserva */}
      <Route path="/reserva" element={<ReservaTurno />}>
        <Route index element={<Navigate to="servicios" />} />
        <Route path="servicios" element={<Test />} />
        <Route path="equipo" element={<ReservaEquipo  />} />
        <Route path="horario" element={<Test />} />
        <Route path="confirmar"  element={<Test2 />} />
      </Route>
    </Routes>
  );
}

export default App;
