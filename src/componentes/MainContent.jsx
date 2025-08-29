import Servicios from "./Servicios";
import Colaboradores from "./Colaboradores";
import Portfolio from "./Portfolio";
import Resenas from "./Resenas";
import Mapa from "./Mapa";

const MainContent =()=>{
    return (
    <div className="mainContent">
        <Servicios/>
        <Colaboradores/>
        <Portfolio/>
        <Mapa/>
        <Resenas /> 
    </div>)
}

export default MainContent
