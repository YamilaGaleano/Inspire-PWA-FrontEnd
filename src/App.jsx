import HomePage from  './componentes/HomePage';
import './styles/global.css';
import Inicio from './componentes/Inicio';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/HomePage" element={<HomePage/>} />
    </Routes>
  );
}

export default App;

