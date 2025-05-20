import ejemplo from '../assets/ejemplo.jpg';
import ejemplo5 from '../assets/ejemplo5.jpg';
import ejemplo6 from '../assets/ejemplo6.jpg';

const Carousel = () => {
  return (
    <div id="carouselExampleCaptions" className="carousel slide position-relative" data-bs-ride="carousel">
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
      </div>

      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={ejemplo} className="d-block w-100 carousel-img" alt="..." />
        </div>
        <div className="carousel-item">
          <img src={ejemplo5} className="d-block w-100 carousel-img" alt="..." />
        </div>
        <div className="carousel-item">
          <img src={ejemplo6} className="d-block w-100 carousel-img" alt="..." />
        </div>
      </div>

      {/* Etiqueta fija centrada */}
<div
  className="position-absolute d-flex justify-content-center align-items-center w-100 h-100"
  style={{
    top: 0,
    left: 0,
    zIndex: 10,
    pointerEvents: 'none', // <- esto permite que los clics pasen al carrusel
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
    <button className='btnReserva'>Reserva</button>
  </div>
</div>


      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Anterior</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Siguiente</span>
      </button>
    </div>
  );
};

export default Carousel;
