import { Carousel } from 'react-bootstrap';
import ejemplo from '../assets/ejemplo.jpg';
import ejemplo5 from '../assets/ejemplo5.jpg';
import ejemplo6 from '../assets/ejemplo6.jpg';



const CarouselInspire = () => {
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