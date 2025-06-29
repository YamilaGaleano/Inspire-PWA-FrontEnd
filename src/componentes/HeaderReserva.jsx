import { useNavigate } from "react-router-dom";

const HeaderReserva = () => {
  const navigate = useNavigate();

  const handleVolver = () => {
    const franchiseID = localStorage.getItem("franchiseId");
    if (franchiseID) {
      navigate(`/HomePage/${franchiseID}`);
    } else {
      navigate("/"); // fallback si no hay franchiseID
    }
  };

  return (
    <header className="header-reserva">
      <button className="btn-volver" onClick={handleVolver}>
        ← Volver
      </button>
      <h1 className="titulo-reserva">Reservá tu turno</h1>
      
    </header>
  );
};

export default HeaderReserva;
