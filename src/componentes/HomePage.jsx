import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Carousel from "./Carousel";
import MainContent from "./MainContent";
import Footer from "./Footer";
import { useReserva } from "../context/ReservaContext";

const HomePage = () => {
  const navigate = useNavigate();
  const {
    resetReserva
  } = useReserva();

  // resetReserva();

  useEffect(() => {
    // Agrego una entrada extra para “atrapar” el primer back
    window.history.pushState({ from: "HomePage" }, "", window.location.href);

    const onPop = (e) => {
      e.preventDefault?.();
      navigate("/", { replace: true }); // siempre volver al inicio
    };

    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [navigate]);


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
