import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/reservaEquipo.css";

const ReservaEquipo = () => {
  const [colaboradores, setColaboradores] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const franchiseId = localStorage.getItem("franchiseId");
  const servicioSeleccionado = JSON.parse(localStorage.getItem("servicioSeleccionado"));
  const franquiciaSeleccionada = JSON.parse(localStorage.getItem("franchiseInfo"));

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
    localStorage.setItem("colaboradorSeleccionado", JSON.stringify(colab));
    // navigate("/reserva/horario");
  };

  const colaboradorSeleccionado = colaboradores.find(c => c.id === seleccionado);

  return (
    <div className="reserva-equipo-layout">
      {/* Columna izquierda - Colaboradores */}
      <div className="colaboradores-panel">
        <h2 className="fw-bold mb-4">Selecciona a un profesional del equipo</h2>
        <div className="colaboradores-grid">
          <div
            className={`card-colaborador ${seleccionado === "random" ? "seleccionado" : ""}`}
            onClick={() => handleSeleccion({ id: "random", name: "Cualquier profesional" })}
          >
            <div className="icono-aleatorio">🔀</div>
            <div className="nombre">Cualquier profesional</div>
            <div className="sub">Máxima disponibilidad</div>
          </div>

          {colaboradores.map((colab) => (
            <div
              key={colab.id}
              className={`card-colaborador ${seleccionado === colab.id ? "seleccionado" : ""}`}
              onClick={() => handleSeleccion(colab)}
            >
              <img
                src={`/assets/${colab.photo.url}`}
                alt={colab.name}
                className="img-colaborador"
              />
              <div className="badge-rating">⭐ {colab.averageRating.toFixed(1)}</div>
              <div className="nombre">{colab.name}</div>
              <div className="sub">{colab.role}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Columna derecha - Resumen */}
      <div className="resumen-panel">
        <div className="resumen-box">
          <h6 className="fw-bold mb-1">INSPIRE hair studio (Sayago)</h6>
          <div className="text-muted small">Bv Jose Batlle y Ordóñez 6044</div>

          <hr />
          <h6 className="fw-bold">Resumen</h6>
          {servicioSeleccionado && (
            <div className="d-flex justify-content-between mt-2">
              <div>
                {servicioSeleccionado.name}
                <div className="text-muted small">{servicioSeleccionado.durationMin}min</div>
              </div>
              <div className="fw-bold">${servicioSeleccionado.price}</div>
            </div>
          )}

          {/* Colaborador seleccionado (excepto random) */}
          {colaboradorSeleccionado && seleccionado !== "random" && (
            <>
              <hr className="my-3" />
              <div className="d-flex align-items-center gap-2">
                <img
                  src={`/assets/${colaboradorSeleccionado.photo.url}`}
                  alt="Foto del barbero"
                  className="resumen-colaborador-img"
                />
                <div>
                  <div className="fw-semibold">{colaboradorSeleccionado.name}</div>
                  <div className="text-muted small">{colaboradorSeleccionado.role}</div>
                </div>
              </div>
            </>
          )}

          <hr />
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="fw-bold">Total a pagar:</span>
            <span className="fw-bold text-primary">
              ${servicioSeleccionado?.price ?? 0}
            </span>
          </div>

          <button className="btn btn-primary w-100 mt-3" onClick={() => navigate("/reserva/horario")}>
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReservaEquipo;
