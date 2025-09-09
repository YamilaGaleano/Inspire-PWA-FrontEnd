import { useEffect, useState } from "react";
import { useReserva } from "../context/ReservaContext";
import { useStepGuard } from './hooks/useStepGuard';
import { Navigate  } from "react-router-dom";

const ReservaEquipo = () => {
  const { allowed } = useStepGuard('equipo');
  if (!allowed) return <Navigate to="/" replace />;

  const [colaboradores, setColaboradores] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const apiUrl = import.meta.env.VITE_API_URL;
  const { setColaboradorSeleccionado, servicioSeleccionado, colaboradorSeleccionado, setHorariosSeleccionados,setHorarios } = useReserva();

  useEffect(() => {
    if (!servicioSeleccionado && servicioSeleccionado.id ==null) return;

    fetch(`${apiUrl}/api/Collaborator/GetByServiceId/${servicioSeleccionado.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          setColaboradores(data.colaboradores);
        } else {
          console.error("Error en respuesta:", data.mensaje);
        }
      })
      .catch((err) => console.error("Error en fetch:", err));
  }, [servicioSeleccionado]);

    useEffect(() => {
      localStorage.removeItem('horariosSeleccionados');
      setHorariosSeleccionados([]);
      setHorarios([]);
  }, []);


  const handleSeleccion = (colab) => {
    setSeleccionado(colab.id);
    setColaboradorSeleccionado(colab);
    localStorage.setItem('colaboradorSeleccionado', JSON.stringify(colab));
  };
  const handleSeleccionAleatoria = () => {
  if (colaboradores.length === 0) return; // si no hay colaboradores, no hace nada
  const indexAleatorio = Math.floor(Math.random() * colaboradores.length);
  const colabAleatorio = colaboradores[indexAleatorio];

  setSeleccionado(colabAleatorio.id);
  setColaboradorSeleccionado(colabAleatorio);
  localStorage.setItem('colaboradorSeleccionado', JSON.stringify(colabAleatorio));
  };


  return (
    <div className="contenido-panel">
      <h2 className="fw-bold mb-4">Selecciona a un profesional del equipo</h2>
      <div className="colaboradores-grid">
      <div
        className={`card-colaborador-Reserva ${seleccionado === "random" ? "seleccionado" : ""}`}
        onClick={handleSeleccionAleatoria}
      >
        <div className="icono-aleatorio">🔀</div>
        <div className="nombre">Cualquier profesional</div>
        <div className="sub">Máxima disponibilidad</div>
      </div>


        {colaboradores.map((colab) => (
          <div
            key={colab.id}
            className={`card-colaborador-Reserva ${seleccionado === colab.id ? "seleccionado" : ""}`}
            onClick={() => handleSeleccion(colab)}
          >
            <img
              src={`${colab.photo.url}`}
              alt={colab.name}
              className="img-colaborador"
            />
            <div className="badge-rating">⭐ {colab.rating}</div>
            <div className="nombre">{colab.name}</div>
            <div className="sub">{colab.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReservaEquipo;
