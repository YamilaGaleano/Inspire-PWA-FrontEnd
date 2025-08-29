import React, { useState, useEffect } from 'react';
import { useReserva } from "../context/ReservaContext";
import { useNavigate, Navigate } from "react-router-dom";
import { useStepGuard } from './hooks/useStepGuard';

// Utilidad para generar fechas desde hoy hasta +60 días
const getNextNDays = (n) => {

  const today = new Date();
  return Array.from({ length: n }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date;
  });
};

// Formateo de fechas y horas
const formatDate = (date) =>
  date.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });

const formatTimeFromISO = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
};

const ReservaHorario = () => {
  const { allowed } = useStepGuard('horario');
  if (!allowed) return <Navigate to="/" replace />;
  const fechas = getNextNDays(60);
  const [fechaSeleccionada, setFechaSeleccionada] = useState(fechas[0]);
  const { colaboradorSeleccionado, servicioSeleccionado, horarios, setHorarios, horariosSeleccionados, setHorariosSeleccionados } = useReserva();
  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      `${apiUrl}/api/Agenda/Available-Slots?collaboratorId=${colaboradorSeleccionado.id}&serviceId=${servicioSeleccionado.id}&date=${fechaSeleccionada.toISOString()}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("fechaSeleccionada:", fechaSeleccionada.toISOString());
        console.log("Datos obtenidos:", data);

        if (data.codigo === 200) {
          // data.appointmentSlots es un array de arrays
          setHorarios(data.appointmentSlots);
        } else {
          console.error("Error al obtener los horarios:", data.mensaje);
          setHorarios([]);
        }
      }
      ).catch((err) => console.error("Error en fetch:", err));
  }, [colaboradorSeleccionado, servicioSeleccionado, fechaSeleccionada]);

  return (
    <div className="contenedor">
      {/* Fechas */}
      <div className="fechas">
        {fechas.map((fecha, idx) => {
          const esSeleccionada = fecha.toDateString() === fechaSeleccionada.toDateString();
          return (
            <button
              key={idx}
              className={`fecha ${esSeleccionada ? 'seleccionada' : ''}`}
              onClick={() => setFechaSeleccionada(fecha)}
            >
              {formatDate(fecha)}
            </button>
          );
        })}
      </div>

      {/* Horarios */}
      {horarios.length === 0 ? (
        <p>No hay horarios disponibles</p>
      ) : (
        <div className="horarios">
          {horarios.map((bloque) => {
            const primerSlot = bloque[0];
            const id = primerSlot.id
            return (
              <button
                key={id}
                className="horario"
                onClick={() => {
                  setHorariosSeleccionados(bloque);
                  localStorage.setItem('slotSeleccionado', JSON.stringify(bloque));
                  console.log("bloque:", bloque);
                }}
              >
                {formatTimeFromISO(primerSlot.startTime)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ReservaHorario;
