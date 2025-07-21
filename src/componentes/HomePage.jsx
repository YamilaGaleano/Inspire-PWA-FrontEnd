
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Carousel from "./Carousel";
import MainContent from "./MainContent";
import Footer from "./Footer";

const HomePage = () => {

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
