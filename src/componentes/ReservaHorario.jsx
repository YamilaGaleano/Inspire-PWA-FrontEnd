import { useState, useEffect, useRef } from "react";
import { useReserva } from "../context/ReservaContext";
import { ChevronLeft, ChevronRight } from "lucide-react"; // íconos opcionales si usás Lucide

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
  const carruselRef = useRef();

  const { colaboradorSeleccionado, servicioSeleccionado, horario, setHorario } = useReserva();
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

  const scrollCarrusel = (direccion) => {
    if (carruselRef.current) {
      carruselRef.current.scrollBy({
        left: direccion === "izq" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="p-4 w-full max-w-3xl mx-auto">
      {/* Encabezado con scroll horizontal */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => scrollCarrusel("izq")}
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
        >
          <ChevronLeft size={20} />
        </button>

        <div
          ref={carruselRef}
          className="flex gap-3 overflow-x-auto no-scrollbar scroll-smooth px-1"
        >
          {diasUnicos.map((s) => {
            const fecha = formatFechaCorta(s.startTime);
            return (
              <button
                key={s.id}
                onClick={() => {
                  setDiaSeleccionado(fecha.iso);
                  setHoraSeleccionada(null);
                }}
                className={`text-center px-3 py-2 rounded-lg min-w-[60px] border shrink-0 ${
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

        <button
          onClick={() => scrollCarrusel("der")}
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Lista scrollable de horas */}
      <div>
        <h2 className="text-xl font-bold mb-4">Horas disponibles:</h2>
        <div className="max-h-64 overflow-y-auto space-y-2 pr-2">
          {slotsDelDia.length > 0 ? (
            slotsDelDia.map((slot) => (
              <button
                key={slot.id}
                onClick={() => setHoraSeleccionada(slot.id)}
                className={`w-full py-2 rounded border text-sm block text-center ${
                  horaSeleccionada === slot.id
                    ? "bg-blue-600 text-white font-semibold"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {formatHora(slot.startTime)}
              </button>
            ))
          ) : (
            <p className="text-gray-500">Sin horarios disponibles</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservaHorario;
