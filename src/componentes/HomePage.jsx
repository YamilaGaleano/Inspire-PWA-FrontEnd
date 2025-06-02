
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Carousel from "./Carousel";
import MainContent from "./MainContent";
import Footer from "./Footer";
import Colaboradores from "./Colaboradores";

const HomePage = () => {
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      fetch(`https://localhost:7257/api/Franchise/GetByID/${id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.codigo === 200) {
            console.log("mensaje", data.mensaje);
          } else {
            console.error("Error al obtener sucursal:", data.mensaje);
          }
        })
        .catch((error) => console.error("Error:", error));
    }
  }, [id]);

  return (
    <div className="home-container">
      <Header />
      <Carousel />
      <MainContent/>
      <Footer />
    </div>
  );
};

export default HomePage;
