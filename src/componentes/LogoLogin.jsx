import logoEjemplo from "../assets/logoejemplo.webp";
const LogoLogin = () => {
  return (
    <div className="row mb-5">
      <div className="col d-flex text-center justify-content-center ">
        <img src={logoEjemplo} alt="Logo" style={{ width: '200px' }}/>
      </div>
    </div>
  );
}


export default LogoLogin