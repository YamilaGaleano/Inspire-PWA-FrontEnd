// src/components/CarouselInspire.jsx
import { Carousel } from 'react-bootstrap';
import ejemplo from '../assets/ejemplo.jpg';
import ejemplo5 from '../assets/ejemplo5.jpg';
import ejemplo6 from '../assets/ejemplo6.jpg';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { useReserva } from '../context/ReservaContext';
import { useMemo } from 'react';

const DIA_NOMBRE = {
  1: 'Lunes',
  2: 'Martes',
  3: 'Miércoles',
  4: 'Jueves',
  5: 'Viernes',
  6: 'Sábado',
  7: 'Domingo',
  0: 'Domingo',
};

// JS: 0=Dom,1=Lun,…6=Sáb  ->  nuestro esquema: 1..7 (Lun..Dom)
const todayIndex = () => {
  const js = new Date().getDay();
  return js === 0 ? 7 : js;
};

const fmt = (hhmmss) => {
  if (!hhmmss) return null;
  // "10:00:00" -> "10:00"
  const [h, m] = hhmmss.split(':');
  return `${h}:${m}`;
};

const describeSchedule = (s) => {
  if (!s || !s.openTime || !s.closeTime) return 'Cerrado';
  return `${fmt(s.openTime)} – ${fmt(s.closeTime)}`;
};

const buildWeekLines = (schedules = []) => {
  // ordenamos por day asc 1..7
  const ordered = [...schedules].sort((a, b) => (a.day || 0) - (b.day || 0));
  return ordered.map((s) => {
    const name = DIA_NOMBRE[s.day] || `Día ${s.day}`;
    return `${name}: ${describeSchedule(s)}`;
  });
};

const CarouselInspire = () => {
  const { sucursalSeleccionada } = useReserva();

  // --- franquicia desde contexto o localStorage ---
  let sucursal = sucursalSeleccionada;
  if (!sucursal) {
    try {
      const raw = localStorage.getItem('franchise');
      if (raw) sucursal = JSON.parse(raw);
    } catch {}
  }

  // Rating robusto: admite "4,2" o "4.2"
  const rating = useMemo(() => {
    if (sucursal?.rating == null) return NaN;
    const str = String(sucursal.rating).replace(',', '.');
    const val = parseFloat(str);
    return Number.isFinite(val) ? val : NaN;
  }, [sucursal?.rating]);

  // Horarios
  const schedules = Array.isArray(sucursal?.schedules) ? sucursal.schedules : [];
  const today = todayIndex();
  const schedToday = schedules.find((s) => s.day === today);
  const todayText = describeSchedule(schedToday);
  const weekLines = buildWeekLines(schedules);

  const renderStars = (r) => {
    const stars = [];
    const full = Math.floor(r);
    const half = r % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    for (let i = 0; i < full; i++) stars.push(<FaStar key={`f${i}`} color="#ffc107" />);
    if (half) stars.push(<FaStarHalfAlt key="h" color="#ffc107" />);
    for (let i = 0; i < empty; i++) stars.push(<FaRegStar key={`e${i}`} color="#ffc107" />);
    return stars;
  };

  return (
    <div className="position-relative">
      <Carousel fade>
        <Carousel.Item>
          <img className="d-block w-100 carousel-img" src={ejemplo} alt="Slide 1" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 carousel-img" src={ejemplo5} alt="Slide 2" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 carousel-img" src={ejemplo6} alt="Slide 3" />
        </Carousel.Item>
      </Carousel>

      {/* Etiqueta fija centrada */}
      <div
        className="position-absolute d-flex justify-content-center align-items-center w-100 h-100"
        style={{ top: 0, left: 0, zIndex: 10, pointerEvents: 'none' }}
      >
        <div
          className="text-white text-center"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            padding: '1rem 2rem',
            borderRadius: '10px',
            maxWidth: 720,
          }}
        >
          <h2 className="m-0">INSPIRE hair studio</h2>
          <p>Te inspiramos a cambiar tu imagen</p>

          {!isNaN(rating) ? (
            <div className="d-flex justify-content-center align-items-center text-warning mb-2">
              {renderStars(rating)}
              <span className="ms-2 text-white">({rating.toFixed(1)})</span>
            </div>
          ) : (
            <div className="text-muted">Sin calificaciones</div>
          )}

          {/* Horarios */}
          <div
            className="mt-2"
            style={{
              pointerEvents: 'auto', // habilita interacción dentro del bloque
              background: 'rgba(255,255,255,0.1)',
              borderRadius: 8,
              padding: '8px 12px',
              display: 'inline-block',
              textAlign: 'left',
            }}
          >
            <div style={{ fontWeight: 700 }}>
              Hoy ({DIA_NOMBRE[today]}):{' '}
              <span style={{ fontWeight: 400 }}>{todayText}</span>
            </div>
            {weekLines.length > 0 && (
              <details style={{ marginTop: 6 }}>
                <summary style={{ cursor: 'pointer' }}>Ver horarios</summary>
                <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                  {weekLines.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>

          <div style={{ pointerEvents: 'auto' }}>
            <button
              className="btnReserva mt-3"
              onClick={() => {
                const target = document.getElementById('servicios');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Reserva
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarouselInspire;
