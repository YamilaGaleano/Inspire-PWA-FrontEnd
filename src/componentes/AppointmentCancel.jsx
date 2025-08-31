import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const AppointmentCancel = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loadingCancel, setLoadingCancel] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const resp = await fetch(
          `${apiUrl}/api/Appointment/Get?id=${appointmentId}`,
          {
            method: "GET",
          }
        );
        if (!resp.ok) {
          const txt = await resp.text();
          throw new Error(
            `Error ${resp.status}: ${
              txt || "No se pudo obtener datos de la reserva."
            }`
          );
        }
        const data = await resp.json();
        console.log("Appointment data:", data);
        setAppointment(data.appointment);
      } catch (e) {
        console.error(e);
        alert(`No se pudo obtener datos de la reserva: ${e.message}`);
      }
    };

    fetchAppointment();
  }, [appointmentId]);

  const handleConfirmCancel = async () => {
    try {
      setLoadingCancel(true);
      const resp = await fetch(
        `${apiUrl}/api/Appointment/CancelAppointment?appointmentId=${appointmentId}`,
        {
          method: "POST",
        }
      );
      if (!resp.ok) {
        const txt = await resp.text();
        throw new Error(
          `Error ${resp.status}: ${txt || "No se pudo cancelar la reserva."}`
        );
      }
      alert("La cita fue cancelada con éxito.");
      navigate("/");
    } catch (e) {
      console.error(e);
      alert(`No se pudo cancelar la reserva: ${e.message}`);
    } finally {
      setLoadingCancel(false);
    }
  };

  return (
    <div className="cancel-container">
      <h1>Cancelar Cita</h1>
      {appointment ? (
        <div className="appointment-details">
          <p>
            <strong>Fecha:</strong>{" "}
            {new Date(appointment.appointmentDate).toLocaleString()}
          </p>
          <p>
            <strong>Sucursal:</strong> {appointment.franchiseName}
          </p>
        </div>
      ) : (
        <p>Cargando datos de la cita...</p>
      )}
      <p>¿Estás seguro de que deseas cancelar esta cita?</p>
      <div className="button-group">
        <button
          className="cancel-btn"
          onClick={handleConfirmCancel}
          disabled={loadingCancel}
        >
          {loadingCancel ? "Cancelando..." : "Confirmar Cancelación"}
        </button>
        <button
          className="back-btn"
          onClick={() => navigate("/")}
          disabled={loadingCancel}
        >
          Volver
        </button>
      </div>
    </div>
  );
};

export default AppointmentCancel;
