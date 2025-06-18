import Servicios from "./Servicios";
import Colaboradores from "./Colaboradores";
import Portfolio from "./Portfolio";
import Resenas from "./Resenas";

const MainContent =()=>{
    return (
    <div className="mainContent">
        <Servicios/>
        <Colaboradores/>
        <Resenas /> 
        <Portfolio/>
    </div>)
}

export default MainContent
