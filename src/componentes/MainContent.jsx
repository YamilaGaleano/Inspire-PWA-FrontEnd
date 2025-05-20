import Servicios from "./Servicios";
import Colaboradores from "./Colaboradores";
import Portfolio from "./Portfolio";


const MainContent =()=>{
    return (
    <div className="mainContent">
        <Servicios/>
        <Colaboradores/>
        <Portfolio/>
    </div>)
}

export default MainContent
