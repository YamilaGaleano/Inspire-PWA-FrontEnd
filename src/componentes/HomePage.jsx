import Header from "./Header";
import Carousel from "./Carousel";
import MainContent from "./MainContent";
import Footer from "./Footer";

const HomePage =()=>{
    return (
    <div className="home-container">
        <Header></Header>
        <Carousel></Carousel>
        <MainContent></MainContent>
        <Footer/>
    </div>)
}

export default HomePage
