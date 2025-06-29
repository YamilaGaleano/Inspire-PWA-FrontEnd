import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Portfolio = () => {
  const { id } = useParams();
  const [images, setImages] = useState([]);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (id) {
      fetch(`${apiUrl}/api/Franchise/franchise/${id}/portfolio`)
        .then((response) => response.json())
        .then((data) => {
            console.log("Datos obtenidos:", data);
          if (data.codigo === 200) {
            setImages(data.portafolio.map((item) => item.url));
            console.log("Portfolio obtenido:", data.portafolio);
          } else {
            console.error("Error al obtener el portafolio:", data.mensaje);
          }
        })
        .catch((error) =>
          console.error("Error al cargar las imágenes:", error)
        );
    }
  }, [id]);

  return (
    <section className="portfolio-section">
      <h2 className="portfolio-title">Nuestro Portfolio</h2>
      <p className="portfolio-subtitle">
        Servicios de excelencia para caballeros
      </p>

      {images.length === 0 ? (
        <p>No hay imágenes disponibles.</p>
      ) : (
        <div className="scroll-wrapper">
          <div className="scroll-container">
            {images.map((url, index) => (
              <div className="card-wrapper" key={index}>
                <div className="card-colaborador">
                  <div className="image-container">
                    <img src={url} alt={`Corte ${index + 1}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
