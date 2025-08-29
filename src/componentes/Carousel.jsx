import { Carousel } from 'react-bootstrap';
import ejemplo from '../assets/ejemplo.jpg';
import ejemplo5 from '../assets/ejemplo5.jpg';
import ejemplo6 from '../assets/ejemplo6.jpg';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { useReserva } from '../context/ReservaContext';


const CarouselInspire = () => {

  const { sucursalSeleccionada } = useReserva();

  let sucursal = sucursalSeleccionada;
  if (!sucursal) {
    try {
      const raw = localStorage.getItem("franchise");
      if (raw) sucursal = JSON.parse(raw);
    } catch {}
  }

  const rating = sucursal?.rating != null ? parseFloat(sucursal.rating) : NaN;

  // const rating = parseFloat(sucursalSeleccionada.rating);

  const renderStars = (rating) => {
      const stars = [];
      const fullStars = Math.floor(rating);
      const hasHalfStar = rating % 1 >= 0.5;
      const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

      for (let i = 0; i < fullStars; i++) {
        stars.push(<FaStar key={`full-${i}`} color="#ffc107" />);
      }
      if (hasHalfStar) {
        stars.push(<FaStarHalfAlt key="half" color="#ffc107" />);
      }
      for (let i = 0; i < emptyStars; i++) {
        stars.push(<FaRegStar key={`empty-${i}`} color="#ffc107" />);
      }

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
        style={{
          top: 0,
          left: 0,
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <div
          className="text-white text-center"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            padding: '1rem 2rem',
            borderRadius: '10px',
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

          <button
            className="btnReserva"
            onClick={() => {
              const target = document.getElementById('servicios');
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Reserva
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarouselInspire;