import HomePage from  './componentes/HomePage';
import TurnosPage from './componentes/TurnosPage';
import Login from './componentes/Login';
import './styles/global.css';
import Inicio from './componentes/Inicio';
import { Routes, Route } from 'react-router-dom';
import Colaboradores from "./componentes/Colaboradores";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/HomePage/:id" element={<HomePage />} />
      <Route path="/Admin" element={<TurnosPage/>} />
      <Route path="/HomePage/:id" element={<HomePage />} />
      <Route path="/Login" element={<Login/>} />
    </Routes>
  );
}

export default App;

