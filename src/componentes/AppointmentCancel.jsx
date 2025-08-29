import { useEffect } from "react";
import { useParams } from "react-router-dom";



const handleConfirmCancel = async () => {
    const { appointmentId } = useParams();
    try{
        const resp = await fetch(
          `${apiUrl}/api/Appointment/CancelAppointment?appointmentId=${appointmentId}`,
          {
            method: "POST",
          }
        );
        if (!resp.ok) {
          const txt = await resp.text();
          throw new Error(
            `Error ${resp.status}: ${txt || "No se pudo actualizar el estado."}`
          );
        }
    } catch (e) {
      console.error(e);
      alert(`No se pudo actualizar el estado: ${e.message}`);
    } finally {
        // Redirigir
    }
};

const AppointmentCancel = () => {
  return (
    <div>
      <h1>Cancelar Cita</h1>
      <p>¿Estás seguro de que deseas cancelar esta cita?</p>
      <button onClick={handleConfirmCancel}>Confirmar Cancelación</button>
    </div>
  );
};

export default AppointmentCancel;
