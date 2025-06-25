import { useState, useEffect } from "react";
import { useReserva } from "../context/ReservaContext";

const formatFechaCorta = (iso) => {
  const date = new Date(iso);
  return {
    dia: date.toLocaleDateString("es-ES", { weekday: "short" }),
    numero: date.getDate(),
    mes: date.toLocaleDateString("es-ES", { month: "long" }),
    iso: iso.split("T")[0], // yyyy-mm-dd
  };
};

const formatHora = (iso) => {
  return new Date(iso).toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ReservaHorario = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [slots, setSlots] = useState([]);
  const [diasUnicos, setDiasUnicos] = useState([]);
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);
  const [horaSeleccionada, setHoraSeleccionada] = useState(null);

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
          const all = data.appointmentSlots.flat().filter((s) => !s.isReserved);
          setSlots(all);

          // Extraer días únicos para el encabezado
          const fechas = [
            ...new Map(all.map((s) => [s.startTime.split("T")[0], s])).values(),
          ];
          setDiasUnicos(fechas);
          setDiaSeleccionado(fechas[0]?.startTime.split("T")[0]);
        }
      });
  }, [franchiseId, colaboradorSeleccionado, servicioSeleccionado]);

  const slotsDelDia = slots.filter(
    (s) => s.startTime.split("T")[0] === diaSeleccionado
  );

  return (
    <div className="p-4 w-full max-w-3xl mx-auto">
      {/* Barra de días */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-3 overflow-x-auto">
          {diasUnicos.map((s) => {
            const fecha = formatFechaCorta(s.startTime);
            return (
              <button
                key={s.id}
                onClick={() => {
                  setDiaSeleccionado(fecha.iso);
                  setHoraSeleccionada(null);
                }}
                className={`text-center px-3 py-2 rounded-lg border ${
                  diaSeleccionado === fecha.iso
                    ? "bg-blue-600 text-white font-semibold"
                    : "bg-white"
                }`}
              >
                <div className="text-xs">{fecha.dia}</div>
                <div className="text-lg">{fecha.numero}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horas disponibles */}
      <div>
        <h2 className="text-xl font-bold mb-4">Horas disponibles:</h2>
        <div className="grid grid-cols-3 gap-3">
          {slotsDelDia.length > 0 ? (
            slotsDelDia.map((slot) => (
              <button
                key={slot.id}
                onClick={() => setHoraSeleccionada(slot.id)}
                className={`w-full py-2 rounded border text-sm ${
                  horaSeleccionada === slot.id
                    ? "bg-blue-600 text-white font-semibold"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {formatHora(slot.startTime)}
              </button>
            ))
          ) : (
            <p className="col-span-3 text-gray-500">Sin horarios disponibles</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservaHorario;
