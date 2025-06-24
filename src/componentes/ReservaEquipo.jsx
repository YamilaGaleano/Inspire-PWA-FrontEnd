import { useEffect, useState } from "react";
import { useReserva } from "../context/ReservaContext";

const ReservaEquipo = () => {
  const [colaboradores, setColaboradores] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const apiUrl = import.meta.env.VITE_API_URL;
  const { setColaboradorSeleccionado } = useReserva();

  const franchiseId = localStorage.getItem("franchiseId");

  useEffect(() => {
    if (!franchiseId) return;

    fetch(`${apiUrl}/api/Collaborator/GetByFranchiseId/${franchiseId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          setColaboradores(data.colaboradores);
        } else {
          console.error("Error en respuesta:", data.mensaje);
        }
      })
      .catch((err) => console.error("Error en fetch:", err));
  }, [franchiseId]);

  const handleSeleccion = (colab) => {
    setSeleccionado(colab.id);
    setColaboradorSeleccionado(colab);
  };

  return (
    <div className="contenido-panel">
      <h2 className="fw-bold mb-4">Selecciona a un profesional del equipo</h2>
      <div className="colaboradores-grid">
        <div
          className={`card-colaborador-Reserva ${seleccionado === "random" ? "seleccionado" : ""}`}
          onClick={() => handleSeleccion({ id: "random", name: "Cualquier profesional" })}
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
              src={`/assets/${colab.photo.url}`}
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
