import Servicios from "./Servicios";
import Colaboradores from "./Colaboradores";
import Portfolio from "./Portfolio";
import Resenas from "./Resenas";
import Mapa from "./Mapa";

const MainContent =()=>{
    return (
    <div className="mainContent">
        <Mapa/>
        <Servicios/>
        <Colaboradores/>
        <Resenas /> 
        <Portfolio/>
    </div>)
}

export default MainContent
