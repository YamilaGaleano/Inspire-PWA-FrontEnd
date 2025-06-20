import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { BrowserRouter } from 'react-router-dom';
import { ReservaProvider } from './context/ReservaContext';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ReservaProvider>
        <App />
      </ReservaProvider>
    </BrowserRouter>
  </StrictMode>,
)
