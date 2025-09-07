import { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Modal, Button, Form } from "react-bootstrap";
import ModalCrearReserva from "./ModalCrearReserva";
import { FaPlus } from 'react-icons/fa';

const localizer = momentLocalizer(moment);

const Agenda = () => {
  const [eventos, setEventos] = useState([]);
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null);
  const [vistaActual, setVistaActual] = useState("week");
  const [fechaActual, setFechaActual] = useState(new Date());

  const [isUpdating, setIsUpdating] = useState(false);

  const [showDisableModal, setShowDisableModal] = useState(false);
  const [disableStart, setDisableStart] = useState("");
  const [disableEnd, setDisableEnd] = useState("");
  const [showModalCrear, setShowModalCrear] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;
  const role = sessionStorage.getItem("rol");

  useEffect(() => {
    obtenerReservas();
  }, []);

  const obtenerReservas = async () => {
    try {
      const colaboradorId = sessionStorage.getItem("user");
      // if (role === "Admin") {
      //   const url = `${apiUrl}/api/Appointment/GetAppointmentsFiltered`;
      //   const response = await fetch(url);
      // } else {
      //   const url = `${apiUrl}/api/Appointment/GetAppointmentsFiltered?collaboratorId=${colaboradorId}`;
      //   const response = await fetch(url);
      // }

      const url = `${apiUrl}/api/Appointment/GetAppointmentsFiltered?collaboratorId=${colaboradorId}`;
      const response = await fetch(url);

      if (!response.ok) {
        console.warn(
          "No se pudieron obtener reservas. Status:",
          response.status
        );
        setEventos([]);
        return;
      }

      const data = await response.json();
      console.log("Reservas (raw):", data);

      if (data.codigo === 200 && Array.isArray(data.appointmentSlots)) {
        // límites por día completo
        const inicioHoy = moment().startOf("day");
        const finMes = moment().add(1, "month").endOf("day");

        const eventosFormateados = data.appointmentSlots
          .map((r) => {
            // r.appointmentDate trae offset: ej. "2025-08-28T13:00:00-03:00"
            // parseZone respeta ese offset del backend
            const mStart = moment.parseZone(r.appointmentDate);
            const mEnd = mStart.clone().add(r.duration || 30, "minutes");

            return {
              id: r.appointmentID,
              title: `${r.serviceName} con ${r.clientName || "Cliente"}`,
              start: mStart.toDate(), // Date correcta para RBC
              end: mEnd.toDate(),
              servicio: r.serviceName,
              cliente: r.clientName,
              estado: r.status || "Confirmado",
              duracion: r.duration || 30,
            };
          })
          .filter((e) => {
            const m = moment(e.start);
            return m.isSameOrAfter(inicioHoy) && m.isSameOrBefore(finMes);
          });

        console.log("Reservas (parseadas):", eventosFormateados);
        setEventos(eventosFormateados);
      } else {
        setEventos([]);
      }
    } catch (error) {
      console.error("Error al obtener reservas:", error);
      setEventos([]);
    }
  };

  const handleSelectEvent = (event) => setEventoSeleccionado(event);
  const handleCloseModal = () => setEventoSeleccionado(null);
  const actualizarEstadoEvento = async (estadoDestino) => {
    if (!eventoSeleccionado?.id) return;
    setIsUpdating(true);
    try {
      const appointmentId = eventoSeleccionado.id;
      console.log("estado: ", estadoDestino);
      if (estadoDestino === "Cancelado") {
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
      }
      if (estadoDestino === "Cerrado") {
        const resp = await fetch(
          `${apiUrl}/api/Appointment/CompleteAppointment?appointmentId=${appointmentId}`,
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
      }

      setEventos((prev) =>
        prev.map((ev) =>
          ev.id === appointmentId ? { ...ev, estado: estadoDestino } : ev
        )
      );

      setEventoSeleccionado((prev) =>
        prev ? { ...prev, estado: estadoDestino } : prev
      );
      obtenerReservas();
      handleCloseModal();
    } catch (e) {
      console.error(e);
      alert(`No se pudo actualizar el estado: ${e.message}`);
    } finally {
      setIsUpdating(false);
    }
  };

  // Ventana visible del día
  const minHour = new Date(1970, 0, 1, 8, 0, 0);
  const maxHour = new Date(1970, 0, 1, 22, 0, 0);

  const handleConfirmDisable = async () => {
    try {
      const colaboradorId = sessionStorage.getItem("user");

      const payload = {
        userId: colaboradorId,
        startTime: disableStart,
        endTime: disableEnd,
      };

      const response = await fetch(
        `${apiUrl}/api/Agenda/MakeSlotsUnavailable`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) throw new Error("Error al deshabilitar los turnos");

      console.log("Turnos deshabilitados correctamente");
      setShowDisableModal(false);
      setDisableStart("");
      setDisableEnd("");
      obtenerReservas(); // refrescar calendario
    } catch (err) {
      console.error(err);
      alert("No se pudieron deshabilitar los turnos.");
    }
  };

  return (
    <div style={{ height: "85vh", padding: "1rem" }}>
      <h2 className="mb-3">Agenda</h2>
      <Button variant="danger" onClick={() => setShowDisableModal(true)}>
        Deshabilitar turno
      </Button>
      <Button variant="success" onClick={() => setShowModalCrear(true)}>
        <FaPlus className="me-2" /> Crear Reserva
      </Button>

      <Calendar
        localizer={localizer}
        events={eventos}
        startAccessor="start"
        endAccessor="end"
        defaultView="week"
        view={vistaActual}
        onView={setVistaActual}
        views={["month", "week", "day"]}
        date={fechaActual}
        onNavigate={setFechaActual}
        onSelectEvent={handleSelectEvent}
        style={{ height: "100%" }}
        min={minHour}
        max={maxHour}
        dayPropGetter={(date) => {
          if (date.getDay() === 0) {
            return {
              className: "dia-inhabilitado",
              style: {
                backgroundColor: "#f8f9fa",
                textDecoration: "line-through",
                color: "#888",
              },
            };
          }
          return {};
        }}
      />

      <Modal show={!!eventoSeleccionado} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Detalle del turno</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {eventoSeleccionado && (
            <div>
              <p>
                <strong>Cliente:</strong> {eventoSeleccionado.cliente}
              </p>
              <p>
                <strong>Servicio:</strong> {eventoSeleccionado.servicio}
              </p>
              <p>
                <strong>Duración:</strong> {eventoSeleccionado.duracion} min
              </p>
              <p>
                <strong>Hora de inicio:</strong>{" "}
                {moment(eventoSeleccionado.start).format("HH:mm")}
              </p>
              <p>
                <strong>Estado:</strong> {eventoSeleccionado.estado}
              </p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          {/* <Button
            variant="secondary"
            onClick={handleCloseModal}
            disabled={isUpdating}
          >
            Cerrar
          </Button> */}
          <Button
            variant="danger"
            disabled={isUpdating}
            onClick={() => {
              if (confirm("¿Cancelar este turno?"))
                actualizarEstadoEvento("Cancelado");
            }}
          >
            {isUpdating ? "Cancelando..." : "Cancelar turno"}
          </Button>
          <Button
            variant="success"
            disabled={isUpdating}
            onClick={() => {
              if (confirm("¿Marcar como cerrado/realizado?"))
                actualizarEstadoEvento("Cerrado");
            }}
          >
            {isUpdating ? "Guardando..." : "Cerrar turno"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal para deshabilitar rango */}
      <Modal show={showDisableModal} onHide={() => setShowDisableModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Deshabilitar turnos</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Inicio</Form.Label>
              <Form.Control
                type="datetime-local"
                value={disableStart}
                onChange={(e) => setDisableStart(e.target.value)}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Fin</Form.Label>
              <Form.Control
                type="datetime-local"
                value={disableEnd}
                onChange={(e) => setDisableEnd(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowDisableModal(false)}
          >
            Cancelar
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirmDisable}
            disabled={!disableStart || !disableEnd}
          >
            Confirmar
          </Button>
        </Modal.Footer>
      </Modal>
      {/* Modal para crear reserva */}
      <ModalCrearReserva
        show={showModalCrear}
        handleClose={() => {
          setShowModalCrear(false);
          obtenerReservas();
        }}
      />
    </div>
  );
};

export default Agenda;
