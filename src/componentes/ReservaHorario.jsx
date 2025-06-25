import { useEffect, useState } from "react";
import { useReserva } from "../context/ReservaContext";

const formatDate = (iso) => {
  const date = new Date(iso);
  return date.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
};

const formatHour = (iso) => {
  const date = new Date(iso);
  return date.toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ReservaHorario = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [primerosSlots, setPrimerosSlots] = useState([]);
  const { colaboradorSeleccionado, servicioSeleccionado } = useReserva();
  const franchiseId = localStorage.getItem("franchiseId");

  useEffect(() => {
    if (!franchiseId || !colaboradorSeleccionado || !servicioSeleccionado) return;

    fetch(
      `${apiUrl}/api/Agenda/Available-Slots?collaboratorId=${colaboradorSeleccionado.id}&serviceId=${servicioSeleccionado.id}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          // Solo tomamos el primer slot de cada sub-array
          const primeros = data.appointmentSlots
            .map((subArray) => subArray[0])
            .filter(Boolean); // filtra posibles undefined
          setPrimerosSlots(primeros);
        } else {
          console.error("Error en respuesta:", data.mensaje);
        }
      })
      .catch((err) => console.error("Error en fetch:", err));
  }, [franchiseId, colaboradorSeleccionado, servicioSeleccionado]);

  if (primerosSlots.length === 0) return <p className="p-4">Cargando horarios...</p>;

  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-4">
        {primerosSlots.map((slot) => (
          <div
            key={slot.id}
            className="p-3 rounded shadow bg-white border hover:bg-gray-50"
          >
            <div className="text-sm font-semibold">{formatDate(slot.startTime)}</div>
            <div className="text-lg">{formatHour(slot.startTime)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReservaHorario;
