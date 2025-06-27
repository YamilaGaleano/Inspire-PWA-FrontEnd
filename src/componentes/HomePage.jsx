
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Carousel from "./Carousel";
import MainContent from "./MainContent";
import Footer from "./Footer";

const HomePage = () => {
  // const { id } = useParams();
  // const apiUrl = import.meta.env.VITE_API_URL;

  // useEffect(() => {
  //   if (id) {
  //     localStorage.setItem("franchiseId", id);
  //     fetch(`${apiUrl}/api/Franchise/GetByID/${id}`)
  //       .then((res) => res.json())
  //       .then((data) => {
  //         if (data.codigo === 200) {
  //           console.log("mensaje", data.mensaje);
  //         } else {
  //           console.error("Error al obtener sucursal:", data.mensaje);
  //         }
  //       })
  //       .catch((error) => console.error("Error:", error));
  //   }
  // }, [id]);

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
